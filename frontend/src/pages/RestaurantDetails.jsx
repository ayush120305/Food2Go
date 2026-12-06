import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { RESTAURANTS } from '../utils/constants';
import Rating from '../components/Rating';
import FoodCard from '../components/FoodCard';
import { useCart } from '../hooks/useCart';

const RestaurantDetails = () => {
  const { id } = useParams();
  const { itemCount, grandTotal } = useCart();
  const [vegOnly, setVegOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const restaurant = RESTAURANTS.find(r => r.id === Number(id)) || RESTAURANTS[0];

  const menuCategories = ['All', ...new Set(restaurant.menu?.map(m => m.category) || [])];

  const filteredMenu = (restaurant.menu || []).filter(item => {
    const matchesVeg = vegOnly ? item.isVeg : true;
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    return matchesVeg && matchesCat;
  });

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      {/* Restaurant Header */}
      <div className="restaurant-header-banner">
        <div className="rest-header-top">
          <div>
            <h1 className="rest-header-title">{restaurant.name}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '6px' }}>
              {restaurant.cuisine?.join(', ')}
            </p>
            <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{restaurant.address}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <Rating value={restaurant.rating} count={restaurant.ratingCount} />
            <div style={{ marginTop: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {restaurant.ratingCount}+ ratings
            </div>
          </div>
        </div>

        <div className="rest-header-meta">
          <div>⏳ {restaurant.deliveryTime}</div>
          <div>•</div>
          <div>💰 ₹{restaurant.costForTwo} for two</div>
          <div>•</div>
          <div>📍 {restaurant.distance} km away</div>
        </div>

        {restaurant.offers && restaurant.offers.length > 0 && (
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', overflowX: 'auto' }}>
            {restaurant.offers.map((offer, idx) => (
              <div key={idx} style={{
                background: 'var(--primary-light)',
                border: '1px dashed var(--primary)',
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: '700',
                color: 'var(--primary)',
                whiteSpace: 'nowrap'
              }}>
                🏷️ {offer}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Controls: Veg Toggle & Category Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {menuCategories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          onClick={() => setVegOnly(!vegOnly)}
          className={`filter-btn ${vegOnly ? 'active' : ''}`}
          style={{ borderColor: vegOnly ? 'var(--success)' : 'var(--border-color)', color: vegOnly ? 'white' : 'var(--text-main)', background: vegOnly ? 'var(--success)' : 'white' }}
        >
          🟢 Veg Only
        </button>
      </div>

      {/* Menu List */}
      <div className="food-card-list">
        {filteredMenu.map(food => (
          <FoodCard key={food.id} food={food} restaurant={restaurant} />
        ))}
      </div>

      {/* Floating Bottom Cart Bar */}
      {itemCount > 0 && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '90%',
          maxWidth: '800px',
          background: 'var(--primary)',
          color: 'white',
          padding: '14px 24px',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 8px 24px rgba(252,128,25,0.45)',
          zIndex: 100
        }}>
          <div>
            <div style={{ fontWeight: '800', fontSize: '1rem' }}>{itemCount} {itemCount === 1 ? 'item' : 'items'} added</div>
            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Total: ₹{grandTotal}</div>
          </div>
          <Link to="/cart" style={{
            background: 'white',
            color: 'var(--primary)',
            padding: '8px 20px',
            borderRadius: 'var(--radius-md)',
            fontWeight: '700',
            fontSize: '0.9rem'
          }}>
            VIEW CART 🛒
          </Link>
        </div>
      )}
    </div>
  );
};

export default RestaurantDetails;