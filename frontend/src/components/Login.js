import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { email, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    
    if (!email || !password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('/auth/login', {
        email,
        password
      });

      if (response.data.success) {
        onLogin(response.data.token, response.data.user);
      } else {
        setError(response.data.message || 'Login failed');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>🔑 Login to Library</h2>
        {error && <div className="error-message">⚠️ {error}</div>}
        <form onSubmit={onSubmit}>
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
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span style={{ marginRight: '8px' }}>⏳</span>
                Signing In...
              </>
            ) : (
              <>
                <span style={{ marginRight: '8px' }}></span>
                Sign In
              </>
            )}
          </button>
        </form>
        <p>
          Don't have an account? <Link to="/register">Join us here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;