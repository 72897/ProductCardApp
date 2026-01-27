
import React, { createContext, useContext } from 'react';
import { useStoredState } from './useStoredState';
import { cartTotals } from './cart.mjs';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useStoredState('cart', []);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(p => p.productName === item.productName);
      if (existing) {
        return prev.map(p =>
          p.productName === item.productName
            ? { ...p, quantity: p.quantity + item.quantity }
            : p
        );
      }
      return [...prev, { ...item, quantity: item.quantity }];
    });
  };

  const removeFromCart = (productName) => {
    setCart(prev => prev.filter(p => p.productName !== productName));
  };

  const updateQuantity = (productName, change) => {
    setCart(prev =>
      prev
        .map(p =>
          p.productName === productName
            ? { ...p, quantity: Math.max(0, p.quantity + change) }
            : p
        )
        .filter(p => p.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const totals = cartTotals(cart);
  const totalItems = totals.items;

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, totals, totalItems, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
