
import React, { createContext, useContext } from 'react';
import { useStoredState } from './useStoredState';
import { addItem, addOrder, cartTotals, changeQuantity, orderAgain, removeOrder } from './cart.mjs';
import { PRODUCTS } from './products.mjs';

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

  const addToCart = (item) => setCart(prev => addItem(prev, item));

  const removeFromCart = (productName) => {
    setCart(prev => prev.filter(p => p.productName !== productName));
  };

  const updateQuantity = (productName, change) => setCart(prev => changeQuantity(prev, productName, change));

  const [orders, setOrders] = useStoredState('orders', []);
  const placeOrder = () => {
    setOrders(prev => addOrder(prev, cart));
    setCart([]);
  };

  const totals = cartTotals(cart);
  const totalItems = totals.items;

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, totals, totalItems, orders, placeOrder, deleteOrder: (id) => setOrders(prev => removeOrder(prev, id)), repeatOrder: (order) => setCart(prev => orderAgain(prev, order, PRODUCTS)) }}>
      {children}
    </CartContext.Provider>
  );
};
