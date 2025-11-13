const express = require('express');
const { getBooks, getBook, addBook } = require('../controllers/bookController');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();


router.get('/', authenticateToken, getBooks);


router.get('/:id', authenticateToken, getBook);


router.post('/', authenticateToken, requireRole('admin'), addBook);

module.exports = router;