import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
      <span style={{ fontSize: '5rem' }}>🍽️</span>
      <h1 style={{ fontSize: '3rem', fontWeight: '800', marginTop: '16px' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>
        Page Not Found
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto 24px' }}>
        We couldn't find the page you were looking for. Perhaps you'd like to check out some mouth-watering food instead?
      </p>
      <Link to="/" className="btn btn-primary" style={{ padding: '12px 28px' }}>
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;