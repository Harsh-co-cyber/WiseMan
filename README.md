WiseManguide - https://wisemanguide.netlify.app/

## Capstone Job Aggregator (FastAPI + Scrapy + Postgres)

This repository now includes a complete backend prototype that scrapes worldwide job openings for a specific domain and serves them through a FastAPI API.

### Project config
- DOMAIN: "Cybersecurity"
- TARGET_SITES:
  - https://remoteok.io/remote-cybersecurity-jobs
  - https://weworkremotely.com/categories/remote-security-jobs
  - https://example-company-careers.com/jobs?q=security
- BACKEND: fastapi
- SCRAPER: scrapy (with example Playwright integration guidance)
- DATABASE: postgres

### Structure
- /scraper: Scrapy project (spiders, pipelines, settings)
- /api: FastAPI app (SQLAlchemy models, Pydantic schemas, endpoints)
- /scripts: migration script
- docker-compose.yml and Dockerfiles for api, scraper, and postgres
- tests/: unit tests for API and a parser test
- .env.example: required env vars

### Quick start (Docker)
1. Copy env file:
   ```bash
   cp .env.example .env
   ```
2. Start services:
   ```bash
   docker compose up --build
   ```
   - API: http://localhost:8000 (health: `/health`)
3. Run scraper (one-shot container):
   ```bash
   docker compose run --rm scraper
   ```
   Or trigger from API (demo auth token):
   ```bash
   curl -X POST "http://localhost:8000/admin/scrape?token=${ADMIN_TOKEN}"
   ```

### API Endpoints
- GET /jobs -> paginated list with filters: `?q=`, `?domain=`, `?country=`, `?is_remote=`
- GET /jobs/{id}
- GET /stats -> count by country and by source
- POST /admin/scrape?token=... -> trigger spiders

Sample response (GET /jobs):
```json
{
  "total": 2,
  "page": 1,
  "page_size": 20,
  "results": [
    {
      "id": 12,
      "title": "Security Engineer",
      "company": "Acme Corp",
      "location": "Remote",
      "country": null,
      "is_remote": true,
      "salary": null,
      "url": "https://weworkremotely.com/remote-jobs/acme-security-engineer",
      "source": "weworkremotely",
      "source_url": "https://weworkremotely.com/remote-jobs/acme-security-engineer",
      "posted_date": "2025-01-01",
      "date_scraped": "2025-11-05T10:00:00Z"
    }
  ]
}
```

### Legal & ethical compliance
- Robots: Each spider checks `robots.txt` before crawling and `ROBOTSTXT_OBEY=True`.
- Metadata only: We store only job metadata and the original URL; no PII.
- Attribution: Responses include `source` and `source_url`.
- Takedown: Email `your-email@example.com` with the job URL(s) and we will remove entries within 72 hours.

### Playwright integration (JS-heavy pages)
If a site requires JS, add Playwright to the scraper image and use a small script, e.g. `scraper/playwright_fetch.py`, to render HTML then feed it to a Scrapy spider parser. See comments in that file.

### Architecture overview
- Scraper spiders parse target sites and push metadata via Postgres upsert pipeline.
- API reads from the same database and exposes search and stats endpoints.
- Optional: API can trigger spiders for demo purposes.

### Minimal React fetch example
```tsx
useEffect(() => {
  fetch('http://localhost:8000/jobs?q=security&is_remote=true')
    .then(r => r.json())
    .then(data => setJobs(data.results));
}, []);
```

