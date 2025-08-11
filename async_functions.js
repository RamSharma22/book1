const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async callback function
async function getAllBooksAsync() {
  try {
    console.log('\n=== Task 10: Get All Books Using Async/Await ===');
    const response = await axios.get(`${BASE_URL}/customer/`);
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error fetching all books:', error.message);
    throw error;
  }
}

// Task 11: Search by ISBN using Promises
function getBookByISBN(isbn) {
  console.log('\n=== Task 11: Get Book by ISBN Using Promises ===');
  return new Promise((resolve, reject) => {
    axios.get(`${BASE_URL}/customer/isbn/${isbn}`)
      .then(response => {
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(response.data, null, 2));
        resolve(response.data);
      })
      .catch(error => {
        console.error('Error fetching book by ISBN:', error.message);
        reject(error);
      });
  });
}

// Task 12: Search by Author using async/await
async function getBooksByAuthor(author) {
  try {
    console.log('\n=== Task 12: Get Books by Author Using Async/Await ===');
    const response = await axios.get(`${BASE_URL}/customer/author/${encodeURIComponent(author)}`);
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error fetching books by author:', error.message);
    throw error;
  }
}

// Task 13: Search by Title using async/await
async function getBooksByTitle(title) {
  try {
    console.log('\n=== Task 13: Get Books by Title Using Async/Await ===');
    const response = await axios.get(`${BASE_URL}/customer/title/${encodeURIComponent(title)}`);
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error fetching books by title:', error.message);
    throw error;
  }
}

// Function to run all async tests
async function runAsyncTests() {
  console.log('Starting Async Function Tests...\n');
  
  try {
    // Wait a bit for server to be ready
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Task 10: Get all books
    await getAllBooksAsync();
    
    // Task 11: Get book by ISBN
    await getBookByISBN('9780123456789');
    
    // Task 12: Get books by author
    await getBooksByAuthor('Jane Austen');
    
    // Task 13: Get books by title
    await getBooksByTitle('Pride');
    
    console.log('\n✓ All async tests completed successfully!');
  } catch (error) {
    console.error('Async test failed:', error.message);
  }
}

// Export functions
module.exports = {
  getAllBooksAsync,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  runAsyncTests
};

// Run tests if this file is executed directly
if (require.main === module) {
  runAsyncTests();
}