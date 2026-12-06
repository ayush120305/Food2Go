import React from 'react';
import { useNavigate } from 'react-router-dom';
import Rating from './Rating';
import { useUser } from '../hooks/useUser';

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist } = useUser();
  const wishlisted = isWishlisted(restaurant.id);

  return (
    <div className="restaurant-card" onClick={() => navigate(`/restaurants/${restaurant.id}`)}>
      <div className="restaurant-img-wrap">
        <img src={restaurant.image} alt={restaurant.name} loading="lazy" />
        {restaurant.offers && restaurant.offers[0] && (
          <div className="card-offer-badge">{restaurant.offers[0]}</div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(restaurant);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(255,255,255,0.9)',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
          }}
          title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          {wishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="restaurant-info">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 className="restaurant-title">{restaurant.name}</h3>
        </div>
        <div className="restaurant-meta-row">
          <Rating value={restaurant.rating} count={restaurant.ratingCount} />
          <span>•</span>
          <span>{restaurant.deliveryTime}</span>
        </div>
        <p className="restaurant-cuisines">{restaurant.cuisine?.join(', ')}</p>
        <div className="restaurant-location">
          <span>{restaurant.address}</span>
          <span style={{ float: 'right', fontWeight: '700', color: 'var(--text-main)' }}>
            ₹{restaurant.costForTwo} for two
          </span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;