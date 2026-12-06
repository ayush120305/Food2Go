import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, RESTAURANTS, OFFERS } from '../utils/constants';
import CategoryCard from '../components/CategoryCard';
import RestaurantCard from '../components/RestaurantCard';
import SearchBar from '../components/SearchBar';
import OfferCard from '../components/OfferCard';

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterRating4Plus, setFilterRating4Plus] = useState(false);

  const filteredRestaurants = RESTAURANTS.filter(restaurant => {
    const matchesSearch =
      restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.cuisine.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory
      ? restaurant.cuisine.some(c => c.toLowerCase() === selectedCategory.toLowerCase())
      : true;

    const matchesVeg = filterVegOnly ? restaurant.isPureVeg : true;
    const matchesRating = filterRating4Plus ? restaurant.rating >= 4.5 : true;

    return matchesSearch && matchesCategory && matchesVeg && matchesRating;
  });

  return (
    <div className="container" style={{ paddingBottom: '60px' }}>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>Craving Something Delicious?</h1>
          <p>Order gourmet meals, hot biryanis, crispy pizzas & desserts delivered to your doorstep in minutes.</p>
          <div style={{ marginTop: '20px' }}>
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search for restaurants, cuisines or dishes..."
            />
          </div>
        </div>
      </section>

      {/* Categories Rail */}
      <section className="category-strip">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 className="section-title" style={{ margin: 0 }}>What's on your mind?</h2>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem' }}
            >
              Clear Filter ✕
            </button>
          )}
        </div>
        <div className="category-rail">
          {CATEGORIES.map(cat => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isSelected={selectedCategory === cat.name}
              onClick={() => setSelectedCategory(prev => prev === cat.name ? null : cat.name)}
            />
          ))}
        </div>
      </section>

      {/* Featured Offers */}
      <section style={{ margin: '30px 0 40px' }}>
        <h2 className="section-title">Top Offers For You</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {OFFERS.slice(0, 2).map(offer => (
            <OfferCard key={offer.id} offer={offer} onApply={(code) => alert(`Offer ${code} copied!`)} />
          ))}
        </div>
      </section>

      {/* Restaurants Section */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            {selectedCategory ? `${selectedCategory} Spots` : 'Top Rated Restaurants'}
          </h2>
          {/* Filters */}
          <div className="filter-bar">
            <button
              className={`filter-btn ${filterRating4Plus ? 'active' : ''}`}
              onClick={() => setFilterRating4Plus(!filterRating4Plus)}
            >
              ⭐ Ratings 4.5+
            </button>
            <button
              className={`filter-btn ${filterVegOnly ? 'active' : ''}`}
              onClick={() => setFilterVegOnly(!filterVegOnly)}
            >
              🟢 Pure Veg
            </button>
            <button
              className="filter-btn"
              onClick={() => navigate('/restaurants')}
            >
              View All ({RESTAURANTS.length}) →
            </button>
          </div>
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="restaurant-grid">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: 'var(--radius-lg)' }}>
            <span style={{ fontSize: '3rem' }}>🔍</span>
            <h3 style={{ marginTop: '12px' }}>No restaurants found</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Try clearing filters or search for something else.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;