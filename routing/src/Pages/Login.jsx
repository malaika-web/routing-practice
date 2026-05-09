// src/Pages/Login.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';  // <-- Link added
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // If already logged in, redirect to home
  useEffect(() => {
    if (localStorage.getItem('isLoggedIn') === 'true') {
      navigate('/home', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email);
    if (user && user.password === password) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('loggedUser', email);
      navigate('/home', { replace: true });
    } else {
      alert('Invalid email or password.');
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input 
          type="email" 
          placeholder="Email" 
          value={email} onChange={e => setEmail(e.target.value)}
          required />

        <input 
          type="password" 
          placeholder="Password" 
          value={password} onChange={e => setPassword(e.target.value)}
          required />

        <button type="submit">Login</button>
      </form>

      {/* ✔ Added register link below */}
      <p className="register-text">
        Don't have an account? <Link to="/register">Register Now</Link>
      </p>
    </div>
  );
}

export default Login;
