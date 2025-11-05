FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

COPY scraper/requirements.txt /app/scraper/requirements.txt
RUN pip install --upgrade pip && pip install -r /app/scraper/requirements.txt

COPY . /app

ENV PYTHONPATH=/app

CMD ["scrapy", "list"]


