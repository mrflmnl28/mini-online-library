import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get('/books');
      if (response.data.success) {
        setBooks(response.data.books);
      } else {
        setError('Failed to fetch books');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loading-container"><div className="loading">Loading Library...</div></div>;
  if (error) return <div className="error-message">📚 {error}</div>;

  return (
    <div className="book-list">
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-number">{books.length}</div>
          <div className="stat-label">Total Books</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {[...new Set(books.map(book => book.author))].length}
          </div>
          <div className="stat-label">Unique Authors</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {[...new Set(books.map(book => book.genre))].length}
          </div>
          <div className="stat-label">Genres</div>
        </div>
      </div>

      <h2>📖 Digital Library</h2>

      {}
      <div style={{ maxWidth: '500px', margin: '0 auto 3rem auto' }}>
        <div className="form-group">
          <input
            type="text"
            placeholder="🔍 Search books by title, author, or genre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ marginBottom: '0' }}
          />
        </div>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
          <p>No books found{matchMedia && searchTerm && ` for "${searchTerm}"`}</p>
          <p style={{ color: 'var(--text-muted)' }}>
            {searchTerm ? 'Try adjusting your search terms' : 'Admins can add books to get started'}
          </p>
        </div>
      ) : (
        <>
          {searchTerm && (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Found {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} matching "{searchTerm}"
            </p>
          )}
          <div className="books-grid">
            {filteredBooks.map(book => (
              <div key={book._id} className="book-card shine">
                <h3>📘 {book.title}</h3>
                <p><strong> Author:</strong> {book.author}</p>
                <p><strong> ISBN:</strong> {book.isbn}</p>
                <p><strong> Published:</strong> {book.publishedYear}</p>
                <p><strong> Genre:</strong> {book.genre}</p>
                {book.description && (
                  <p><strong> Description:</strong> {book.description}</p>
                )}
                <small>👤 Added by: {book.addedBy?.username}</small>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default BookList;