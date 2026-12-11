import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const categories = [
  {
    id: 1,
    title: 'Wool Bouquets',
    slug: 'bouquets',
    count: '16 Designs',
    image: 'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'Flower Keychains',
    slug: 'keychains',
    count: '22 Designs',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    title: 'Single Wool Stems',
    slug: 'single-stems',
    count: '12 Designs',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    title: 'Car & Bag Charms',
    slug: 'charms',
    count: '14 Designs',
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=400&q=80',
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