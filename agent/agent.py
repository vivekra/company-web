"""Meera: Talentegra's website voice and chat assistant (LiveKit Agents, Python).

A clone of the TechArima ArimaAI agent, adapted for Talentegra:
  * one agent serves both the chat panel (participant attribute mode=text) and voice calls;
  * speech in English, Tamil and Hindi through LiveKit Inference (Deepgram Nova-3 STT, Cartesia Sonic-3 TTS),
    the same stack as ArimaAI, so only the LiveKit credentials are needed;
  * knowledge comes from the website (/api/meera/knowledge), so it matches the published programmes;
  * callbacks become TACRM leads through the website (/api/meera/lead), the same path as web forms;
  * transcripts are stored in the private Supabase bucket `transcripts` when configured.

Local test:        python agent.py dev
Self-hosted prod:  python agent.py start
LiveKit Cloud:     lk agent create      (run inside this folder; see README.md)
"""
import json
import logging
import os
from datetime import datetime, timezone

import aiohttp
from dotenv import load_dotenv
from livekit.agents import (
    Agent,
    AgentSession,
    JobContext,
    JobProcess,
    RoomInputOptions,
    RoomOutputOptions,
    RunContext,
    WorkerOptions,
    cli,
    function_tool,
)
from livekit.agents import inference
from livekit.plugins import silero
from livekit.plugins.turn_detector.multilingual import MultilingualModel

from knowledge import FALLBACK_KNOWLEDGE, instructions

load_dotenv()
log = logging.getLogger("meera-agent")

WEBSITE_URL = os.getenv("WEBSITE_URL", "https://www.talentegra.com").rstrip("/")
# The assistant's name, set once in the agent's secrets (defaults to Meera). Keep it the same as
# NEXT_PUBLIC_ASSISTANT_NAME on the website.
AI_NAME = os.getenv("ASSISTANT_NAME", "").strip() or "Meera"
AI_NAME_TA = os.getenv("ASSISTANT_NAME_TA", "").strip() or ("மீரா" if AI_NAME == "Meera" else AI_NAME)
AI_NAME_HI = os.getenv("ASSISTANT_NAME_HI", "").strip() or ("मीरा" if AI_NAME == "Meera" else AI_NAME)

LANG_CODES = {"en": "en", "ta": "ta", "hi": "hi"}
# Same Cartesia voice as ArimaAI. Sonic-3 voices are multilingual, so one voice speaks all three languages.
DEFAULT_VOICE = "9626c31c-bec5-4cca-baa8-f8ba9e84c8bc"
GREETINGS = {
    "en": f"Greet the visitor in English in one or two short sentences: say you are {AI_NAME}, Talentegra's AI assistant, "
    "that you can help with programmes, the four-module structure, fees and admissions, and ask what they would like to know.",
    "ta": f"Greet the visitor in Tamil in one or two short sentences: say you are {AI_NAME_TA}, Talentegra's AI assistant, "
    "that you can help with programmes, modules, fees and admissions, and ask how you can help.",
    "hi": f"Greet the visitor in Hindi in one or two short sentences: say you are {AI_NAME_HI}, Talentegra's AI assistant, "
    "that you can help with programmes, modules, fees and admissions, and ask how you can help.",
}


async def fetch_knowledge() -> str:
    try:
        async with aiohttp.ClientSession() as s:
            async with s.get(f"{WEBSITE_URL}/api/meera/knowledge", timeout=aiohttp.ClientTimeout(total=8)) as r:
                r.raise_for_status()
                return await r.text()
    except Exception:  # noqa: BLE001
        log.exception("could not fetch website knowledge; using fallback")
        return FALLBACK_KNOWLEDGE


class Meera(Agent):
    def __init__(self, knowledge: str, channel: str, lang: str, room_name: str) -> None:
        super().__init__(instructions=instructions(knowledge, lang, AI_NAME))
        self.channel = channel
        self.lang = lang
        self.room_name = room_name
        self.transcript_path: str | None = None

    @function_tool
    async def request_callback(
        self,
        context: RunContext,
        name: str,
        contact: str,
        summary: str,
        consent: bool,
        programme: str = "",
    ) -> str:
        """Ask Talentegra's admissions team to contact the visitor.

        Only call this after the visitor has given their name and a phone number or email, you have read
        the details back to them, AND they have explicitly agreed that Talentegra may contact them.

        Args:
            name: The visitor's full name.
            contact: Their phone number (with country code if given) or email address.
            summary: One or two sentences on what they need.
            consent: True only if the visitor explicitly agreed to be contacted.
            programme: The programme slug they are interested in, if any (for example devops-engineering).
        """
        if not consent:
            return "Consent not given. Ask the visitor whether Talentegra's admissions team may contact them."
        secret = os.getenv("MEERA_AGENT_SECRET")
        is_email = "@" in contact
        payload = {
            "name": name.strip()[:100],
            "email": contact.strip() if is_email else None,
            "phone": None if is_email else contact.strip(),
            "programme": programme or None,
            "summary": summary.strip()[:1500],
            "channel": self.channel,
            "language": self.lang,
            "consent": True,
            "livekitRoomId": self.room_name,
            "transcriptPath": self.transcript_path,
        }
        payload = {k: v for k, v in payload.items() if v is not None}
        if not secret:
            log.warning("MEERA_AGENT_SECRET not set; callback only logged: %s", {**payload, "email": "…", "phone": "…"})
            return "Recorded. Tell the visitor the admissions team will be in touch."
        try:
            async with aiohttp.ClientSession() as s:
                async with s.post(
                    f"{WEBSITE_URL}/api/meera/lead",
                    json=payload,
                    headers={"authorization": f"Bearer {secret}"},
                    timeout=aiohttp.ClientTimeout(total=10),
                ) as r:
                    if r.status == 422:
                        return "The contact details look invalid. Ask the visitor to repeat their phone number or email."
                    r.raise_for_status()
            return "Submitted. Tell the visitor the admissions team will contact them, usually within one working day."
        except Exception:  # noqa: BLE001
            log.exception("lead submission failed")
            return "The request could not be submitted. Apologise and suggest calling +91 99011 00221 or the website's Book a Consultation page."


async def save_transcript(session: AgentSession, room_name: str, meera: Meera) -> None:
    """Uploads the conversation to the private `transcripts` bucket, if Supabase is configured."""
    url, key = os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    if not url or not key:
        return
    day = datetime.now(timezone.utc).strftime("%Y/%m/%d")
    path = f"meera/{day}/{room_name}.json"
    body = json.dumps({"room": room_name, "channel": meera.channel, "language": meera.lang, "history": session.history.to_dict()}, default=str)
    try:
        async with aiohttp.ClientSession() as s:
            async with s.post(
                f"{url.rstrip('/')}/storage/v1/object/transcripts/{path}",
                data=body,
                headers={"authorization": f"Bearer {key}", "apikey": key, "content-type": "application/json", "x-upsert": "true"},
                timeout=aiohttp.ClientTimeout(total=10),
            ) as r:
                r.raise_for_status()
        meera.transcript_path = f"transcripts/{path}"
    except Exception:  # noqa: BLE001
        log.exception("transcript upload failed")


def prewarm(proc: JobProcess) -> None:
    proc.userdata["vad"] = silero.VAD.load()


async def entrypoint(ctx: JobContext) -> None:
    await ctx.connect()
    participant = await ctx.wait_for_participant()
    text_only = participant.attributes.get("mode") == "text"
    lang = participant.attributes.get("lang", "en")
    if lang not in LANG_CODES:
        lang = "en"

    knowledge = await fetch_knowledge()
    meera = Meera(knowledge, "chat" if text_only else "voice", lang, ctx.room.name)

    session = AgentSession(
        # All three run through LiveKit Inference: no provider API keys, billed to the LiveKit project.
        # The visitor picks the language in the website panel; STT and TTS follow that choice.
        stt=inference.STT(model=os.getenv("MEERA_STT", "deepgram/nova-3"), language=LANG_CODES[lang]),
        llm=os.getenv("MEERA_LLM", "openai/gpt-4.1-mini"),
        tts=inference.TTS(
            model=os.getenv("MEERA_TTS", "cartesia/sonic-3"),
            voice=os.getenv("MEERA_VOICE", DEFAULT_VOICE),
            language=LANG_CODES[lang],
        ),
        vad=ctx.proc.userdata["vad"],
        turn_detection=MultilingualModel(),
    )

    async def on_shutdown() -> None:
        await save_transcript(session, ctx.room.name, meera)

    ctx.add_shutdown_callback(on_shutdown)

    await session.start(
        room=ctx.room,
        agent=meera,
        room_input_options=RoomInputOptions(text_enabled=True, audio_enabled=not text_only),
        room_output_options=RoomOutputOptions(transcription_enabled=True, audio_enabled=not text_only),
    )
    if not text_only:
        await session.generate_reply(instructions=GREETINGS[lang])


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm, agent_name=os.getenv("MEERA_AGENT_NAME", "meera")))
