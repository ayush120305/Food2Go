import React from 'react';

const Rating = ({ value = 4.5, count }) => {
  const getRatingClass = (val) => {
    if (val >= 4.0) return 'rating-high';
    if (val >= 3.0) return 'rating-med';
    return 'rating-low';
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
      <span className={`rating-pill ${getRatingClass(value)}`}>
        ★ {Number(value).toFixed(1)}
      </span>
      {count !== undefined && (
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
};

export default Rating;