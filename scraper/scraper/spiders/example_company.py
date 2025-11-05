from __future__ import annotations

from datetime import datetime
from urllib.parse import urljoin
from urllib import robotparser

import scrapy

from scraper.items import JobItem


class ExampleCompanySpider(scrapy.Spider):
    name = "example_company"
    allowed_domains = ["example-company-careers.com"]
    start_urls = ["https://example-company-careers.com/jobs?q=security"]

    def start_requests(self):  # type: ignore[override]
        rp = robotparser.RobotFileParser()
        rp.set_url("https://example-company-careers.com/robots.txt")
        try:
            rp.read()
            if not rp.can_fetch("*", "/jobs"):
                self.logger.warning("robots.txt disallows crawling, skipping example-company")
                return
        except Exception:
            self.logger.warning("robots.txt not reachable, proceeding cautiously")
        for url in self.start_urls:
            yield scrapy.Request(url, callback=self.parse)

    def parse(self, response: scrapy.http.Response):  # type: ignore[override]
        # Example structure; adjust selectors to real site if used in production
        for job in response.css("div.job-card"):
            title = job.css("h3.title::text").get()
            company = job.css("span.company::text").get() or "Example Company"
            url_rel = job.css("a.apply::attr(href)").get()
            url = urljoin(response.url, url_rel) if url_rel else response.url
            location = job.css("span.location::text").get() or "Remote"
            posted = job.css("time::attr(datetime)").get()

            if not title or not url_rel:
                continue

            yield JobItem(
                title=title.strip(),
                company=company.strip(),
                location=location.strip(),
                country=None,
                is_remote="remote" in location.lower(),
                salary=None,
                url=url,
                source="example_company",
                posted_date=posted,
                date_scraped=datetime.utcnow().isoformat(),
                external_id=url_rel,
                raw_json={
                    "title": title,
                    "company": company,
                    "location": location,
                    "url": url,
                    "posted": posted,
                },
            )


