from __future__ import annotations

import os
from sqlalchemy import create_engine, text


DDL = """
CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    source VARCHAR(50) NOT NULL,
    external_id VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    country VARCHAR(100),
    is_remote BOOLEAN NOT NULL DEFAULT FALSE,
    salary VARCHAR(255),
    url TEXT NOT NULL,
    source_url TEXT NOT NULL,
    posted_date VARCHAR(64),
    date_scraped VARCHAR(64) NOT NULL,
    raw_json TEXT NOT NULL,
    CONSTRAINT uq_source_external_id UNIQUE (source, external_id)
);
"""


def main() -> None:
    db_url = os.getenv("DATABASE_URL", "postgresql+psycopg2://postgres:postgres@localhost:5432/jobagg")
    engine = create_engine(db_url)
    with engine.begin() as conn:
        conn.execute(text(DDL))


if __name__ == "__main__":
    main()


