import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './Component/PrivateRoute';
import ProtectedLayout from './Component/ProtectedLayout';

import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Notfound from './Pages/Notfound';

function App() {
  return (
    <Routes>

      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route element={<PrivateRoute />}>
        <Route element={<ProtectedLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Route>

      {/* Default route */}
      <Route path="/" element={<Navigate to="/home" />} />

      {/* 404 */}
      <Route path="*" element={<Notfound />} />

    </Routes>
  );
}

export default App;
