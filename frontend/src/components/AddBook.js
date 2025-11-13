import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddBook = () => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    publishedYear: '',
    genre: '',
    description: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { title, author, isbn, publishedYear, genre, description } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    
    if (!title || !author || !isbn || !publishedYear || !genre) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (publishedYear < 1000 || publishedYear > new Date().getFullYear()) {
      setError('Please enter a valid published year');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('/books', {
        title,
        author,
        isbn,
        publishedYear: parseInt(publishedYear),
        genre,
        description
      });

      if (response.data.success) {
        setSuccess('Book added successfully!');
        setFormData({
          title: '',
          author: '',
          isbn: '',
          publishedYear: '',
          genre: '',
          description: ''
        });
        
        
        setTimeout(() => {
          navigate('/books');
        }, 2000);
      } else {
        setError(response.data.message || 'Failed to add book');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-book">
      <h2>Add New Book</h2>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <form onSubmit={onSubmit} className="book-form">
        <div className="form-group">
          <label>Title: *</label>
          <input
            type="text"
            name="title"
            value={title}
            onChange={onChange}
            required
            disabled={loading}
            maxLength="200"
          />
        </div>
        
        <div className="form-group">
          <label>Author: *</label>
          <input
            type="text"
            name="author"
            value={author}
            onChange={onChange}
            required
            disabled={loading}
            maxLength="100"
          />
        </div>
        
        <div className="form-group">
          <label>ISBN: *</label>
          <input
            type="text"
            name="isbn"
            value={isbn}
            onChange={onChange}
            required
            disabled={loading}
            placeholder="10 or 13 digits"
          />
        </div>
        
        <div className="form-group">
          <label>Published Year: *</label>
          <input
            type="number"
            name="publishedYear"
            value={publishedYear}
            onChange={onChange}
            required
            disabled={loading}
            min="1000"
            max={new Date().getFullYear()}
          />
        </div>
        
        <div className="form-group">
          <label>Genre: *</label>
          <input
            type="text"
            name="genre"
            value={genre}
            onChange={onChange}
            required
            disabled={loading}
            maxLength="50"
          />
        </div>
        
        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={description}
            onChange={onChange}
            rows="4"
            disabled={loading}
            maxLength="1000"
            placeholder="Optional book description..."
          />
        </div>
        
        <button type="submit" className="btn-primary" disabled={loading}>
  {loading ? (
    <>
      <span style={{ marginRight: '8px' }}>⏳</span>
      Adding Book...
    </>
  ) : (
    <>
      <span style={{ marginRight: '8px' }}>📚</span>
      Add Book to Library
    </>
  )}
</button>
      </form>
    </div>
  );
};

export default AddBook;