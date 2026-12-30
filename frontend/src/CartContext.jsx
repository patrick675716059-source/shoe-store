import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, size, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(
        item => item.product_id === product.id && item.size === size
      );

      if (existingItem) {
        return prevCart.map(item =>
          item.product_id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prevCart,
        {
          product_id: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          image_url: product.image_url,
          size,
          quantity
        }
      ];
    });
  };

  const removeFromCart = (product_id, size) => {
    setCart(prevCart =>
      prevCart.filter(item => !(item.product_id === product_id && item.size === size))
    );
  };

  const updateQuantity = (product_id, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(product_id, size);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.product_id === product_id && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
