from __future__ import annotations

import os
from datetime import datetime
from typing import Any, Dict

from sqlalchemy import create_engine, text
from sqlalchemy.engine import Engine

from .items import JobItem


class PostgresUpsertPipeline:
    """Persist job items into Postgres with ON CONFLICT upsert.

    Unique key: (source, external_id) OR fallback to URL hash if no external_id.
    """

    engine: Engine | None = None

    def open_spider(self, spider):  # type: ignore[override]
        db_url = os.getenv("DATABASE_URL")
        if not db_url:
            raise RuntimeError("DATABASE_URL env var not set")
        self.engine = create_engine(db_url, pool_pre_ping=True)

    def close_spider(self, spider):  # type: ignore[override]
        if self.engine:
            self.engine.dispose()

    def process_item(self, item: JobItem, spider):  # type: ignore[override]
        assert self.engine is not None

        # Compute fallback external_id from URL hash when external_id is missing
        external_id = item.external_id or f"urlhash_{abs(hash(item.url))}"

        sql = text(
            """
            INSERT INTO jobs (
                source, external_id, title, company, location, country, is_remote,
                salary, url, source_url, posted_date, date_scraped, raw_json
            ) VALUES (
                :source, :external_id, :title, :company, :location, :country, :is_remote,
                :salary, :url, :source_url, :posted_date, :date_scraped, :raw_json
            )
            ON CONFLICT (source, external_id) DO UPDATE SET
                title = EXCLUDED.title,
                company = EXCLUDED.company,
                location = EXCLUDED.location,
                country = EXCLUDED.country,
                is_remote = EXCLUDED.is_remote,
                salary = EXCLUDED.salary,
                url = EXCLUDED.url,
                source_url = EXCLUDED.source_url,
                posted_date = EXCLUDED.posted_date,
                date_scraped = EXCLUDED.date_scraped,
                raw_json = EXCLUDED.raw_json
            """
        )

        params: Dict[str, Any] = {
            "source": item.source,
            "external_id": external_id,
            "title": item.title,
            "company": item.company,
            "location": item.location,
            "country": item.country,
            "is_remote": item.is_remote,
            "salary": item.salary,
            "url": item.url,
            "source_url": item.url,
            "posted_date": item.posted_date,
            "date_scraped": item.date_scraped or datetime.utcnow().isoformat(),
            "raw_json": str(item.raw_json),
        }

        with self.engine.begin() as conn:
            conn.execute(sql, params)

        return item


