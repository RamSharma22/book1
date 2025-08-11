# Online Book Review Application

A comprehensive Node.js Express application with JWT authentication for managing book reviews.

## 🚀 Features

### Public Routes (General Users)
- **GET /customer/** - Get all books
- **GET /customer/isbn/:isbn** - Get book by ISBN
- **GET /customer/author/:author** - Get books by author  
- **GET /customer/title/:title** - Get books by title
- **GET /customer/review/:isbn** - Get reviews for a book

### Authentication Routes
- **POST /customer/register** - Register new user
- **POST /customer/login** - Login and receive JWT token

### Protected Routes (Authenticated Users)
- **PUT /customer/auth/review/:isbn** - Add or modify a review
- **DELETE /customer/auth/review/:isbn** - Delete your own review

## 🛠️ Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm run dev
   ```

3. **Server will run on:**
   ```
   http://localhost:5000
   ```

## 📝 Usage Examples

### Register a New User
```bash
curl -X POST http://localhost:5000/customer/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### Add a Review (requires auth token)
```bash
curl -X PUT http://localhost:5000/customer/auth/review/9780123456789 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"review": "Great book!"}'
```

## 🧪 Testing

### Run All Tests
```bash
node test_endpoints.js
```

### Run Async Function Tests
```bash
node async_functions.js
```

## 📁 Project Structure

```
├── index.js              # Main server file
├── booksdb.js             # Pre-loaded books database
├── router/
│   ├── general.js         # Public routes
│   └── auth_users.js      # Protected routes
├── async_functions.js     # Async/await implementations
├── test_endpoints.js      # Endpoint testing
└── README.md
```

## 🔑 Authentication

- Uses **express-session** for session management
- Uses **jsonwebtoken** for JWT tokens
- Session expires after 30 minutes
- JWT tokens expire after 1 hour

## 📊 Task Implementation

- ✅ Task 1: Get all books
- ✅ Task 2: Get book by ISBN
- ✅ Task 3: Get books by author
- ✅ Task 4: Get books by title
- ✅ Task 5: Get book reviews
- ✅ Task 6: Register new user
- ✅ Task 7: Login user
- ✅ Task 8: Add/modify review
- ✅ Task 9: Delete review
- ✅ Task 10: Async get all books
- ✅ Task 11: Promise-based ISBN search
- ✅ Task 12: Async author search
- ✅ Task 13: Async title search

## 🚦 Status Codes

- **200** - Success
- **201** - Created (registration)
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **409** - Conflict (user exists)
- **500** - Server Error

## 🔧 Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT** - Authentication tokens
- **Axios** - HTTP client for async operations
- **express-session** - Session management