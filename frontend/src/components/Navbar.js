import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span style={{ fontSize: '1.5rem' }}>📚</span>
          Digital Library
        </Link>
        
        {}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${isMenuOpen ? 'nav-links-mobile' : ''}`}>
          {user ? (
            <>
              <Link 
                to="/books" 
                className={`nav-link ${location.pathname === '/books' ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span></span>
                Books
              </Link>
              {user.role === 'admin' && (
                <Link 
                  to="/add-book" 
                  className={`nav-link ${location.pathname === '/add-book' ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>➕</span>
                  Add Book
                </Link>
              )}
              <span className="nav-user">
                <span>👤</span>
                {user.username} <span className="user-role">({user.role})</span>
              </span>
              <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="nav-logout">
                <span></span>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span></span>
                Login
              </Link>
              <Link 
                to="/register" 
                className={`nav-link ${location.pathname === '/register' ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span></span>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;