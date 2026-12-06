import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orderService';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService.getOrders().then(res => {
      setOrders(res);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading your orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div style={{ background: 'var(--bg-surface)', padding: '50px 20px', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
        <span style={{ fontSize: '3rem' }}>📦</span>
        <h3 style={{ marginTop: '16px', fontSize: '1.4rem' }}>No orders yet</h3>
        <p style={{ color: 'var(--text-muted)', margin: '8px 0 20px' }}>You haven't placed any delicious orders yet.</p>
        <Link to="/restaurants" className="btn btn-primary">
          Order Food Now
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>Past Orders ({orders.length})</h2>

      {orders.map(order => (
        <div key={order.id} style={{
          background: 'var(--bg-surface)',
          padding: '24px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{order.restaurant?.name || 'The Biryani House'}</h4>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                Order #{order.id} • {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>
            <span className="badge" style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.8rem' }}>
              {order.status?.toUpperCase() || 'DELIVERED'}
            </span>
          </div>

          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {(order.items || []).map(i => `${i.quantity}x ${i.name}`).join(', ')}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
            <span style={{ fontWeight: '800' }}>Total: ₹{order.totalAmount}</span>
            <Link to={`/track/${order.id}`} state={{ order }} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
              Track / View Details →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;