import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('food2go_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeRestaurant, setActiveRestaurant] = useState(() => {
    const saved = localStorage.getItem('food2go_active_restaurant');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('food2go_cart', JSON.stringify(cartItems));
    if (cartItems.length === 0) {
      setActiveRestaurant(null);
      localStorage.removeItem('food2go_active_restaurant');
    }
  }, [cartItems]);

  const addToCart = (foodItem, restaurant) => {
    // If cart has items from another restaurant, reset cart or handle single-restaurant order
    if (activeRestaurant && activeRestaurant.id !== restaurant.id) {
      if (window.confirm('Adding items from another restaurant will clear your current cart. Proceed?')) {
        setActiveRestaurant(restaurant);
        localStorage.setItem('food2go_active_restaurant', JSON.stringify(restaurant));
        setCartItems([{ ...foodItem, quantity: 1 }]);
      }
      return;
    }

    if (!activeRestaurant) {
      setActiveRestaurant(restaurant);
      localStorage.setItem('food2go_active_restaurant', JSON.stringify(restaurant));
    }

    setCartItems(prev => {
      const existing = prev.find(item => item.id === foodItem.id);
      if (existing) {
        return prev.map(item =>
          item.id === foodItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...foodItem, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId, delta) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const clearCart = () => {
    setCartItems([]);
    setActiveRestaurant(null);
    localStorage.removeItem('food2go_cart');
    localStorage.removeItem('food2go_active_restaurant');
  };

  // Calculations
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  // Zero-budget dynamic distance pricing simulation
  const distanceKm = activeRestaurant?.distance || 3.0;
  const deliveryFee = subtotal > 499 ? 0 : Math.max(25, Math.round(distanceKm * 12));
  const platformFee = subtotal > 0 ? 5 : 0;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal > 0 ? subtotal + deliveryFee + platformFee + taxes : 0;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        activeRestaurant,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        itemCount,
        subtotal,
        deliveryFee,
        platformFee,
        taxes,
        grandTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};