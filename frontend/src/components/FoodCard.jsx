import React from 'react';
import { useCart } from '../hooks/useCart';

const FoodCard = ({ food, restaurant }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const inCart = cartItems.find(item => item.id === food.id);

  return (
    <div className="food-item-card">
      <div className="food-item-details">
        <div>
          <span className={`badge ${food.isVeg ? 'badge-veg' : 'badge-non-veg'}`}>
            {food.isVeg ? '🟢 VEG' : '🔴 NON-VEG'}
          </span>
        </div>
        <h4 className="food-name">{food.name}</h4>
        <div className="food-price">₹{food.price}</div>
        <p className="food-desc">{food.description}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        <div className="food-img-container">
          <img src={food.image} alt={food.name} loading="lazy" />
        </div>
        <div className="food-add-btn-wrapper">
          {inCart ? (
            <div className="stepper-btn-group">
              <button className="stepper-btn" onClick={() => updateQuantity(food.id, -1)}>−</button>
              <span className="stepper-count">{inCart.quantity}</span>
              <button className="stepper-btn" onClick={() => updateQuantity(food.id, 1)}>+</button>
            </div>
          ) : (
            <button className="btn-add-food" onClick={() => addToCart(food, restaurant)}>
              ADD +
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;