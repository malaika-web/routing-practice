// src/Pages/Contact.jsx
import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [message, setMessage] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message!');
    setMessage('');
  };

  return (
    <div className="contact">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Your message..."
          required
        />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
