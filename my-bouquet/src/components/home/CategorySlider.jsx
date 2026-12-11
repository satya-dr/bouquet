import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const categories = [
  {
    id: 1,
    title: 'Birthday',
    slug: 'birthday',
    count: '24 Bouquets',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'Anniversary',
    slug: 'anniversary',
    count: '18 Bouquets',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    title: 'Wedding',
    slug: 'wedding',
    count: '15 Bouquets',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    title: 'Luxury Roses',
    slug: 'roses',
    count: '30 Bouquets',
    image: 'https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=400&q=80',
  },
];

const CategorySlider = () => {
  const navigate = useNavigate();

  return (
    <section className="py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold mb-1">Shop by Occasion</h2>
            <p className="text-muted small mb-0">Find the perfect arrangement for your celebration</p>
          </div>
        </div>

        <div className="row g-3 g-md-4">
          {categories.map((cat) => (
            <div className="col-6 col-md-3" key={cat.id}>
              <div
                className="card border-0 shadow-sm rounded-4 overflow-hidden category-card h-100"
                onClick={() => navigate(`/shop?occasion=${cat.slug}`)}
              >
                <div className="category-img-wrapper">
                  <img src={cat.image} alt={cat.title} className="card-img-top category-img" />
                </div>
                <div className="card-body text-center py-3">
                  <h6 className="fw-bold mb-1">{cat.title}</h6>
                  <span className="text-muted small">{cat.count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySlider;