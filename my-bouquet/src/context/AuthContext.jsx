import React, { createContext, useContext, useState, useEffect } from 'react';
import API_BASE_URL from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(() => {
    try {
      const saved = localStorage.getItem('bouquet_current_customer');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (customer) {
        localStorage.setItem('bouquet_current_customer', JSON.stringify(customer));
      } else {
        localStorage.removeItem('bouquet_current_customer');
      }
    } catch {
      // Ignore storage errors
    }
  }, [customer]);

  const registerCustomer = async ({ name, phone, email, password, city = '', pincode = '' }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, password, city, pincode }),
      });
      const data = await res.json();
      if (data.success) {
        setCustomer(data.customer);
        return { success: true };
      }
      return { success: false, message: data.message || 'Registration failed.' };
    } catch {
      return { success: false, message: 'Cannot connect to server.' };
    }
  };

  const loginCustomer = async (phone, password) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password }),
      });
      const data = await res.json();
      if (data.success) {
        setCustomer(data.customer);
        return { success: true };
      }
      return { success: false, message: data.message || 'Login failed.' };
    } catch {
      return { success: false, message: 'Cannot connect to server.' };
    }
  };

  const resetCustomerPassword = async ({ phone, name, newPassword }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, name, newPassword }),
      });
      const data = await res.json();
      if (data.success) {
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Password reset failed.' };
    } catch {
      return { success: false, message: 'Cannot connect to server.' };
    }
  };

  const updateCustomerAddress = async (addressData) => {
    if (!customer) return;
    try {
      const res = await fetch(`${API_BASE_URL}/auth/address/${customer.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addressData),
      });
      const data = await res.json();
      if (data.success) {
        setCustomer({ ...customer, ...addressData });
      }
    } catch {
      // Ignore network errors
    }
  };

  const logoutCustomer = () => {
    setCustomer(null);
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        registerCustomer,
        loginCustomer,
        resetCustomerPassword,
        updateCustomerAddress,
        logoutCustomer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};