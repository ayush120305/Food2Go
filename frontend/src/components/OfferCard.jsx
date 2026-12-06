import React from 'react';

const OfferCard = ({ offer, onApply }) => {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
      border: '1.5px dashed var(--primary)',
      borderRadius: 'var(--radius-md)',
      padding: '20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '16px'
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary)' }}>
            {offer.discount}
          </span>
          <span style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '2px 8px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.75rem',
            fontWeight: '700'
          }}>
            {offer.code}
          </span>
        </div>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{offer.description}</p>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Valid till: {offer.validTill}</span>
      </div>
      {onApply && (
        <button
          onClick={() => onApply(offer.code)}
          className="btn btn-outline"
          style={{ padding: '6px 14px', fontSize: '0.85rem' }}
        >
          APPLY
        </button>
      )}
    </div>
  );
};

export default OfferCard;