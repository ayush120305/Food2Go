import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useUser } from '../hooks/useUser';

const Profile = () => {
  const { user } = useAuth();
  const { deliveryAddress, setDeliveryAddress } = useUser();
  const [name, setName] = useState(user?.name || 'Ayush Sharma');
  const [email, setEmail] = useState(user?.email || 'ayush@food2go.com');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ background: 'var(--bg-surface)', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '20px' }}>Personal Information</h2>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px' }}>
        <div>
          <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
          />
        </div>

        <div>
          <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
          />
        </div>

        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginTop: '10px' }}>Default Delivery Address</h3>

        <div>
          <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Street Address</label>
          <input
            type="text"
            value={deliveryAddress.street}
            onChange={(e) => setDeliveryAddress({ ...deliveryAddress, street: e.target.value })}
            style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Area / Landmark</label>
            <input
              type="text"
              value={deliveryAddress.area}
              onChange={(e) => setDeliveryAddress({ ...deliveryAddress, area: e.target.value })}
              style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>City</label>
            <input
              type="text"
              value={deliveryAddress.city}
              onChange={(e) => setDeliveryAddress({ ...deliveryAddress, city: e.target.value })}
              style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: 'fit-content', padding: '10px 24px' }}>
          Save Changes
        </button>

        {saved && (
          <span style={{ color: 'var(--success)', fontWeight: '700', fontSize: '0.9rem' }}>
            ✓ Profile preferences saved successfully!
          </span>
        )}
      </form>
    </div>
  );
};

export default Profile;