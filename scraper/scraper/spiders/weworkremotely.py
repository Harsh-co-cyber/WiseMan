from __future__ import annotations

from datetime import datetime
from urllib.parse import urljoin
from urllib import robotparser

import scrapy

from scraper.items import JobItem


class WWRSpider(scrapy.Spider):
    name = "weworkremotely"
    allowed_domains = ["weworkremotely.com"]
    start_urls = ["https://weworkremotely.com/categories/remote-security-jobs"]

    def start_requests(self):  # type: ignore[override]
        rp = robotparser.RobotFileParser()
        rp.set_url("https://weworkremotely.com/robots.txt")
        rp.read()
        if not rp.can_fetch("*", self.start_urls[0]):
            self.logger.warning("robots.txt disallows crawling %s, skipping", self.start_urls[0])
            return
        yield scrapy.Request(self.start_urls[0], callback=self.parse)

    def parse(self, response: scrapy.http.Response):  # type: ignore[override]
        for li in response.css("section.jobs li.feature::not(.view-all)"):
            title = li.css("span.title::text").get()
            company = li.css("span.company::text").get()
            url_rel = li.css("a::attr(href)").get()
            url = urljoin(response.url, url_rel) if url_rel else response.url
            location = ", ".join(li.css("span.region::text").getall()).strip()
            is_remote = True
            posted = li.css("time::attr(datetime)").get()
            salary = None
            external_id = url_rel

            if not title or not company or not url_rel:
                continue

            yield JobItem(
                title=title.strip(),
                company=company.strip(),
                location=location or "Remote",
                country=None,
                is_remote=is_remote,
                salary=salary,
                url=url,
                source="weworkremotely",
                posted_date=posted,
                date_scraped=datetime.utcnow().isoformat(),
                external_id=external_id,
                raw_json={
                    "title": title,
                    "company": company,
                    "location": location,
                    "url": url,
                    "posted": posted,
                },
            )


