const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("../booksdb.js");
const regd_users = express.Router();

const isValid = (username) => {
  // Check if username exists in users array (you'd need to import users from general.js or use a shared user store)
  return username && username.length >= 3;
};

const authenticatedUser = (username, password) => {
  // In a real application, you'd check against a database
  return username && password;
};

// Task 8: Add or modify a book review
regd_users.put("/review/:isbn", (req, res) => {
  try {
    const isbn = req.params.isbn;
    const review = req.body.review;
    const username = req.session?.authorization?.username;

    if (!username) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (!review) {
      return res.status(400).json({ message: "Review content is required" });
    }

    // Find book by ISBN
    const book = Object.values(books).find(book => book.isbn === isbn);
    
    if (!book) {
      return res.status(404).json({ message: "Book not found with the provided ISBN" });
    }

    // Add or update review
    if (!book.reviews) {
      book.reviews = {};
    }
    
    book.reviews[username] = review;

    return res.status(200).json({
      message: "Review added/updated successfully",
      isbn: isbn,
      username: username,
      review: review,
      book_title: book.title
    });
  } catch (error) {
    return res.status(500).json({ message: "Error adding/updating review", error: error.message });
  }
});

// Task 9: Delete a book review
regd_users.delete("/review/:isbn", (req, res) => {
  try {
    const isbn = req.params.isbn;
    const username = req.session?.authorization?.username;

    if (!username) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // Find book by ISBN
    const book = Object.values(books).find(book => book.isbn === isbn);
    
    if (!book) {
      return res.status(404).json({ message: "Book not found with the provided ISBN" });
    }

    // Check if user has a review for this book
    if (!book.reviews || !book.reviews[username]) {
      return res.status(404).json({ message: "No review found for this user and book" });
    }

    // Delete the review
    delete book.reviews[username];

    return res.status(200).json({
      message: "Review deleted successfully",
      isbn: isbn,
      username: username,
      book_title: book.title
    });
  } catch (error) {
    return res.status(500).json({ message: "Error deleting review", error: error.message });
  }
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = regd_users;