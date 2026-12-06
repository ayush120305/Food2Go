import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import RestaurantCard from '../components/RestaurantCard';

const Wishlist = () => {
  const { wishlist } = useUser();

  if (wishlist.length === 0) {
    return (
      <div style={{ background: 'var(--bg-surface)', padding: '50px 20px', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
        <span style={{ fontSize: '3rem' }}>🤍</span>
        <h3 style={{ marginTop: '16px', fontSize: '1.4rem' }}>Your wishlist is empty</h3>
        <p style={{ color: 'var(--text-muted)', margin: '8px 0 20px' }}>
          Explore restaurants and click the heart icon to save your favorite spots.
        </p>
        <Link to="/restaurants" className="btn btn-primary">
          Explore Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '20px' }}>
        Favorite Restaurants ({wishlist.length})
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {wishlist.map(restaurant => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;