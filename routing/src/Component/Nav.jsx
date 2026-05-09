// src/Component/Nav.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Nav.css';

function Nav() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('loggedUser');
    navigate('/login', { replace: true });
  };

  return (
    <nav className="navbar">
      <h1 className="navbar-brand">MJShop</h1>
      <div className="nav-links">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <button onClick={handleLogout} className="nav-link logout-button">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Nav;
