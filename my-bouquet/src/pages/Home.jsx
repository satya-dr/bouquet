import React, { useState, useEffect } from 'react';
import HeroBanner from '../components/home/HeroBanner';
import CategorySlider from '../components/home/CategorySlider';
import FeaturedBouquets from '../components/home/FeaturedBouquets';
import CustomerReviews from '../components/home/CustomerReviews';
import API_BASE_URL from '../services/api';

const Home = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/products`);
        const data = await res.json();
        if (data.success) {
          setProducts(data.products);
        }
      } catch {
        setProducts([]);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <HeroBanner />
      <CategorySlider bouquets={products} />
      <FeaturedBouquets bouquets={products} onAddToCart={onAddToCart} />
      <CustomerReviews />
    </>
  );
};

export default Home;