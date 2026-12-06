import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useUser } from '../hooks/useUser';
import { orderService } from '../services/orderService';
import { paymentService } from '../services/paymentService';

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const discount = location.state?.discount || 0;

  const { cartItems, activeRestaurant, grandTotal, clearCart } = useCart();
  const { deliveryAddress, setDeliveryAddress } = useUser();

  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [isPlacing, setIsPlacing] = useState(false);
  const [instructions, setInstructions] = useState('');

  const finalAmount = Math.max(0, grandTotal - discount);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsPlacing(true);

    try {
      // Process payment simulation
      const paymentRes = await paymentService.processPayment({
        amount: finalAmount,
        method: paymentMethod
      });

      // Place order
      const newOrder = await orderService.createOrder({
        items: cartItems,
        restaurant: activeRestaurant,
        deliveryAddress,
        totalAmount: finalAmount,
        paymentMethod,
        transactionId: paymentRes.transactionId,
        instructions
      });

      clearCart();
      navigate(`/track/${newOrder.id}`, { state: { order: newOrder } });
    } catch (err) {
      alert('Failed to place order: ' + err.message);
      setIsPlacing(false);
    }
  };

  return (
    <div className="container" style={{ padding: '30px 20px 80px', maxWidth: '900px' }}>
      <h1 className="section-title">Checkout</h1>

      <form onSubmit={handlePlaceOrder} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '30px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Address Section */}
          <div className="checkout-form-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>📍 Delivery Address</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Street & House No.</label>
                <input
                  type="text"
                  required
                  value={deliveryAddress.street}
                  onChange={(e) => setDeliveryAddress({ ...deliveryAddress, street: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Area / Landmark</label>
                  <input
                    type="text"
                    required
                    value={deliveryAddress.area}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, area: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Pincode</label>
                  <input
                    type="text"
                    required
                    value={deliveryAddress.pincode}
                    onChange={(e) => setDeliveryAddress({ ...deliveryAddress, pincode: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="checkout-form-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>💳 Payment Method</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { id: 'COD', title: 'Cash on Delivery (COD)', desc: 'Pay with cash or UPI upon arrival' },
                { id: 'UPI', title: 'Instant UPI (GooglePay / PhonePe / Paytm)', desc: 'Zero-budget simulated instant approval' },
                { id: 'CARD', title: 'Credit / Debit Card', desc: 'Visa, MasterCard, RuPay' }
              ].map(opt => (
                <label
                  key={opt.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px',
                    borderRadius: 'var(--radius-sm)',
                    border: paymentMethod === opt.id ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: paymentMethod === opt.id ? 'var(--primary-light)' : 'white',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.id}
                    checked={paymentMethod === opt.id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{opt.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{opt.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Delivery Note */}
          <div className="checkout-form-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>📝 Delivery Instructions (Optional)</h3>
            <textarea
              placeholder="e.g. Please do not ring the doorbell, leave at door."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              style={{ width: '100%', height: '70px', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
            />
          </div>
        </div>

        {/* Order Summary on Right */}
        <div className="bill-details-card" style={{ height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Order Summary</h3>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
            {cartItems.length} items from {activeRestaurant?.name}
          </div>
          <div style={{ maxHeight: '180px', overflowY: 'auto', marginBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.88rem' }}>
                <span>{item.quantity}x {item.name}</span>
                <span style={{ fontWeight: '700' }}>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="bill-row bill-total" style={{ borderTop: 'none', margin: 0, padding: 0 }}>
            <span>Total Payable:</span>
            <span style={{ color: 'var(--primary)' }}>₹{finalAmount}</span>
          </div>

          <button
            type="submit"
            disabled={isPlacing}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '24px', padding: '14px', fontSize: '1rem' }}
          >
            {isPlacing ? 'Placing Order...' : `CONFIRM ORDER • ₹${finalAmount}`}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;