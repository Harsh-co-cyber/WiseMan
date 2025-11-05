from __future__ import annotations

import os
import random
import time
from typing import Optional

from scrapy import Request
from scrapy.downloadermiddlewares.retry import RetryMiddleware
from scrapy.http import Response


class RandomUserAgentMiddleware:
    """Rotate user agents from a list or env var."""

    USER_AGENTS = [
        "CapstoneJobAggregatorBot/1.0 (+your-email@example.com)",
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
        "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:120.0) Gecko/20100101 Firefox/120.0",
    ]

    def process_request(self, request: Request, spider):  # type: ignore[override]
        ua_pool = os.getenv("USER_AGENT_POOL")
        if ua_pool:
            agents = [a.strip() for a in ua_pool.split(",") if a.strip()]
        else:
            agents = self.USER_AGENTS
        request.headers.setdefault("User-Agent", random.choice(agents))
        return None


class ProxyRotationMiddleware:
    """Optionally rotate proxies from env var PROXY_LIST (comma-separated)."""

    def process_request(self, request: Request, spider):  # type: ignore[override]
        proxy_list = os.getenv("PROXY_LIST")
        if proxy_list:
            proxies = [p.strip() for p in proxy_list.split(",") if p.strip()]
            if proxies:
                request.meta["proxy"] = random.choice(proxies)
        return None


class RetryAfterMiddleware(RetryMiddleware):
    """Respect Retry-After on HTTP 429."""

    def _retry(self, request: Request, reason, spider):  # type: ignore[override]
        return super()._retry(request, reason, spider)

    def process_response(self, request: Request, response: Response, spider):  # type: ignore[override]
        if response.status == 429:
            retry_after: Optional[str] = response.headers.get("Retry-After", b"").decode()
            if retry_after and retry_after.isdigit():
                time.sleep(int(retry_after))
            return self._retry(request, f"429: {retry_after}", spider) or response
        return response


