import React, { createContext, useContext, useState, useEffect } from 'react';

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

  const registerCustomer = ({ name, phone, email, password, city = '', pincode = '' }) => {
    const users = JSON.parse(localStorage.getItem('bouquet_customers') || '[]');
    const exists = users.find((u) => u.phone === phone.trim());
    if (exists) {
      return { success: false, message: 'An account with this phone number already exists.' };
    }

    const newUser = {
      id: `CUST-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      password,
      address: '',
      city: city.trim(),
      pincode: pincode.trim(),
    };

    localStorage.setItem('bouquet_customers', JSON.stringify([newUser, ...users]));
    const { password: _, ...safeUser } = newUser;
    setCustomer(safeUser);
    return { success: true };
  };

  const loginCustomer = (phone, password) => {
    const users = JSON.parse(localStorage.getItem('bouquet_customers') || '[]');
    const matched = users.find(
      (u) => u.phone === phone.trim() && u.password === password
    );

    if (!matched) {
      return { success: false, message: 'Invalid phone number or password.' };
    }

    const { password: _, ...safeUser } = matched;
    setCustomer(safeUser);
    return { success: true };
  };

  const updateCustomerAddress = (addressData) => {
    if (!customer) return;
    const updatedCustomer = { ...customer, ...addressData };
    setCustomer(updatedCustomer);

    const users = JSON.parse(localStorage.getItem('bouquet_customers') || '[]');
    const updatedUsers = users.map((u) =>
      u.id === customer.id ? { ...u, ...addressData } : u
    );
    localStorage.setItem('bouquet_customers', JSON.stringify(updatedUsers));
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
        updateCustomerAddress,
        logoutCustomer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};