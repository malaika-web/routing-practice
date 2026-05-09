// src/Pages/Register.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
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
    // Get existing users (array stored as JSON), or empty
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    // Check if email already exists
    if (users.find(u => u.email === email)) {
      alert('User already exists. Please login.');
      return;
    }
    // Add new user
    users.push({ email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please log in.');
    navigate('/login', { replace: true });
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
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
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
