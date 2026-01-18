#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Mukshi Pet Marketplace
Tests all implemented endpoints with proper authentication flow
"""

import requests
import json
import os
import time
from pathlib import Path
from io import BytesIO
from PIL import Image
import tempfile

# Configuration
BASE_URL = "https://pethub-upgrade.preview.emergentagent.com/api"
TEST_PHONE = "9876543210"
TEST_PASSWORD = "password123"
TEST_OTP = "123456"  # Will check logs for actual OTP

class APITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.session = requests.Session()
        self.auth_token = None
        self.test_user_id = None
        self.test_pet_id = None
        self.test_reel_id = None
        
    def log(self, message, level="INFO"):
        """Log test messages"""
        print(f"[{level}] {message}")
        
    def create_test_image(self, filename="test_pet.jpg", size=(200, 200)):
        """Create a test image file"""
        img = Image.new('RGB', size, color='blue')
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.jpg')
        img.save(temp_file.name, 'JPEG')
        return temp_file.name
        
    def create_test_video(self, filename="test_video.mp4"):
        """Create a small test video file (mock)"""
        # Create a small binary file to simulate video
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.mp4')
        temp_file.write(b'fake video content for testing' * 1000)  # ~27KB
        temp_file.close()
        return temp_file.name
        
    def make_request(self, method, endpoint, **kwargs):
        """Make HTTP request with proper error handling"""
        url = f"{self.base_url}{endpoint}"
        
        # Add auth header if token exists
        if self.auth_token and 'headers' not in kwargs:
            kwargs['headers'] = {}
        if self.auth_token:
            kwargs['headers']['Authorization'] = f"Bearer {self.auth_token}"
            
        try:
            response = self.session.request(method, url, **kwargs)
            self.log(f"{method} {endpoint} -> {response.status_code}")
            
            # Try to parse JSON response
            try:
                return response.status_code, response.json()
            except:
                return response.status_code, {"error": "Invalid JSON response", "text": response.text}
                
        except Exception as e:
            self.log(f"Request failed: {str(e)}", "ERROR")
            return 0, {"error": str(e)}
    
    # ==================== Authentication Tests ====================
    
    def test_auth_register(self):
        """Test user registration"""
        self.log("Testing POST /auth/register")
        
        data = {
            "phone": TEST_PHONE,
            "name": "Test User",
            "email": "test@example.com",
            "password": TEST_PASSWORD
        }
        
        status, response = self.make_request("POST", "/auth/register", json=data)
        
        if status == 200 and response.get("success"):
            self.log("✅ Registration successful")
            return True
        else:
            # User might already exist, that's okay
            if "already registered" in response.get("message", "").lower():
                self.log("✅ User already exists (expected)")
                return True
            else:
                self.log(f"❌ Registration failed: {response}", "ERROR")
                return False
    
    def test_auth_login(self):
        """Test user login"""
        self.log("Testing POST /auth/login")
        
        data = {
            "phone": TEST_PHONE,
            "password": TEST_PASSWORD
        }
        
        status, response = self.make_request("POST", "/auth/login", json=data)
        
        if status == 200 and response.get("success"):
            self.log("✅ Login successful - OTP sent")
            return True
        else:
            self.log(f"❌ Login failed: {response}", "ERROR")
            return False
    
    def test_auth_verify_otp(self):
        """Test OTP verification"""
        self.log("Testing POST /auth/verify-otp")
        
        data = {
            "phone": TEST_PHONE,
            "otp": TEST_OTP
        }
        
        status, response = self.make_request("POST", "/auth/verify-otp", json=data)
        
        if status == 200 and response.get("success"):
            self.auth_token = response["data"]["token"]
            self.test_user_id = response["data"]["user"]["id"]
            self.log("✅ OTP verification successful - Token obtained")
            return True
        else:
            self.log(f"❌ OTP verification failed: {response}", "ERROR")
            return False
    
    def test_auth_me(self):
        """Test get current user"""
        self.log("Testing GET /auth/me")
        
        status, response = self.make_request("GET", "/auth/me")
        
        if status == 200 and response.get("success"):
            self.log("✅ User info retrieved successfully")
            return True
        else:
            self.log(f"❌ Get user info failed: {response}", "ERROR")
            return False
    
    def test_auth_resend_otp(self):
        """Test resend OTP"""
        self.log("Testing POST /auth/resend-otp")
        
        data = {"phone": TEST_PHONE}
        
        status, response = self.make_request("POST", "/auth/resend-otp", json=data)
        
        if status == 200 and response.get("success"):
            self.log("✅ OTP resent successfully")
            return True
        else:
            self.log(f"❌ Resend OTP failed: {response}", "ERROR")
            return False
    
    # ==================== Pet Listings Tests ====================
    
    def test_pets_create(self):
        """Test creating pet listing with image upload"""
        self.log("Testing POST /pets (with image upload)")
        
        if not self.auth_token:
            self.log("❌ No auth token - skipping pet creation", "ERROR")
            return False
        
        # Create test images
        image1_path = self.create_test_image("pet1.jpg")
        image2_path = self.create_test_image("pet2.jpg")
        
        try:
            with open(image1_path, 'rb') as img1, open(image2_path, 'rb') as img2:
                files = [
                    ('images', ('pet1.jpg', img1, 'image/jpeg')),
                    ('images', ('pet2.jpg', img2, 'image/jpeg'))
                ]
                
                data = {
                    'name': 'Golden Retriever Puppy',
                    'category': 'dog',
                    'breed': 'Golden Retriever',
                    'age': '3 months',
                    'gender': 'male',
                    'price': 25000,
                    'location': 'Mumbai, Maharashtra',
                    'city': 'Mumbai',
                    'description': 'Beautiful golden retriever puppy, very friendly and playful',
                    'vaccinated': True,
                    'certified': True
                }
                
                status, response = self.make_request("POST", "/pets", files=files, data=data)
                
                if status == 200 and response.get("success"):
                    self.test_pet_id = response["data"]["pet_id"]
                    self.log("✅ Pet listing created successfully")
                    return True
                else:
                    self.log(f"❌ Pet creation failed: {response}", "ERROR")
                    return False
                    
        except Exception as e:
            self.log(f"❌ Pet creation error: {str(e)}", "ERROR")
            return False
        finally:
            # Clean up temp files
            try:
                os.unlink(image1_path)
                os.unlink(image2_path)
            except:
                pass
    
    def test_pets_list(self):
        """Test getting pets list"""
        self.log("Testing GET /pets")
        
        status, response = self.make_request("GET", "/pets")
        
        if status == 200 and response.get("success"):
            pets_count = len(response["data"]["pets"])
            self.log(f"✅ Pets list retrieved - {pets_count} pets found")
            return True
        else:
            self.log(f"❌ Get pets failed: {response}", "ERROR")
            return False
    
    def test_pets_list_with_filters(self):
        """Test pets list with filters"""
        self.log("Testing GET /pets with filters")
        
        params = {
            'category': 'dog',
            'search': 'golden',
            'min_price': 10000,
            'max_price': 50000,
            'limit': 10
        }
        
        status, response = self.make_request("GET", "/pets", params=params)
        
        if status == 200 and response.get("success"):
            self.log("✅ Filtered pets list retrieved")
            return True
        else:
            self.log(f"❌ Filtered pets failed: {response}", "ERROR")
            return False
    
    def test_pets_get_single(self):
        """Test getting single pet details"""
        if not self.test_pet_id:
            self.log("❌ No test pet ID - skipping single pet test", "ERROR")
            return False
            
        self.log(f"Testing GET /pets/{self.test_pet_id}")
        
        status, response = self.make_request("GET", f"/pets/{self.test_pet_id}")
        
        if status == 200 and response.get("success"):
            self.log("✅ Single pet details retrieved")
            return True
        else:
            self.log(f"❌ Get single pet failed: {response}", "ERROR")
            return False
    
    # ==================== Reels Tests ====================
    
    def test_reels_create(self):
        """Test creating reel with video upload"""
        self.log("Testing POST /reels (with video upload)")
        
        if not self.auth_token:
            self.log("❌ No auth token - skipping reel creation", "ERROR")
            return False
        
        video_path = self.create_test_video()
        
        try:
            with open(video_path, 'rb') as video_file:
                files = {
                    'video': ('test_video.mp4', video_file, 'video/mp4')
                }
                
                data = {
                    'caption': 'My cute pet playing in the garden! 🐕',
                    'category': 'pets'
                }
                
                status, response = self.make_request("POST", "/reels", files=files, data=data)
                
                if status == 200 and response.get("success"):
                    self.test_reel_id = response["data"]["reel_id"]
                    self.log("✅ Reel uploaded successfully")
                    return True
                else:
                    self.log(f"❌ Reel creation failed: {response}", "ERROR")
                    return False
                    
        except Exception as e:
            self.log(f"❌ Reel creation error: {str(e)}", "ERROR")
            return False
        finally:
            try:
                os.unlink(video_path)
            except:
                pass
    
    def test_reels_list(self):
        """Test getting reels feed"""
        self.log("Testing GET /reels")
        
        status, response = self.make_request("GET", "/reels")
        
        if status == 200 and response.get("success"):
            reels_count = len(response["data"]["reels"])
            self.log(f"✅ Reels feed retrieved - {reels_count} reels found")
            return True
        else:
            self.log(f"❌ Get reels failed: {response}", "ERROR")
            return False
    
    def test_reels_like(self):
        """Test liking a reel"""
        if not self.test_reel_id:
            self.log("❌ No test reel ID - skipping like test", "ERROR")
            return False
            
        self.log(f"Testing POST /reels/{self.test_reel_id}/like")
        
        status, response = self.make_request("POST", f"/reels/{self.test_reel_id}/like")
        
        if status == 200 and response.get("success"):
            self.log("✅ Reel liked successfully")
            return True
        else:
            self.log(f"❌ Like reel failed: {response}", "ERROR")
            return False
    
    def test_reels_unlike(self):
        """Test unliking a reel"""
        if not self.test_reel_id:
            self.log("❌ No test reel ID - skipping unlike test", "ERROR")
            return False
            
        self.log(f"Testing DELETE /reels/{self.test_reel_id}/like")
        
        status, response = self.make_request("DELETE", f"/reels/{self.test_reel_id}/like")
        
        if status == 200 and response.get("success"):
            self.log("✅ Reel unliked successfully")
            return True
        else:
            self.log(f"❌ Unlike reel failed: {response}", "ERROR")
            return False
    
    # ==================== Favorites Tests ====================
    
    def test_favorites_list_empty(self):
        """Test getting empty favorites list"""
        self.log("Testing GET /favorites (empty)")
        
        status, response = self.make_request("GET", "/favorites")
        
        if status == 200 and response.get("success"):
            self.log("✅ Empty favorites list retrieved")
            return True
        else:
            self.log(f"❌ Get favorites failed: {response}", "ERROR")
            return False
    
    def test_favorites_add(self):
        """Test adding pet to favorites"""
        if not self.test_pet_id:
            self.log("❌ No test pet ID - skipping add favorite test", "ERROR")
            return False
            
        self.log(f"Testing POST /favorites/{self.test_pet_id}")
        
        status, response = self.make_request("POST", f"/favorites/{self.test_pet_id}")
        
        if status == 200 and response.get("success"):
            self.log("✅ Pet added to favorites")
            return True
        else:
            self.log(f"❌ Add favorite failed: {response}", "ERROR")
            return False
    
    def test_favorites_list_with_items(self):
        """Test getting favorites list with items"""
        self.log("Testing GET /favorites (with items)")
        
        status, response = self.make_request("GET", "/favorites")
        
        if status == 200 and response.get("success"):
            favorites_count = len(response["data"]["favorites"])
            self.log(f"✅ Favorites list retrieved - {favorites_count} items")
            return True
        else:
            self.log(f"❌ Get favorites failed: {response}", "ERROR")
            return False
    
    def test_favorites_remove(self):
        """Test removing pet from favorites"""
        if not self.test_pet_id:
            self.log("❌ No test pet ID - skipping remove favorite test", "ERROR")
            return False
            
        self.log(f"Testing DELETE /favorites/{self.test_pet_id}")
        
        status, response = self.make_request("DELETE", f"/favorites/{self.test_pet_id}")
        
        if status == 200 and response.get("success"):
            self.log("✅ Pet removed from favorites")
            return True
        else:
            self.log(f"❌ Remove favorite failed: {response}", "ERROR")
            return False
    
    # ==================== User Profile Tests ====================
    
    def test_user_profile(self):
        """Test getting user profile"""
        self.log("Testing GET /user/profile")
        
        status, response = self.make_request("GET", "/user/profile")
        
        if status == 200 and response.get("success"):
            self.log("✅ User profile retrieved")
            return True
        else:
            self.log(f"❌ Get profile failed: {response}", "ERROR")
            return False
    
    def test_user_listings(self):
        """Test getting user's listings"""
        self.log("Testing GET /user/listings")
        
        status, response = self.make_request("GET", "/user/listings")
        
        if status == 200 and response.get("success"):
            listings_count = len(response["data"]["listings"])
            self.log(f"✅ User listings retrieved - {listings_count} listings")
            return True
        else:
            self.log(f"❌ Get user listings failed: {response}", "ERROR")
            return False
    
    # ==================== Error Cases Tests ====================
    
    def test_error_cases(self):
        """Test various error scenarios"""
        self.log("Testing error cases...")
        
        results = []
        
        # Test invalid pet ID
        status, response = self.make_request("GET", "/pets/invalid-id")
        if status == 200 and not response.get("success"):
            self.log("✅ Invalid pet ID handled correctly")
            results.append(True)
        else:
            self.log("❌ Invalid pet ID not handled properly")
            results.append(False)
        
        # Test unauthorized access
        old_token = self.auth_token
        self.auth_token = "invalid-token"
        status, response = self.make_request("GET", "/user/profile")
        if status in [401, 403] or not response.get("success"):
            self.log("✅ Unauthorized access handled correctly")
            results.append(True)
        else:
            self.log("❌ Unauthorized access not handled properly")
            results.append(False)
        
        self.auth_token = old_token
        
        return all(results)
    
    # ==================== Main Test Runner ====================
    
    def run_all_tests(self):
        """Run all tests in sequence"""
        self.log("=" * 60)
        self.log("STARTING MUKSHI PET MARKETPLACE BACKEND TESTS")
        self.log("=" * 60)
        
        test_results = {}
        
        # Authentication Tests
        self.log("\n🔐 AUTHENTICATION TESTS")
        test_results['auth_register'] = self.test_auth_register()
        test_results['auth_login'] = self.test_auth_login()
        test_results['auth_verify_otp'] = self.test_auth_verify_otp()
        test_results['auth_me'] = self.test_auth_me()
        test_results['auth_resend_otp'] = self.test_auth_resend_otp()
        
        # Pet Listings Tests
        self.log("\n🐕 PET LISTINGS TESTS")
        test_results['pets_create'] = self.test_pets_create()
        test_results['pets_list'] = self.test_pets_list()
        test_results['pets_list_filtered'] = self.test_pets_list_with_filters()
        test_results['pets_get_single'] = self.test_pets_get_single()
        
        # Reels Tests
        self.log("\n🎥 REELS TESTS")
        test_results['reels_create'] = self.test_reels_create()
        test_results['reels_list'] = self.test_reels_list()
        test_results['reels_like'] = self.test_reels_like()
        test_results['reels_unlike'] = self.test_reels_unlike()
        
        # Favorites Tests
        self.log("\n❤️ FAVORITES TESTS")
        test_results['favorites_empty'] = self.test_favorites_list_empty()
        test_results['favorites_add'] = self.test_favorites_add()
        test_results['favorites_list'] = self.test_favorites_list_with_items()
        test_results['favorites_remove'] = self.test_favorites_remove()
        
        # User Profile Tests
        self.log("\n👤 USER PROFILE TESTS")
        test_results['user_profile'] = self.test_user_profile()
        test_results['user_listings'] = self.test_user_listings()
        
        # Error Cases
        self.log("\n⚠️ ERROR HANDLING TESTS")
        test_results['error_cases'] = self.test_error_cases()
        
        # Summary
        self.log("\n" + "=" * 60)
        self.log("TEST RESULTS SUMMARY")
        self.log("=" * 60)
        
        passed = sum(1 for result in test_results.values() if result)
        total = len(test_results)
        
        for test_name, result in test_results.items():
            status = "✅ PASS" if result else "❌ FAIL"
            self.log(f"{test_name}: {status}")
        
        self.log(f"\nOVERALL: {passed}/{total} tests passed ({passed/total*100:.1f}%)")
        
        if passed == total:
            self.log("🎉 ALL TESTS PASSED!")
        else:
            self.log(f"⚠️ {total - passed} tests failed")
        
        return test_results

if __name__ == "__main__":
    tester = APITester()
    results = tester.run_all_tests()