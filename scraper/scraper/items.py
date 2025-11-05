from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Optional, Dict


@dataclass
class JobItem:
    """Structured job metadata extracted by spiders.

    Only metadata is stored. No PII.
    """

    title: str
    company: str
    location: str
    country: Optional[str]
    is_remote: bool
    salary: Optional[str]
    url: str
    source: str
    posted_date: Optional[str]
    date_scraped: str
    external_id: Optional[str]
    raw_json: Dict[str, Any]


