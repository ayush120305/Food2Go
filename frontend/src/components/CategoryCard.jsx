import React from 'react';

const CategoryCard = ({ category, isSelected, onClick }) => {
  return (
    <div
      className="category-card"
      onClick={onClick}
      style={{
        opacity: isSelected !== undefined && !isSelected ? 0.65 : 1
      }}
    >
      <div
        className="category-img-wrapper"
        style={{
          borderColor: isSelected ? 'var(--primary)' : 'transparent'
        }}
      >
        <img src={category.image} alt={category.name} loading="lazy" />
      </div>
      <span>{category.name}</span>
    </div>
  );
};

export default CategoryCard;