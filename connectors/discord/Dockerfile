
FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

WORKDIR /app

COPY pyproject.toml uv.lock* ./

RUN pip install --no-cache-dir uv \
    && uv sync --no-dev --no-install-project

COPY . .

CMD ["uv", "run", "--no-sync", "python", "discord_bot.py"]
