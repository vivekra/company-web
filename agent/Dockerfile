FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y --no-install-recommends gcc g++ python3-dev \
    && rm -rf /var/lib/apt/lists/*

ARG UID=10001
RUN adduser --disabled-password --gecos "" --home "/app" --shell "/sbin/nologin" --uid "${UID}" appuser
WORKDIR /app
RUN chown -R appuser:appuser /app
USER appuser

COPY --chown=appuser:appuser requirements.txt .
RUN pip install --user --no-cache-dir -r requirements.txt
ENV PATH="/app/.local/bin:${PATH}"

COPY --chown=appuser:appuser . .

# Bake the turn-detector / VAD model files into the image so calls start fast.
RUN python agent.py download-files

CMD ["python", "agent.py", "start"]
