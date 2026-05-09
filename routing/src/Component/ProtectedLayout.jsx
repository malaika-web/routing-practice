import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';

function ProtectedLayout() {
  return (
    <>
      <Nav />
      <div className="page-content">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

export default ProtectedLayout;
