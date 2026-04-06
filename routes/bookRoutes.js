const express = require("express");
const Book = require("../models/Book");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create Book (Protected)
router.post("/", protect, async (req, res) => {
  try {
    const { title, author, publishedYear } = req.body;

    const book = await Book.create({
      title,
      author,
      publishedYear,
      createdBy: req.user.id
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Books (Public)
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Get Book By ID (Public)
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update Book (Protected)
router.put("/:id", protect, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    book.publishedYear = req.body.publishedYear || book.publishedYear;

    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete Book (Protected)
router.delete("/:id", protect, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    await book.deleteOne();
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;