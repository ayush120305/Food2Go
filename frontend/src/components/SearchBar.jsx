import React from 'react';

const SearchBar = ({ value, onChange, placeholder = 'Search for restaurants or dishes...' }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      background: 'var(--bg-surface)',
      border: '1.5px solid var(--border-color)',
      borderRadius: 'var(--radius-full)',
      padding: '8px 18px',
      boxShadow: 'var(--shadow-sm)',
      width: '100%',
      maxWidth: '540px'
    }}>
      <span style={{ fontSize: '1.1rem', marginRight: '10px', color: 'var(--text-muted)' }}>🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          border: 'none',
          outline: 'none',
          width: '100%',
          fontSize: '0.95rem',
          background: 'transparent',
          color: 'var(--text-main)'
        }}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 'bold' }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;