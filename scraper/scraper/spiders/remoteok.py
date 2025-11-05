from __future__ import annotations

from datetime import datetime
from urllib.parse import urljoin
from urllib import robotparser

import scrapy

from scraper.items import JobItem


class RemoteOKSpider(scrapy.Spider):
    name = "remoteok"
    allowed_domains = ["remoteok.io"]
    start_urls = ["https://remoteok.io/remote-cybersecurity-jobs"]

    def start_requests(self):  # type: ignore[override]
        rp = robotparser.RobotFileParser()
        rp.set_url("https://remoteok.io/robots.txt")
        rp.read()
        if not rp.can_fetch("*", self.start_urls[0]):
            self.logger.warning("robots.txt disallows crawling %s, skipping", self.start_urls[0])
            return
        yield scrapy.Request(self.start_urls[0], callback=self.parse)

    def parse(self, response: scrapy.http.Response):  # type: ignore[override]
        for row in response.css("tr.job"):
            title = row.css("td.company_and_position h2::text").get()
            company = row.css("td.company_and_position h3::text").get()
            url_rel = row.css("a.preventLink::attr(href)").get()
            url = urljoin(response.url, url_rel) if url_rel else response.url
            location = ", ".join(row.css("div.location::text").getall()).strip()
            is_remote = True
            posted = row.css("time::attr(datetime)\n").get() or row.css("time::attr(datetime)").get()
            salary = None
            external_id = row.attrib.get("data-id")

            if not title or not company or not url:
                continue

            yield JobItem(
                title=title.strip(),
                company=company.strip(),
                location=location or "Remote",
                country=None,
                is_remote=is_remote,
                salary=salary,
                url=url,
                source="remoteok",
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


