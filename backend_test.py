import requests
import sys
import json
import base64
from datetime import datetime

class EVSServicesAPITester:
    def __init__(self, base_url="https://nettoyage-moderne.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name}")
        else:
            print(f"❌ {name} - {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        
        if self.token and 'Authorization' not in test_headers:
            test_headers['Authorization'] = f'Bearer {self.token}'

        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}"
            
            if not success:
                try:
                    error_data = response.json()
                    details += f", Response: {error_data}"
                except:
                    details += f", Response: {response.text[:200]}"
            
            self.log_test(name, success, details)
            return success, response.json() if success and response.content else {}

        except Exception as e:
            self.log_test(name, False, f"Error: {str(e)}")
            return False, {}

    def test_health_endpoints(self):
        """Test health check endpoints"""
        print("\n🔍 Testing Health Endpoints...")
        
        # Test root endpoint
        self.run_test("Root endpoint", "GET", "", 200)
        
        # Test health check
        self.run_test("Health check", "GET", "health", 200)

    def test_auth_flow(self):
        """Test authentication flow"""
        print("\n🔍 Testing Authentication Flow...")
        
        # Test user registration
        timestamp = datetime.now().strftime("%H%M%S")
        test_user = {
            "email": f"test_user_{timestamp}@example.com",
            "password": "TestPass123!",
            "company_name": "Test Company",
            "contact_name": "Test User",
            "phone": "0123456789"
        }
        
        success, response = self.run_test(
            "User registration",
            "POST",
            "auth/register",
            200,
            data=test_user
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.user_id = response['user']['id']
            print(f"   Token obtained: {self.token[:20]}...")
        
        # Test login with same credentials
        login_data = {
            "email": test_user["email"],
            "password": test_user["password"]
        }
        
        success, response = self.run_test(
            "User login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            print(f"   Login token: {self.token[:20]}...")
        
        # Test get current user
        if self.token:
            self.run_test("Get current user", "GET", "auth/me", 200)
        
        # Test invalid login
        invalid_login = {
            "email": "invalid@example.com",
            "password": "wrongpassword"
        }
        self.run_test("Invalid login", "POST", "auth/login", 401, data=invalid_login)

    def test_contact_form(self):
        """Test contact form submission"""
        print("\n🔍 Testing Contact Form...")
        
        contact_data = {
            "first_name": "Jean",
            "last_name": "Dupont",
            "company": "Test Company",
            "email": "jean.dupont@test.com",
            "phone": "0123456789",
            "sector": "Commerce / Retail",
            "message": "Test message for cleaning services"
        }
        
        success, response = self.run_test(
            "Submit contact form",
            "POST",
            "contact",
            200,
            data=contact_data
        )
        
        if success:
            print(f"   Contact ID: {response.get('id', 'N/A')}")
        
        # Test get contacts (should work without auth for admin purposes)
        self.run_test("Get contacts", "GET", "contacts", 200)

    def test_documents_crud(self):
        """Test documents CRUD operations"""
        print("\n🔍 Testing Documents CRUD...")
        
        if not self.token:
            print("❌ No auth token available for documents testing")
            return
        
        # Create a test document
        test_file_content = "This is a test document content"
        encoded_content = base64.b64encode(test_file_content.encode()).decode()
        
        doc_data = {
            "title": "Test Contract",
            "document_type": "contract",
            "file_data": encoded_content,
            "file_name": "test_contract.txt"
        }
        
        success, response = self.run_test(
            "Create document",
            "POST",
            "documents",
            200,
            data=doc_data
        )
        
        doc_id = None
        if success:
            doc_id = response.get('id')
            print(f"   Document ID: {doc_id}")
        
        # Get all documents
        self.run_test("Get documents", "GET", "documents", 200)
        
        # Get specific document
        if doc_id:
            self.run_test("Get specific document", "GET", f"documents/{doc_id}", 200)
            
            # Delete document
            self.run_test("Delete document", "DELETE", f"documents/{doc_id}", 200)

    def test_photos_crud(self):
        """Test photos CRUD operations"""
        print("\n🔍 Testing Photos CRUD...")
        
        if not self.token:
            print("❌ No auth token available for photos testing")
            return
        
        # Create a test photo (small base64 image)
        # This is a minimal 1x1 pixel PNG
        test_image = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
        
        photo_data = {
            "title": "Test Intervention Photo",
            "description": "Photo test description",
            "location": "Test Location",
            "image_data": test_image,
            "intervention_date": "2024-01-15"
        }
        
        success, response = self.run_test(
            "Create photo",
            "POST",
            "photos",
            200,
            data=photo_data
        )
        
        photo_id = None
        if success:
            photo_id = response.get('id')
            print(f"   Photo ID: {photo_id}")
        
        # Get all photos
        self.run_test("Get photos", "GET", "photos", 200)
        
        # Get photo image
        if photo_id:
            self.run_test("Get photo image", "GET", f"photos/{photo_id}/image", 200)
            
            # Delete photo
            self.run_test("Delete photo", "DELETE", f"photos/{photo_id}", 200)

    def test_unauthorized_access(self):
        """Test unauthorized access to protected endpoints"""
        print("\n🔍 Testing Unauthorized Access...")
        
        # Temporarily remove token
        original_token = self.token
        self.token = None
        
        # Test protected endpoints without token
        self.run_test("Get documents (no auth)", "GET", "documents", 401)
        self.run_test("Get photos (no auth)", "GET", "photos", 401)
        self.run_test("Get user profile (no auth)", "GET", "auth/me", 401)
        
        # Restore token
        self.token = original_token

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting EVS Services API Tests...")
        print(f"Testing against: {self.base_url}")
        
        try:
            self.test_health_endpoints()
            self.test_contact_form()
            self.test_auth_flow()
            self.test_documents_crud()
            self.test_photos_crud()
            self.test_unauthorized_access()
            
        except Exception as e:
            print(f"❌ Test suite error: {str(e)}")
        
        # Print summary
        print(f"\n📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed")
            return 1

def main():
    tester = EVSServicesAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())