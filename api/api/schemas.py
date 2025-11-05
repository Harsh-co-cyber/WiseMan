from __future__ import annotations

from typing import Optional, List
from pydantic import BaseModel, HttpUrl


class JobBase(BaseModel):
    title: str
    company: str
    location: Optional[str] = None
    country: Optional[str] = None
    is_remote: bool
    salary: Optional[str] = None
    url: HttpUrl
    source: str
    source_url: HttpUrl
    posted_date: Optional[str] = None
    date_scraped: str


class JobRead(JobBase):
    id: int

    class Config:
        from_attributes = True


class JobsPage(BaseModel):
    total: int
    page: int
    page_size: int
    results: List[JobRead]


class StatsResponse(BaseModel):
    by_country: dict[str, int]
    by_source: dict[str, int]


