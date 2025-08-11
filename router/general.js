const express = require('express');
const books = require('../booksdb.js');
const jwt = require('jsonwebtoken');

let users = [];

const public_users = express.Router();

// Task 1: Get all books
public_users.get('/', function (req, res) {
  try {
    return res.status(200).json({
      message: "All books retrieved successfully",
      data: JSON.stringify(books, null, 2)
    });
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving books", error: error.message });
  }
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  try {
    const isbn = req.params.isbn;
    const book = Object.values(books).find(book => book.isbn === isbn);
    
    if (book) {
      return res.status(200).json({
        message: "Book found successfully",
        data: book
      });
    } else {
      return res.status(404).json({ message: "Book not found with the provided ISBN" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving book", error: error.message });
  }
});

// Task 3: Get books by author
public_users.get('/author/:author', function (req, res) {
  try {
    const author = req.params.author.toLowerCase();
    const booksByAuthor = Object.values(books).filter(book => 
      book.author.toLowerCase().includes(author)
    );
    
    if (booksByAuthor.length > 0) {
      return res.status(200).json({
        message: "Books found successfully",
        author: req.params.author,
        data: booksByAuthor
      });
    } else {
      return res.status(404).json({ 
        message: "No books found for the given author",
        author: req.params.author
      });
    }
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving books by author", error: error.message });
  }
});

// Task 4: Get books by title
public_users.get('/title/:title', function (req, res) {
  try {
    const title = req.params.title.toLowerCase();
    const booksByTitle = Object.values(books).filter(book => 
      book.title.toLowerCase().includes(title)
    );
    
    if (booksByTitle.length > 0) {
      return res.status(200).json({
        message: "Books found successfully",
        title: req.params.title,
        data: booksByTitle
      });
    } else {
      return res.status(404).json({ 
        message: "No books found with the given title",
        title: req.params.title
      });
    }
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving books by title", error: error.message });
  }
});

// Task 5: Get book reviews
public_users.get('/review/:isbn', function (req, res) {
  try {
    const isbn = req.params.isbn;
    const book = Object.values(books).find(book => book.isbn === isbn);
    
    if (book) {
      return res.status(200).json({
        message: "Reviews retrieved successfully",
        isbn: isbn,
        title: book.title,
        reviews: book.reviews
      });
    } else {
      return res.status(404).json({ message: "Book not found with the provided ISBN" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving reviews", error: error.message });
  }
});

// Task 6: Register a new user
public_users.post("/register", (req, res) => {
  try {
    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    if (username.length < 3) {
      return res.status(400).json({ message: "Username must be at least 3 characters long" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    // Check if user already exists
    const existingUser = users.find(user => user.username === username);
    if (existingUser) {
      return res.status(409).json({ message: "Username already exists" });
    }

    // Add new user
    users.push({ username: username, password: password });
    
    return res.status(201).json({ 
      message: "User registered successfully",
      username: username
    });
  } catch (error) {
    return res.status(500).json({ message: "Error during registration", error: error.message });
  }
});

// Task 7: Login user
public_users.post("/login", (req, res) => {
  try {
    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    // Check if user exists and password is correct
    const user = users.find(user => user.username === username && user.password === password);
    
    if (user) {
      // Generate JWT token
      let accessToken = jwt.sign({
        data: password
      }, 'access', { expiresIn: 60 * 60 });

      // Store token in session
      req.session.authorization = {
        accessToken, username
      };

      return res.status(200).json({
        message: "User successfully logged in",
        token: accessToken,
        username: username
      });
    } else {
      return res.status(401).json({ message: "Invalid Login. Check username and password" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Error during login", error: error.message });
  }
});

module.exports.general = public_users;