import React from 'react';
import { OFFERS } from '../utils/constants';
import OfferCard from '../components/OfferCard';

const Offers = () => {
  return (
    <div className="container" style={{ padding: '40px 20px 80px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 className="section-title">Offers & Coupons For You</h1>
        <p style={{ color: 'var(--text-muted)' }}>Apply these promo codes during checkout to enjoy massive savings!</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        {OFFERS.map(offer => (
          <OfferCard
            key={offer.id}
            offer={offer}
            onApply={(code) => {
              navigator.clipboard.writeText(code);
              alert(`Code "${code}" copied to clipboard! Use it at checkout.`);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Offers;