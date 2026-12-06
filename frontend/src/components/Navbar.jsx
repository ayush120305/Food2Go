import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useUser } from '../hooks/useUser';

const Navbar = () => {
  const location = useLocation();
  const { itemCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { deliveryAddress } = useUser();

  return (
    <header className="site-navbar">
      <div className="container navbar-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <Link to="/" className="nav-brand">
            <img src="/favicon.svg" alt="Food2Go Logo" className="brand-logo-img" />
            <span>Food<span className="brand-highlight">2Go</span></span>
          </Link>

          <div className="nav-location" title="Delivery Location">
            <span>📍</span>
            <div>
              <span className="location-title">{deliveryAddress.area || 'Deliver to'}</span>
              <span className="location-address"> - {deliveryAddress.city}</span>
            </div>
          </div>
        </div>

        <nav className="nav-links">
          <Link to="/restaurants" className={`nav-item ${location.pathname === '/restaurants' ? 'active' : ''}`}>
            <span>🍽️</span>
            <span>Restaurants</span>
          </Link>

          <Link to="/offers" className={`nav-item ${location.pathname === '/offers' ? 'active' : ''}`}>
            <span>🏷️</span>
            <span>Offers</span>
          </Link>

          <Link to="/cart" className={`nav-item ${location.pathname === '/cart' ? 'active' : ''}`}>
            <span>🛒</span>
            <span>Cart</span>
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>

          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <Link to="/profile" className="nav-item">
                <span>👤</span>
                <span>{user?.name?.split(' ')[0] || 'Account'}</span>
              </Link>
              <button
                onClick={logout}
                style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.9rem' }}>
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;