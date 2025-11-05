import os

BOT_NAME = "jobagg_scraper"

SPIDER_MODULES = ["scraper.spiders"]
NEWSPIDER_MODULE = "scraper.spiders"

ROBOTSTXT_OBEY = True
DOWNLOAD_DELAY = float(os.getenv("DOWNLOAD_DELAY", "1.5"))
CONCURRENT_REQUESTS = int(os.getenv("CONCURRENT_REQUESTS", "8"))

DEFAULT_REQUEST_HEADERS = {
    "User-Agent": os.getenv(
        "USER_AGENT",
        "CapstoneJobAggregatorBot/1.0 (+your-email@example.com)",
    )
}

DOWNLOADER_MIDDLEWARES = {
    "scraper.middlewares.RandomUserAgentMiddleware": 400,
    "scraper.middlewares.ProxyRotationMiddleware": 410,
    "scraper.middlewares.RetryAfterMiddleware": 560,
}

ITEM_PIPELINES = {
    "scraper.pipelines.PostgresUpsertPipeline": 300,
}

LOG_LEVEL = os.getenv("SCRAPY_LOG_LEVEL", "INFO")


