import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../utils/constants';
import { useCart } from '../hooks/useCart';

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const allFoods = RESTAURANTS.flatMap(r => (r.menu || []).map(m => ({ ...m, restaurant: r })));
  const item = allFoods.find(f => f.id === Number(id)) || allFoods[0];

  return (
    <div className="container" style={{ padding: '40px 20px 80px', maxWidth: '800px' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px', fontWeight: '600', color: 'var(--primary)' }}>
        ← Back
      </button>
      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border-color)'
      }}>
        <img src={item.image} alt={item.name} style={{ width: '100%', height: '360px', objectFit: 'cover' }} />
        <div style={{ padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <div>
              <span className={`badge ${item.isVeg ? 'badge-veg' : 'badge-non-veg'}`} style={{ marginBottom: '8px' }}>
                {item.isVeg ? 'VEG' : 'NON-VEG'}
              </span>
              <h1 style={{ fontSize: '1.8rem', fontWeight: '800' }}>{item.name}</h1>
              <p style={{ color: 'var(--text-muted)' }}>from {item.restaurant?.name}</p>
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary)' }}>
              ₹{item.price}
            </div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6', margin: '20px 0' }}>
            {item.description}
          </p>

          <button
            onClick={() => addToCart(item, item.restaurant)}
            className="btn btn-primary"
            style={{ width: '100%', padding: '14px', fontSize: '1.1rem' }}
          >
            ADD TO ORDER • ₹{item.price}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;