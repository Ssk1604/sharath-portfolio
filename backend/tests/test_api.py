import io
import os
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

# Use isolated test DB
TEST_DB = Path("test_portfolio.db")
os.environ["DATABASE_URL"] = f"sqlite:///{TEST_DB.as_posix()}"
os.environ["ADMIN_EMAIL"] = "testadmin@sharath.dev"
os.environ["ADMIN_PASSWORD"] = "TestSecret123!"
os.environ["SECRET_KEY"] = "test-secret-key-for-pytest-only-32chars"
os.environ["UPLOAD_DIR"] = "test_uploads"

from app.core.config import get_settings  # noqa: E402

get_settings.cache_clear()

from app.core.database import engine  # noqa: E402
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    if TEST_DB.exists():
        TEST_DB.unlink()
    with TestClient(app) as c:
        yield c
    engine.dispose()
    if TEST_DB.exists():
        TEST_DB.unlink()
    test_upload_dir = Path("test_uploads")
    if test_upload_dir.exists():
        for p in sorted(test_upload_dir.rglob("*"), reverse=True):
            if p.is_file():
                p.unlink()
            elif p.is_dir():
                p.rmdir()
        if test_upload_dir.exists():
            test_upload_dir.rmdir()


def _auth_header(client: TestClient) -> dict:
    res = client.post(
        "/api/auth/login",
        json={"email": "testadmin@sharath.dev", "password": "TestSecret123!"},
    )
    assert res.status_code == 200
    token = res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_health_and_public_portfolio(client: TestClient):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"

    port = client.get("/api/portfolio")
    assert port.status_code == 200
    data = port.json()
    assert data["profile"]["full_name"] == "Sharath Kumar Samala"
    assert len(data["projects"]) == 3
    titles = [p["title"] for p in data["projects"]]
    assert "FarmerVerify AI" in titles
    assert "Shipment Delay Prediction System" in titles
    assert "CLIQ — Contextual Live Intelligence Quotient" in titles


def test_unauthorized_admin_access_blocked(client: TestClient):
    res = client.get("/api/admin/dashboard/stats")
    assert res.status_code == 401

    res = client.post(
        "/api/admin/projects",
        json={"title": "Hack", "short_description": "Unauthorized"},
    )
    assert res.status_code == 401


def test_invalid_login_rejected(client: TestClient):
    res = client.post(
        "/api/auth/login",
        json={"email": "testadmin@sharath.dev", "password": "WrongPassword"},
    )
    assert res.status_code == 401


def test_admin_project_crud_and_public_visibility(client: TestClient):
    headers = _auth_header(client)

    # Create draft project
    create_res = client.post(
        "/api/admin/projects",
        headers=headers,
        json={
            "title": "Test CMS Project",
            "short_description": "Initial description",
            "problem_statement": "Problem",
            "technical_approach": "Approach",
            "contribution": "Built it",
            "implementation_concepts": ["Concept A"],
            "technologies": ["Python", "FastAPI"],
            "is_featured": False,
            "is_published": False,
            "display_order": 10,
        },
    )
    assert create_res.status_code == 201
    created = create_res.json()
    pid = created["id"]

    # Draft project must NOT appear on public portfolio
    pub_projects = client.get("/api/projects").json()
    assert all(p["id"] != pid for p in pub_projects)

    # Update & publish
    upd_res = client.put(
        f"/api/admin/projects/{pid}",
        headers=headers,
        json={
            "title": "Test CMS Project Updated",
            "short_description": "Updated description from CMS",
            "problem_statement": "Problem",
            "technical_approach": "Approach",
            "contribution": "Built it",
            "implementation_concepts": ["Concept A", "Concept B"],
            "technologies": ["Python", "FastAPI", "PostgreSQL"],
            "is_featured": True,
            "is_published": True,
            "display_order": 10,
        },
    )
    assert upd_res.status_code == 200
    assert upd_res.json()["short_description"] == "Updated description from CMS"

    # Now it MUST appear on public portfolio
    pub_projects = client.get("/api/projects").json()
    matched = [p for p in pub_projects if p["id"] == pid]
    assert len(matched) == 1
    assert matched[0]["short_description"] == "Updated description from CMS"

    # Delete project
    del_res = client.delete(f"/api/admin/projects/{pid}", headers=headers)
    assert del_res.status_code == 204


def test_media_and_resume_upload_validation(client: TestClient):
    headers = _auth_header(client)

    # Reject invalid image extension
    bad_img = client.post(
        "/api/admin/media/upload-image",
        headers=headers,
        files={"file": ("malware.exe", b"not-an-image", "application/octet-stream")},
    )
    assert bad_img.status_code == 400

    # Accept valid PNG
    png_bytes = b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x02\x00\x00\x00\x90wS\xde"
    good_img = client.post(
        "/api/admin/media/upload-image",
        headers=headers,
        files={"file": ("avatar.png", io.BytesIO(png_bytes), "image/png")},
        data={"alt_text": "Test Avatar"},
    )
    assert good_img.status_code == 201
    img_id = good_img.json()["id"]

    # Accept valid PDF resume
    pdf_bytes = b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF"
    good_pdf = client.post(
        "/api/admin/media/upload-resume",
        headers=headers,
        files={"file": ("Sharath_Resume.pdf", io.BytesIO(pdf_bytes), "application/pdf")},
    )
    assert good_pdf.status_code == 201
    pdf_id = good_pdf.json()["id"]

    # Verify profile resume_url updated
    prof = client.get("/api/admin/profile", headers=headers).json()
    assert prof["resume_filename"] == "Sharath_Resume.pdf"

    # Clean up uploaded media
    assert client.delete(f"/api/admin/media/{img_id}", headers=headers).status_code == 204
    assert client.delete(f"/api/admin/media/{pdf_id}", headers=headers).status_code == 204


def test_dashboard_stats(client: TestClient):
    headers = _auth_header(client)
    res = client.get("/api/admin/dashboard/stats", headers=headers)
    assert res.status_code == 200
    stats = res.json()
    assert stats["total_projects"] >= 3
    assert stats["total_skills"] >= 15
    assert stats["experience_entries"] >= 1


def test_contact_inbox_workflow(client: TestClient):
    # Admin inbox requires auth
    assert client.get("/api/admin/inbox").status_code == 401

    # Public submission from Connect popup
    submit_res = client.post(
        "/api/contact",
        json={
            "name": "Recruiter One",
            "email": "recruiter@example.com",
            "linkedin_url": "https://www.linkedin.com/in/recruiter-one",
            "message": "Interested in discussing Python backend roles.",
            "source": "connect_popup",
        },
    )
    assert submit_res.status_code == 201
    msg_id = submit_res.json()["id"]

    headers = _auth_header(client)
    inbox_res = client.get("/api/admin/inbox", headers=headers)
    assert inbox_res.status_code == 200
    inbox_data = inbox_res.json()
    assert inbox_data["unread_count"] >= 1
    found = [m for m in inbox_data["items"] if m["id"] == msg_id]
    assert len(found) == 1
    assert found[0]["source"] == "connect_popup"
    assert found[0]["status"] == "unread"

    # Mark read then archived
    patch_res = client.patch(
        f"/api/admin/inbox/{msg_id}",
        headers=headers,
        json={"status": "read"},
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["status"] == "read"

    # Delete message
    del_res = client.delete(f"/api/admin/inbox/{msg_id}", headers=headers)
    assert del_res.status_code == 204


def test_visitor_analytics_tracking_and_admin_exclusion(client: TestClient):
    assert client.get("/api/admin/analytics").status_code == 401

    # Public visitor events
    for ev_type, target in [
        ("page_view", "/"),
        ("resume_view", "Sharath_Resume.pdf"),
        ("resume_download", "Sharath_Resume.pdf"),
        ("project_click", "FarmerVerify AI"),
        ("social_click", "GitHub"),
    ]:
        res = client.post(
            "/api/analytics/track",
            json={
                "session_id": "visitor-sess-001",
                "event_type": ev_type,
                "target": target,
                "referrer": "linkedin.com",
                "device_type": "Desktop",
            },
        )
        assert res.status_code == 202
        assert res.json()["status"] == "ok"

    # Authenticated admin session should be excluded
    headers = _auth_header(client)
    ignored_res = client.post(
        "/api/analytics/track",
        headers=headers,
        json={
            "session_id": "admin-sess-001",
            "event_type": "page_view",
            "target": "/",
            "referrer": "Direct",
            "device_type": "Desktop",
        },
    )
    assert ignored_res.status_code == 202
    assert ignored_res.json()["status"] == "ignored"

    summary_res = client.get("/api/admin/analytics", headers=headers)
    assert summary_res.status_code == 200
    summary = summary_res.json()
    assert summary["total_views"] >= 1
    assert summary["unique_visitors"] >= 1
    assert summary["resume_views"] >= 1
    assert summary["resume_downloads"] >= 1
    assert summary["project_clicks"] >= 1
    assert summary["social_clicks"] >= 1
    assert len(summary["recent_activity"]) >= 5

    # Reset analytics
    reset_res = client.delete("/api/admin/analytics", headers=headers)
    assert reset_res.status_code == 204

    after_reset = client.get("/api/admin/analytics", headers=headers).json()
    assert after_reset["total_views"] == 0
    assert after_reset["unique_visitors"] == 0
    assert after_reset["resume_views"] == 0
    assert after_reset["resume_downloads"] == 0
    assert after_reset["project_clicks"] == 0
    assert after_reset["social_clicks"] == 0
    assert after_reset["recent_activity"] == []
