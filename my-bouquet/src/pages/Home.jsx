import React from 'react';
import HeroBanner from '../components/home/HeroBanner';
import CategorySlider from '../components/home/CategorySlider';
import FeaturedBouquets from '../components/home/FeaturedBouquets';
import CustomerReviews from '../components/home/CustomerReviews';

const Home = ({ onAddToCart }) => {
  return (
    <>
      <HeroBanner />
      <CategorySlider />
      <FeaturedBouquets onAddToCart={onAddToCart} />
      <CustomerReviews />
    </>
  );
};

export default Home;