FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

COPY api/requirements.txt /app/api/requirements.txt
RUN pip install --upgrade pip && pip install -r /app/api/requirements.txt

# Copy full repo (api + scraper + scripts + tests where needed for runtime)
COPY . /app

ENV PYTHONPATH=/app

EXPOSE 8000


