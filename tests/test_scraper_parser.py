from __future__ import annotations

from scraper.items import JobItem


def test_jobitem_fields():
    item = JobItem(
        title="Security Engineer",
        company="Acme",
        location="Remote",
        country=None,
        is_remote=True,
        salary=None,
        url="https://weworkremotely.com/remote-jobs/acme",
        source="weworkremotely",
        posted_date="2025-01-01",
        date_scraped="2025-11-05",
        external_id="/remote-jobs/acme",
        raw_json={"a": 1},
    )
    assert item.title and item.company and item.url


