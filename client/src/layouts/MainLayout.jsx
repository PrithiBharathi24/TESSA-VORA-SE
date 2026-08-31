import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const MainLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container-fluid flex-grow-1 px-4 mb-4">
        <div className="row g-4 h-100">
          <div className="col-12 col-md-3 col-lg-2">
            <Sidebar />
          </div>
          <div className="col-12 col-md-9 col-lg-10">
            <main className="h-100">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
      <footer className="py-3 text-center text-muted small glass-card mt-auto" style={{ borderRadius: '20px 20px 0 0' }}>
        TESSA VORA © 2026 — AI-Enabled Interactive Learning Companion for Preschool Children
      </footer>
    </div>
  );
};

export default MainLayout;
