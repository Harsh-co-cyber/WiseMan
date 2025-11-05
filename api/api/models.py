from __future__ import annotations

from sqlalchemy import Column, Integer, String, Boolean, Text, UniqueConstraint

from .db import Base


class Job(Base):
    __tablename__ = "jobs"
    __table_args__ = (
        UniqueConstraint("source", "external_id", name="uq_source_external_id"),
    )

    id = Column(Integer, primary_key=True, index=True)
    source = Column(String(50), nullable=False, index=True)
    external_id = Column(String(255), nullable=False)
    title = Column(String(255), nullable=False, index=True)
    company = Column(String(255), nullable=False, index=True)
    location = Column(String(255), nullable=True)
    country = Column(String(100), nullable=True, index=True)
    is_remote = Column(Boolean, nullable=False, default=False, index=True)
    salary = Column(String(255), nullable=True)
    url = Column(Text, nullable=False)
    source_url = Column(Text, nullable=False)
    posted_date = Column(String(64), nullable=True)
    date_scraped = Column(String(64), nullable=False)
    raw_json = Column(Text, nullable=False)


