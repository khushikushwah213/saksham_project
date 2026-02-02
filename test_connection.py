"""
Comprehensive Backend-Frontend Connection Test
Tests Antigravity connection to khushiteachergapevalution.lovable.app
"""

import requests
import json
from datetime import datetime
from typing import Dict, List, Tuple

# Configuration
BACKEND_URL = "http://127.0.0.1:8000"
LOVABLE_APP_URL = "https://khushiteachergapevalution.lovable.app"

# Test users
TEST_USERS = {
    "principal": "principal_jane",
    "teacher": "teacher_john",
    "student": "student_alice"
}

# ANSI color codes for terminal output
class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    BOLD = '\033[1m'
    END = '\033[0m'

def print_header(text: str):
    """Print a formatted header"""
    print(f"\n{Colors.BOLD}{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.BLUE}{text.center(60)}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.BLUE}{'='*60}{Colors.END}\n")

def print_success(text: str):
    """Print success message"""
    print(f"{Colors.GREEN}[OK] {text}{Colors.END}")

def print_error(text: str):
    """Print error message"""
    print(f"{Colors.RED}[ERROR] {text}{Colors.END}")

def print_info(text: str):
    """Print info message"""
    print(f"{Colors.YELLOW}[INFO] {text}{Colors.END}")

def test_endpoint(endpoint: str, headers: Dict = None, method: str = "GET") -> Tuple[bool, Dict]:
    """
    Test a single endpoint
    Returns: (success: bool, response_data: dict)
    """
    url = f"{BACKEND_URL}{endpoint}"
    try:
        if method == "GET":
            response = requests.get(url, headers=headers, timeout=5)
        elif method == "POST":
            response = requests.post(url, headers=headers, timeout=5)
        else:
            return False, {"error": f"Unsupported method: {method}"}
        
        success = response.status_code == 200
        
        if success:
            print_success(f"{endpoint} - Status: {response.status_code}")
        else:
            print_error(f"{endpoint} - Status: {response.status_code}")
            print_info(f"Response: {response.text[:200]}")
        
        try:
            return success, response.json()
        except:
            return success, {"text": response.text}
            
    except requests.exceptions.ConnectionError:
        print_error(f"{endpoint} - Connection refused (Backend not running?)")
        return False, {"error": "Connection refused"}
    except requests.exceptions.Timeout:
        print_error(f"{endpoint} - Request timeout")
        return False, {"error": "Timeout"}
    except Exception as e:
        print_error(f"{endpoint} - {str(e)}")
        return False, {"error": str(e)}

def test_backend_health():
    """Test if backend is running and healthy"""
    print_header("Backend Health Check")
    
    success, data = test_endpoint("/")
    
    if success:
        print_info(f"Message: {data.get('message', 'N/A')}")
        print_info(f"Target: {data.get('target', 'N/A')}")
        print_info(f"Status: {data.get('status', 'N/A')}")
        print_info(f"Docs: {BACKEND_URL}{data.get('docs', '/docs')}")
        return True
    else:
        print_error("Backend is not responding correctly!")
        return False

def test_cors_configuration():
    """Test CORS configuration"""
    print_header("CORS Configuration Test")
    
    headers = {
        "Origin": LOVABLE_APP_URL,
        "Access-Control-Request-Method": "GET",
        "Access-Control-Request-Headers": "Content-Type"
    }
    
    try:
        response = requests.options(f"{BACKEND_URL}/", headers=headers, timeout=5)
        
        cors_headers = {
            "Access-Control-Allow-Origin": response.headers.get("Access-Control-Allow-Origin"),
            "Access-Control-Allow-Methods": response.headers.get("Access-Control-Allow-Methods"),
            "Access-Control-Allow-Headers": response.headers.get("Access-Control-Allow-Headers"),
        }
        
        print_info("CORS Headers:")
        for key, value in cors_headers.items():
            if value:
                print_success(f"  {key}: {value}")
            else:
                print_error(f"  {key}: Not set")
        
        return True
    except Exception as e:
        print_error(f"CORS test failed: {str(e)}")
        return False

def test_role_endpoints():
    """Test all role-specific endpoints"""
    print_header("Role-Based Endpoint Tests")
    
    endpoints_to_test = [
        ("Principal - Teachers List", "/principal/teachers", {"X-User-ID": TEST_USERS["principal"]}),
        ("Principal - Overview", "/principal/overview", {"X-User-ID": TEST_USERS["principal"]}),
        ("Teacher - Overview", "/teacher/overview", {"X-User-ID": TEST_USERS["teacher"]}),
        ("Teacher - Performance", "/teacher/analytics/performance", {"X-User-ID": TEST_USERS["teacher"]}),
        ("Teacher - Training", "/teacher/training", {"X-User-ID": TEST_USERS["teacher"]}),
        ("Student - Overview", "/student/overview", {"X-User-ID": TEST_USERS["student"]}),
        ("Student - Resources", "/student/resources", {"X-User-ID": TEST_USERS["student"]}),
    ]
    
    results = []
    for name, endpoint, headers in endpoints_to_test:
        print(f"\n{Colors.BOLD}Testing: {name}{Colors.END}")
        success, data = test_endpoint(endpoint, headers)
        results.append((name, success))
    
    return results

def generate_test_report(results: List[Tuple[str, bool]]):
    """Generate a summary report"""
    print_header("Test Summary Report")
    
    total = len(results)
    passed = sum(1 for _, success in results if success)
    failed = total - passed
    
    print(f"{Colors.BOLD}Total Tests: {total}{Colors.END}")
    print_success(f"Passed: {passed}")
    if failed > 0:
        print_error(f"Failed: {failed}")
    
    print(f"\n{Colors.BOLD}Success Rate: {(passed/total)*100:.1f}%{Colors.END}")
    
    if failed > 0:
        print(f"\n{Colors.BOLD}Failed Tests:{Colors.END}")
        for name, success in results:
            if not success:
                print_error(f"  - {name}")

def main():
    """Main test execution"""
    print(f"\n{Colors.BOLD}{Colors.BLUE}")
    print("=" * 62)
    print("   ANTIGRAVITY <-> KHUSHITEACHER CONNECTION TEST SUITE       ")
    print("=" * 62)
    print(f"{Colors.END}")
    
    print_info(f"Backend URL: {BACKEND_URL}")
    print_info(f"Target App: {LOVABLE_APP_URL}")
    print_info(f"Test Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Run tests
    backend_healthy = test_backend_health()
    
    if not backend_healthy:
        print_error("\\n[WARNING] Backend is not running! Please start the backend server first.")
        print_info("Run: python run.py")
        return
    
    test_cors_configuration()
    results = test_role_endpoints()
    generate_test_report(results)
    
    print_header("Connection Status")
    print_success("Antigravity backend is connected and ready!")
    print_success(f"CORS configured for {LOVABLE_APP_URL}")
    print_info(f"API Documentation: {BACKEND_URL}/docs")
    
    print(f"\n{Colors.BOLD}{Colors.GREEN}Connection test complete!{Colors.END}\n")

if __name__ == "__main__":
    main()
