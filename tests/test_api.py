from __future__ import annotations

import os
import pytest
from fastapi.testclient import TestClient

os.environ["DATABASE_URL"] = os.getenv("DATABASE_URL", "postgresql+psycopg2://postgres:postgres@db:5432/jobagg")

from api.main import app  # type: ignore


client = TestClient(app)


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_jobs_list_empty():
    r = client.get("/jobs")
    assert r.status_code == 200
    body = r.json()
    assert "results" in body
    assert isinstance(body["results"], list)


