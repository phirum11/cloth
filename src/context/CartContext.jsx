import React, { createContext, useContext, useState } from 'react';
import { mockCartItems } from '../data/data'; // We'll start with the mock data as initial state

// Create the Context
const CartContext = createContext();

// Create a custom hook for easy access
export const useCart = () => {
  return useContext(CartContext);
};

// Create the Provider component
export const CartProvider = ({ children }) => {
  // Initialize state with our mock data so the cart isn't empty on load
  const [cartItems, setCartItems] = useState(mockCartItems);

  // Add an item to the cart
  const addToCart = (product, selectedColor, selectedSize) => {
    setCartItems(prevItems => {
      // Check if the exact same item (same product, color, and size) is already in the cart
      const existingItemIndex = prevItems.findIndex(
        item => item.id === product.id && item.color === selectedColor && item.size === selectedSize
      );

      if (existingItemIndex > -1) {
        // If it exists, create a new array AND a new object for the updated item to avoid mutation
        const newItems = [...prevItems];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + 1
        };
        return newItems;
      } else {
        // If it's new, add it to the array
        return [...prevItems, { 
            ...product, 
            color: selectedColor, 
            size: selectedSize, 
            quantity: 1 
        }];
      }
    });
  };

  // Remove an item from the cart completely
  const removeFromCart = (productId, color, size) => {
    setCartItems(prevItems => prevItems.filter(
      item => !(item.id === productId && item.color === color && item.size === size)
    ));
  };

  // Update the quantity of a specific item
  const updateQuantity = (productId, color, size, newQuantity) => {
    if (newQuantity < 1) return; // Don't allow negative quantities

    setCartItems(prevItems => prevItems.map(item => {
      if (item.id === productId && item.color === color && item.size === size) {
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  // Clear the entire cart (used after successful checkout)
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate total number of items
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Calculate total price
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
        cartItems, 
        addToCart, 
        removeFromCart, 
        updateQuantity,
        clearCart,
        totalItems,
        subtotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;