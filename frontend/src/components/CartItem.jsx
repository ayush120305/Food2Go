import React from 'react';
import { useCart } from '../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item-row">
      <div className="cart-item-left">
        <span style={{ fontSize: '0.9rem' }}>{item.isVeg ? '🟢' : '🔴'}</span>
        <div>
          <h5 className="cart-item-title">{item.name}</h5>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>₹{item.price} each</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="stepper-btn-group">
          <button className="stepper-btn" onClick={() => updateQuantity(item.id, -1)}>−</button>
          <span className="stepper-count">{item.quantity}</span>
          <button className="stepper-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
        </div>
        <div className="cart-item-price">
          ₹{item.price * item.quantity}
        </div>
        <button
          onClick={() => removeFromCart(item.id)}
          style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}
          title="Remove item"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default CartItem;