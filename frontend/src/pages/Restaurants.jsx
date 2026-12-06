import React, { useState } from 'react';
import { RESTAURANTS } from '../utils/constants';
import RestaurantCard from '../components/RestaurantCard';
import SearchBar from '../components/SearchBar';

const Restaurants = () => {
  const [search, setSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  const allCuisines = ['All', ...new Set(RESTAURANTS.flatMap(r => r.cuisine))];

  let filtered = RESTAURANTS.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine.some(c => c.toLowerCase().includes(search.toLowerCase()));
    const matchesCuisine = selectedCuisine === 'All' || r.cuisine.includes(selectedCuisine);
    return matchesSearch && matchesCuisine;
  });

  if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'costAsc') {
    filtered.sort((a, b) => a.costForTwo - b.costForTwo);
  } else if (sortBy === 'costDesc') {
    filtered.sort((a, b) => b.costForTwo - a.costForTwo);
  }

  return (
    <div className="container" style={{ padding: '30px 20px 60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '28px' }}>
        <div>
          <h1 className="section-title" style={{ margin: 0 }}>All Restaurants</h1>
          <p style={{ color: 'var(--text-muted)' }}>Explore top dining and delivery kitchens near you</p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Filter and Sort Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {allCuisines.map(c => (
            <button
              key={c}
              className={`filter-btn ${selectedCuisine === c ? 'active' : ''}`}
              onClick={() => setSelectedCuisine(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
              background: 'white',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          >
            <option value="rating">Top Rated</option>
            <option value="costAsc">Cost: Low to High</option>
            <option value="costDesc">Cost: High to Low</option>
          </select>
        </div>
      </div>

      <div className="restaurant-grid">
        {filtered.map(restaurant => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Restaurants;