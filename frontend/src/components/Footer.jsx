import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <img src="/favicon.svg" alt="Food2Go" style={{ width: '32px' }} />
              <h3 style={{ margin: 0 }}>Food<span style={{ color: 'var(--primary)' }}>2Go</span></h3>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6', maxWidth: '320px' }}>
              Zero-budget full-stack food ordering platform delivering authentic meals with live tracking and open-source geospatial routing.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/restaurants">All Restaurants</Link></li>
              <li><Link to="/offers">Deals & Coupons</Link></li>
              <li><Link to="/orders">Order History</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li><Link to="/profile">My Profile</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/login">Sign In</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Mini-Project Tech</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '10px' }}>
              React 18 • Node.js Express • Leaflet OpenStreetMap • WebSockets • Zero-Budget Design
            </p>
            <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem' }}>
              © 2026 Food2Go Platform
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          Designed and built for B.Tech Computer Science Engineering Mini-Project.
        </div>
      </div>
    </footer>
  );
};

export default Footer;