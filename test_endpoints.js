const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Test data
const testUser = {
  username: 'testuser123',
  password: 'password123'
};

let authToken = '';

async function testEndpoints() {
  console.log('🚀 Starting API Endpoint Tests...\n');

  try {
    // Test 1: Get all books
    console.log('📚 Testing Task 1: Get All Books');
    const allBooks = await axios.get(`${BASE_URL}/customer/`);
    console.log('✓ Status:', allBooks.status);
    console.log('✓ Response:', allBooks.data.message);
    console.log();

    // Test 2: Get book by ISBN
    console.log('🔍 Testing Task 2: Get Book by ISBN');
    const bookByISBN = await axios.get(`${BASE_URL}/customer/isbn/9780123456789`);
    console.log('✓ Status:', bookByISBN.status);
    console.log('✓ Found book:', bookByISBN.data.data.title);
    console.log();

    // Test 3: Get books by author
    console.log('👤 Testing Task 3: Get Books by Author');
    const booksByAuthor = await axios.get(`${BASE_URL}/customer/author/Jane Austen`);
    console.log('✓ Status:', booksByAuthor.status);
    console.log('✓ Books found:', booksByAuthor.data.data.length);
    console.log();

    // Test 4: Get books by title
    console.log('📖 Testing Task 4: Get Books by Title');
    const booksByTitle = await axios.get(`${BASE_URL}/customer/title/Pride`);
    console.log('✓ Status:', booksByTitle.status);
    console.log('✓ Books found:', booksByTitle.data.data.length);
    console.log();

    // Test 5: Get book reviews
    console.log('⭐ Testing Task 5: Get Book Reviews');
    const bookReviews = await axios.get(`${BASE_URL}/customer/review/9780123456789`);
    console.log('✓ Status:', bookReviews.status);
    console.log('✓ Reviews for:', bookReviews.data.title);
    console.log();

    // Test 6: Register user
    console.log('👥 Testing Task 6: Register User');
    const registerResponse = await axios.post(`${BASE_URL}/customer/register`, testUser);
    console.log('✓ Status:', registerResponse.status);
    console.log('✓ Message:', registerResponse.data.message);
    console.log();

    // Test 7: Login user
    console.log('🔐 Testing Task 7: Login User');
    const loginResponse = await axios.post(`${BASE_URL}/customer/login`, testUser);
    console.log('✓ Status:', loginResponse.status);
    console.log('✓ Message:', loginResponse.data.message);
    authToken = loginResponse.data.token;
    console.log('✓ Token received');
    console.log();

    // Test 8: Add review (requires authentication)
    console.log('✍️  Testing Task 8: Add Review');
    const reviewData = { review: 'This is an excellent book! Highly recommended.' };
    const addReviewResponse = await axios.put(
      `${BASE_URL}/customer/auth/review/9780123456789`,
      reviewData,
      {
        headers: { Authorization: `Bearer ${authToken}` }
      }
    );
    console.log('✓ Status:', addReviewResponse.status);
    console.log('✓ Message:', addReviewResponse.data.message);
    console.log();

    // Test 9: Delete review (requires authentication)
    console.log('🗑️  Testing Task 9: Delete Review');
    const deleteReviewResponse = await axios.delete(
      `${BASE_URL}/customer/auth/review/9780123456789`,
      {
        headers: { Authorization: `Bearer ${authToken}` }
      }
    );
    console.log('✓ Status:', deleteReviewResponse.status);
    console.log('✓ Message:', deleteReviewResponse.data.message);
    console.log();

    console.log('🎉 All endpoint tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data?.message || error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
    }
  }
}

// Export for use in other files
module.exports = { testEndpoints };

// Run tests if this file is executed directly
if (require.main === module) {
  // Wait for server to start, then run tests
  setTimeout(testEndpoints, 3000);
}