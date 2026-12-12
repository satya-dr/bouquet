import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';
import API_BASE_URL from '../services/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const loadCart = async () => {
      if (!user) {
        setCartItems([]);
        return;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/cart/${user.id}`);
        const data = await res.json();
        if (data.success) {
          setCartItems(data.items);
        }
      } catch {
        setCartItems([]);
      }
    };

    loadCart();
  }, [user]);

  const addToCart = async (product) => {
    if (!user) {
      alert('Please log in or sign up first to add items to your cart.');
      window.location.href = '/login';
      return;
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => String(item.id) === String(product.id));
      if (existing) {
        return prev.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    try {
      await fetch(`${API_BASE_URL}/cart/${user.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product }),
      });
    } catch {
      // Ignore sync error
    }
  };

  const updateQuantity = async (id, newQty) => {
    if (!user) return;
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) => (String(item.id) === String(id) ? { ...item, quantity: newQty } : item))
    );

    try {
      await fetch(`${API_BASE_URL}/cart/${user.id}/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQty }),
      });
    } catch {
      // Ignore sync error
    }
  };

  const removeFromCart = async (id) => {
    if (!user) return;
    setCartItems((prev) => prev.filter((item) => String(item.id) !== String(id)));

    try {
      await fetch(`${API_BASE_URL}/cart/${user.id}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
    } catch {
      // Ignore sync error
    }
  };

  const clearCart = async () => {
    setCartItems([]);
    if (!user) return;

    try {
      await fetch(`${API_BASE_URL}/cart/${user.id}`, {
        method: 'DELETE',
      });
    } catch {
      // Ignore sync error
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);