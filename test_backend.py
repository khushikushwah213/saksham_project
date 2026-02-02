import requests
import sys

BASE_URL = "http://127.0.0.1:8000"

def test_endpoint(role, endpoint, headers={}):
    url = f"{BASE_URL}{endpoint}"
    try:
        response = requests.get(url, headers=headers)
        print(f"[{role.upper()}] {endpoint}: {response.status_code}")
        if response.status_code != 200:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"[{role.upper()}] {endpoint}: FAILED - {e}")

print("--- Testing Backend Endpoints ---")
test_endpoint("public", "/")
test_endpoint("principal", "/principal/teachers", {"X-User-ID": "principal_jane"})
test_endpoint("principal", "/principal/overview", {"X-User-ID": "principal_jane"})
test_endpoint("teacher", "/teacher/overview", {"X-User-ID": "teacher_john"})
test_endpoint("student", "/student/overview", {"X-User-ID": "student_alice"})
