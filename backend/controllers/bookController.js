const Book = require('../models/Book');


exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find()
      .populate('addedBy', 'username email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: books.length,
      books
    });
  } catch (error) {
    console.error('Get books error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching books',
      error: error.message
    });
  }
};


exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('addedBy', 'username email');

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    res.json({
      success: true,
      book
    });
  } catch (error) {
    console.error('Get book error:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid book ID'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while fetching book',
      error: error.message
    });
  }
};


exports.addBook = async (req, res) => {
  try {
    const { title, author, isbn, publishedYear, genre, description } = req.body;

    
    if (!title || !author || !isbn || !publishedYear || !genre) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({
        success: false,
        message: 'A book with this ISBN already exists'
      });
    }

    
    const book = new Book({
      title,
      author,
      isbn,
      publishedYear: parseInt(publishedYear),
      genre,
      description,
      addedBy: req.user._id
    });

    await book.save();
    await book.populate('addedBy', 'username email');

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      book
    });

  } catch (error) {
    console.error('Add book error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while adding book',
      error: error.message
    });
  }
};