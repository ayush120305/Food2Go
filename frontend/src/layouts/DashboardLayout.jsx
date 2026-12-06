import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const DashboardLayout = () => {
  const linkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 18px',
    borderRadius: 'var(--radius-md)',
    fontWeight: '600',
    fontSize: '0.95rem',
    color: isActive ? 'var(--primary)' : 'var(--text-main)',
    background: isActive ? 'var(--primary-light)' : 'transparent',
    transition: 'all 0.2s ease',
    marginBottom: '6px'
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1, padding: '36px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px' }}>
          <aside style={{
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px',
            border: '1px solid var(--border-color)',
            height: 'fit-content'
          }}>
            <h4 style={{ fontSize: '1rem', color: 'var(--text-light)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              My Account
            </h4>
            <NavLink to="/profile" style={linkStyle}>
              <span>👤</span>
              <span>Profile Settings</span>
            </NavLink>
            <NavLink to="/orders" style={linkStyle}>
              <span>📦</span>
              <span>Past Orders</span>
            </NavLink>
            <NavLink to="/wishlist" style={linkStyle}>
              <span>❤️</span>
              <span>Favorites</span>
            </NavLink>
          </aside>

          <section>
            <Outlet />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardLayout;