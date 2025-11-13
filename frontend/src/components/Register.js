import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Register = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { username, email, password, confirmPassword, role } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    
    if (!username || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('/auth/register', {
        username,
        email,
        password,
        role
      });

      if (response.data.success) {
        onLogin(response.data.token, response.data.user);
      } else {
        setError(response.data.message || 'Registration failed');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>📝 Join Our Library</h2>
        {error && <div className="error-message">⚠️ {error}</div>}
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label> Username:</label>
            <input
              type="text"
              name="username"
              value={username}
              onChange={onChange}
              required
              disabled={loading}
              minLength="3"
              placeholder="Choose a username"
            />
          </div>
          <div className="form-group">
            <label> Email:</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={onChange}
              required
              disabled={loading}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label> Password:</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={onChange}
              required
              disabled={loading}
              minLength="6"
              placeholder="Create a password (min. 6 characters)"
            />
          </div>
          <div className="form-group">
            <label> Confirm Password:</label>
            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={onChange}
              required
              disabled={loading}
              placeholder="Confirm your password"
            />
          </div>
          <div className="form-group">
            <label> Role:</label>
            <select name="role" value={role} onChange={onChange} disabled={loading}>
              <option value="user">👥 User - Can view books</option>
              <option value="admin">👑 Admin - Can add and view books</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span style={{ marginRight: '8px' }}></span>
                Creating Account...
              </>
            ) : (
              <>
                <span style={{ marginRight: '8px' }}></span>
                Create Account
              </>
            )}
          </button>
        </form>
        <p>
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;