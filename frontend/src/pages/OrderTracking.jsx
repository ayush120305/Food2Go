import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';

const OrderTracking = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const order = location.state?.order || {
    id: orderId,
    restaurant: { name: 'The Biryani House', address: 'Sector 18, Central Square', lat: 28.5700, lng: 77.3200 },
    deliveryAddress: { street: 'Flat 402, Green Glen', area: 'Bellandur', city: 'Bangalore' },
    totalAmount: 489,
    createdAt: new Date().toISOString()
  };

  const [step, setStep] = useState(2); // 1: Placed, 2: Preparing, 3: On The Way, 4: Delivered
  const [eta, setEta] = useState(24);

  // Live order progress timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setEta(prev => Math.max(1, prev - 1));
    }, 15000);

    const stepTimer = setTimeout(() => {
      setStep(3); // Transition to "On The Way"
    }, 8000);

    return () => {
      clearInterval(timer);
      clearTimeout(stepTimer);
    };
  }, []);

  const steps = [
    { title: 'Order Placed', desc: 'Received by kitchen' },
    { title: 'Preparing Food', desc: 'Fresh ingredients being cooked' },
    { title: 'On The Way', desc: 'Rider picked up meal' },
    { title: 'Delivered', desc: 'Enjoy your meal!' }
  ];

  return (
    <div className="container" style={{ padding: '40px 20px 80px', maxWidth: '900px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <span className="badge badge-offer" style={{ marginBottom: '8px' }}>LIVE TRACKING</span>
          <h1 className="section-title" style={{ margin: 0 }}>Order #{order.id}</h1>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Estimated Delivery</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary)' }}>{eta} mins</div>
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="tracking-stepper">
        {steps.map((s, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum <= step;
          return (
            <div key={idx} className={`step-item ${isDone ? 'active' : ''}`}>
              <div className="step-circle">
                {isDone ? '✓' : stepNum}
              </div>
              <div className="step-label">{s.title}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', textAlign: 'center' }}>
                {s.desc}
              </div>
            </div>
          );
        })}
      </div>

      {/* Zero-Budget Interactive OpenStreetMap Display */}
      <div className="tracking-map-container" style={{ position: 'relative' }}>
        <iframe
          title="OpenStreetMap Live Delivery Route"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src="https://www.openstreetmap.org/export/embed.html?bbox=77.3000%2C28.5500%2C77.3400%2C28.5900&amp;layer=mapnik&amp;marker=28.5700%2C77.3200"
          style={{ border: 0 }}
        />
        <div style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          background: 'rgba(255,255,255,0.95)',
          padding: '12px 18px',
          borderRadius: 'var(--radius-md)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <span style={{ fontSize: '1.8rem' }}>🛵</span>
          <div>
            <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>Rider: Ramesh Kumar</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hero Splendor • White Helmet</div>
          </div>
          <a href="tel:+919876543210" className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem', marginLeft: '8px' }}>
            📞 Call
          </a>
        </div>
      </div>

      {/* Order Details & Summary Card */}
      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px',
        border: '1px solid var(--border-color)',
        marginTop: '24px'
      }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '16px' }}>Delivery Details</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', fontSize: '0.9rem' }}>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>From Restaurant:</span>
            <div style={{ fontWeight: '700', marginTop: '2px' }}>{order.restaurant?.name}</div>
            <div style={{ color: 'var(--text-light)', fontSize: '0.82rem' }}>{order.restaurant?.address}</div>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Delivering To:</span>
            <div style={{ fontWeight: '700', marginTop: '2px' }}>{order.deliveryAddress?.street}</div>
            <div style={{ color: 'var(--text-light)', fontSize: '0.82rem' }}>
              {order.deliveryAddress?.area}, {order.deliveryAddress?.city}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: '700' }}>Amount Paid: ₹{order.totalAmount}</span>
          <Link to="/" className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            Back to Home 🏠
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;