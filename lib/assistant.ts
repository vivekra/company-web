// The AI assistant's name, set once per deployment. Defaults to Meera.
// NEXT_PUBLIC_* values are built into the site, so redeploy after changing them.
// The agent reads its own copy (ASSISTANT_NAME, ASSISTANT_NAME_TA, ASSISTANT_NAME_HI in agent/.env).
export const AI = process.env.NEXT_PUBLIC_ASSISTANT_NAME?.trim() || "Meera";
/** How the name is written in Tamil and Hindi script, used in greetings. */
export const AI_TA = process.env.NEXT_PUBLIC_ASSISTANT_NAME_TA?.trim() || (AI === "Meera" ? "மீரா" : AI);
export const AI_HI = process.env.NEXT_PUBLIC_ASSISTANT_NAME_HI?.trim() || (AI === "Meera" ? "मीरा" : AI);
export const AI_INITIAL = AI.charAt(0).toUpperCase();
