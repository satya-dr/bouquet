import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HeroBanner from './components/home/HeroBanner';
import CategorySlider from './components/home/CategorySlider';
import FeaturedBouquets from './components/home/FeaturedBouquets';

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id);
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <Navbar cartCount={totalCartItems} />

      <main className="min-vh-100">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroBanner />
                <CategorySlider />
                <FeaturedBouquets onAddToCart={handleAddToCart} />
              </>
            }
          />
          <Route
            path="/shop"
            element={
              <div className="container py-5 text-center">
                <h2>Shop All Bouquets</h2>
                <p className="text-muted">Shop page components coming next.</p>
              </div>
            }
          />
          <Route
            path="/cart"
            element={
              <div className="container py-5 text-center">
                <h2>Your Cart ({totalCartItems} items)</h2>
                <p className="text-muted">Cart page components coming next.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;