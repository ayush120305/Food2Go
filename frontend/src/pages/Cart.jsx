import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { OFFERS } from '../utils/constants';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, activeRestaurant, subtotal, deliveryFee, platformFee, taxes, grandTotal, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState('');

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'WELCOME50') {
      const disc = Math.min(100, Math.round(subtotal * 0.5));
      setDiscount(disc);
      setAppliedCoupon(code);
    } else if (code === 'FREEDEL') {
      setDiscount(deliveryFee);
      setAppliedCoupon(code);
    } else if (code === 'FOOD2GO') {
      setDiscount(120);
      setAppliedCoupon(code);
    } else {
      alert('Invalid coupon code. Try WELCOME50 or FREEDEL');
    }
  };

  const finalTotal = Math.max(0, grandTotal - discount);

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <span style={{ fontSize: '4rem' }}>🛒</span>
        <h2 style={{ marginTop: '16px', fontSize: '1.8rem', fontWeight: '800' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', margin: '12px 0 24px' }}>
          Good food is always just a few clicks away! Explore top menus near you.
        </p>
        <Link to="/restaurants" className="btn btn-primary">
          SEE RESTAURANTS NEAR YOU
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '30px 20px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 className="section-title" style={{ margin: 0 }}>Review Your Order</h1>
          <p style={{ color: 'var(--text-muted)' }}>Ordering from {activeRestaurant?.name}</p>
        </div>
        <button
          onClick={clearCart}
          style={{ color: 'var(--danger)', fontWeight: '600', fontSize: '0.9rem' }}
        >
          Clear Cart ✕
        </button>
      </div>

      <div className="cart-page-layout">
        {/* Left: Cart Items List */}
        <div className="cart-items-card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Added Items</h3>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}

          {/* Apply Promo */}
          <div style={{ marginTop: '30px', padding: '16px', background: 'var(--bg-page)', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '10px' }}>Have a Promo Code?</h4>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="Enter coupon (e.g. WELCOME50)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                style={{
                  flex: 1,
                  padding: '8px 14px',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  outline: 'none',
                  textTransform: 'uppercase'
                }}
              />
              <button onClick={handleApplyCoupon} className="btn btn-outline" style={{ padding: '8px 16px' }}>
                APPLY
              </button>
            </div>
            {appliedCoupon && (
              <div style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: '700', marginTop: '8px' }}>
                ✓ Coupon '{appliedCoupon}' applied! You saved ₹{discount}.
              </div>
            )}
          </div>
        </div>

        {/* Right: Bill Summary */}
        <div className="bill-details-card" style={{ height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Bill Details</h3>
          <div className="bill-row">
            <span>Item Total</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="bill-row">
            <span>Delivery Fee ({activeRestaurant?.distance || 3} km)</span>
            <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
          </div>
          <div className="bill-row">
            <span>Platform Fee</span>
            <span>₹{platformFee}</span>
          </div>
          <div className="bill-row">
            <span>Govt Taxes & Restaurant Charges (5%)</span>
            <span>₹{taxes}</span>
          </div>
          {discount > 0 && (
            <div className="bill-row" style={{ color: 'var(--success)', fontWeight: '700' }}>
              <span>Coupon Discount</span>
              <span>-₹{discount}</span>
            </div>
          )}
          <div className="bill-row bill-total">
            <span>TO PAY</span>
            <span>₹{finalTotal}</span>
          </div>

          <button
            onClick={() => navigate('/checkout', { state: { discount } })}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '24px', padding: '14px', fontSize: '1rem' }}
          >
            PROCEED TO CHECKOUT →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;