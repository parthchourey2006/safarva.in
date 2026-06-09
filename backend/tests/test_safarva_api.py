"""
Safarva Backend API tests
Covers:
- Public: POST /api/trip-requests, GET /api/packages
- Admin auth: POST /api/admin/login
- Admin-only: GET /api/trip-requests, /stats, package CRUD
"""
import os
import time
import pytest
import requests

BASE_URL = (os.environ.get("REACT_APP_BACKEND_URL")
            or os.environ.get("NEXT_PUBLIC_API_URL", "").replace("/api", "")
            or "https://sacred-journeys-in.preview.emergentagent.com").rstrip("/")

ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "Safarva@Admin2026"


@pytest.fixture(scope="session")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_token(api):
    r = api.post(f"{BASE_URL}/api/admin/login",
                 json={"username": ADMIN_USERNAME, "password": ADMIN_PASSWORD},
                 timeout=15)
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    data = r.json()
    assert "token" in data and isinstance(data["token"], str) and data["token"]
    return data["token"]


@pytest.fixture
def admin_headers(admin_token):
    return {"Authorization": f"Bearer {admin_token}", "Content-Type": "application/json"}


# ---------------- Health ----------------
class TestHealth:
    def test_api_root(self, api):
        r = api.get(f"{BASE_URL}/api", timeout=10)
        assert r.status_code == 200


# ---------------- Trip Requests (public POST) ----------------
class TestTripRequestPublic:
    valid_payload = {
        "name": "TEST_AutoUser",
        "mobile": "9999999999",
        "email": "test_auto@example.com",
        "destinations": ["Goa", "Manali"],
        "travelDates": "2026-03-10 to 2026-03-15",
        "numberOfTravelers": "2",
        "budget": "50000",
        "tripType": "leisure",
        "hotelPreference": "3-star",
        "transportation": "flight",
        "meal": "veg",
        "specialRequirements": "Need wheelchair access"
    }

    def test_create_trip_request_success(self, api):
        r = api.post(f"{BASE_URL}/api/trip-requests", json=self.valid_payload, timeout=15)
        assert r.status_code == 201, f"Expected 201, got {r.status_code}: {r.text}"
        data = r.json()
        assert "id" in data
        assert data.get("message")
        pytest.created_trip_id = data["id"]

    def test_create_trip_request_missing_field(self, api):
        bad = dict(self.valid_payload)
        bad.pop("budget")
        r = api.post(f"{BASE_URL}/api/trip-requests", json=bad, timeout=15)
        assert r.status_code == 400
        assert "error" in r.json()

    def test_create_trip_request_missing_destinations(self, api):
        bad = dict(self.valid_payload)
        bad["destinations"] = []
        r = api.post(f"{BASE_URL}/api/trip-requests", json=bad, timeout=15)
        assert r.status_code == 400

    def test_list_trip_requests_requires_auth(self, api):
        r = api.get(f"{BASE_URL}/api/trip-requests", timeout=10)
        assert r.status_code == 401

    def test_stats_requires_auth(self, api):
        r = api.get(f"{BASE_URL}/api/trip-requests/stats", timeout=10)
        assert r.status_code == 401


# ---------------- Admin auth ----------------
class TestAdminAuth:
    def test_login_wrong_creds(self, api):
        r = api.post(f"{BASE_URL}/api/admin/login",
                     json={"username": "admin", "password": "WRONG"}, timeout=10)
        assert r.status_code == 401

    def test_login_missing_fields(self, api):
        r = api.post(f"{BASE_URL}/api/admin/login", json={}, timeout=10)
        assert r.status_code == 400

    def test_login_success_returns_token(self, api):
        r = api.post(f"{BASE_URL}/api/admin/login",
                     json={"username": ADMIN_USERNAME, "password": ADMIN_PASSWORD}, timeout=10)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data.get("token"), str) and len(data["token"]) > 5

    def test_admin_verify_requires_token(self, api):
        r = api.get(f"{BASE_URL}/api/admin/verify", timeout=10)
        assert r.status_code == 401

    def test_admin_verify_with_token(self, api, admin_headers):
        r = api.get(f"{BASE_URL}/api/admin/verify", headers=admin_headers, timeout=10)
        assert r.status_code == 200
        assert r.json().get("valid") is True


# ---------------- Trip request admin ops ----------------
class TestTripRequestAdmin:
    def test_list_with_token(self, api, admin_headers):
        r = api.get(f"{BASE_URL}/api/trip-requests", headers=admin_headers, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert "tripRequests" in data and isinstance(data["tripRequests"], list)
        assert len(data["tripRequests"]) >= 1, "Should contain the trip request created earlier"

    def test_stats_with_token(self, api, admin_headers):
        r = api.get(f"{BASE_URL}/api/trip-requests/stats", headers=admin_headers, timeout=15)
        assert r.status_code == 200
        data = r.json()
        for k in ("total", "new", "contacted", "inProgress", "closed"):
            assert k in data, f"Missing key {k} in stats"
            assert isinstance(data[k], int)

    def test_update_status(self, api, admin_headers):
        trip_id = getattr(pytest, "created_trip_id", None)
        if not trip_id:
            pytest.skip("No trip id available")
        r = api.patch(f"{BASE_URL}/api/trip-requests/{trip_id}",
                      headers=admin_headers, json={"status": "contacted"}, timeout=15)
        assert r.status_code == 200
        assert r.json()["tripRequest"]["status"] == "contacted"


# ---------------- Packages ----------------
class TestPackages:
    pkg_slug = f"test-auto-pkg-{int(time.time())}"

    def test_public_list_packages(self, api):
        r = api.get(f"{BASE_URL}/api/packages", timeout=10)
        assert r.status_code == 200
        assert "packages" in r.json()

    def test_create_package_requires_auth(self, api):
        r = api.post(f"{BASE_URL}/api/packages", json={"name": "x"}, timeout=10)
        assert r.status_code == 401

    def test_create_package_with_auth(self, api, admin_headers):
        # Use 'north-goa' since 'goa' isn't seeded; payload requirement is destinationSlug
        payload = {
            "destinationSlug": "north-goa",
            "name": "TEST_Auto Package",
            "slug": self.pkg_slug,
            "description": "Auto created for tests",
            "duration": "3 Days 2 Nights",
            "price": 9999
        }
        r = api.post(f"{BASE_URL}/api/packages", headers=admin_headers, json=payload, timeout=15)
        assert r.status_code == 201, f"Expected 201, got {r.status_code}: {r.text}"
        pkg = r.json().get("package")
        assert pkg and pkg["slug"] == self.pkg_slug

    def test_created_package_in_public_list(self, api):
        r = api.get(f"{BASE_URL}/api/packages", timeout=10)
        assert r.status_code == 200
        slugs = [p["slug"] for p in r.json()["packages"]]
        assert self.pkg_slug in slugs

    def test_patch_requires_auth(self, api):
        r = api.patch(f"{BASE_URL}/api/packages/{self.pkg_slug}", json={"price": 1}, timeout=10)
        assert r.status_code == 401

    def test_patch_with_auth(self, api, admin_headers):
        r = api.patch(f"{BASE_URL}/api/packages/{self.pkg_slug}",
                      headers=admin_headers, json={"price": 12345}, timeout=15)
        assert r.status_code == 200
        assert r.json()["package"]["price"] == 12345

    def test_delete_requires_auth(self, api):
        r = api.delete(f"{BASE_URL}/api/packages/{self.pkg_slug}", timeout=10)
        assert r.status_code == 401

    def test_delete_with_auth(self, api, admin_headers):
        r = api.delete(f"{BASE_URL}/api/packages/{self.pkg_slug}",
                       headers=admin_headers, timeout=15)
        assert r.status_code == 200
        # Soft delete => no longer in public list
        r2 = api.get(f"{BASE_URL}/api/packages", timeout=10)
        slugs = [p["slug"] for p in r2.json()["packages"]]
        assert self.pkg_slug not in slugs
