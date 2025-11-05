from __future__ import annotations

import os
import subprocess
from typing import Optional

from fastapi import FastAPI, Depends, HTTPException, Query
from sqlalchemy import select, func
from sqlalchemy.orm import Session

from .db import get_db
from .models import Job
from .schemas import JobRead, JobsPage, StatsResponse


app = FastAPI(title="Capstone Job Aggregator API", version="1.0.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/jobs", response_model=JobsPage)
def list_jobs(
    db: Session = Depends(get_db),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    q: Optional[str] = None,
    domain: Optional[str] = None,
    country: Optional[str] = None,
    is_remote: Optional[bool] = None,
):
    query = select(Job)
    if q:
        like = f"%{q}%"
        query = query.where((Job.title.ilike(like)) | (Job.company.ilike(like)) | (Job.location.ilike(like)))
    if domain:
        # naive filter by domain keyword in title
        query = query.where(Job.title.ilike(f"%{domain}%"))
    if country:
        query = query.where(Job.country == country)
    if is_remote is not None:
        query = query.where(Job.is_remote == is_remote)

    total = db.execute(select(func.count()).select_from(query.subquery())).scalar_one()
    results = db.execute(query.order_by(Job.id.desc()).offset((page - 1) * page_size).limit(page_size)).scalars().all()
    return JobsPage(total=total, page=page, page_size=page_size, results=[JobRead.model_validate(r) for r in results])


@app.get("/jobs/{job_id}", response_model=JobRead)
def get_job(job_id: int, db: Session = Depends(get_db)):
    job = db.get(Job, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return JobRead.model_validate(job)


@app.get("/stats", response_model=StatsResponse)
def stats(db: Session = Depends(get_db)):
    by_country_rows = db.execute(select(Job.country, func.count()).group_by(Job.country)).all()
    by_source_rows = db.execute(select(Job.source, func.count()).group_by(Job.source)).all()
    return StatsResponse(
        by_country={k or "Unknown": v for k, v in by_country_rows},
        by_source={k: v for k, v in by_source_rows},
    )


def _require_admin(token: Optional[str]):
    admin_token = os.getenv("ADMIN_TOKEN")
    if not admin_token or token != admin_token:
        raise HTTPException(status_code=401, detail="Unauthorized")


@app.post("/admin/scrape")
def trigger_scrape(token: Optional[str] = Query(None, alias="token")):
    _require_admin(token)
    # For demo: run spiders within this container (api image includes scrapy)
    try:
        cmd = [
            "bash",
            "-lc",
            "scrapy crawl remoteok && scrapy crawl weworkremotely && scrapy crawl example_company",
        ]
        subprocess.Popen(cmd)
        return {"status": "started"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to start scraper: {e}")


