import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('food2go_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [deliveryAddress, setDeliveryAddress] = useState({
    street: 'Flat 402, Green Glen Residency',
    city: 'Bangalore',
    area: 'Bellandur',
    pincode: '560103'
  });

  useEffect(() => {
    localStorage.setItem('food2go_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (restaurant) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === restaurant.id);
      if (exists) {
        return prev.filter(item => item.id !== restaurant.id);
      }
      return [...prev, restaurant];
    });
  };

  const isWishlisted = (restaurantId) => {
    return wishlist.some(item => item.id === restaurantId);
  };

  return (
    <UserContext.Provider value={{ wishlist, toggleWishlist, isWishlisted, deliveryAddress, setDeliveryAddress }}>
      {children}
    </UserContext.Provider>
  );
};