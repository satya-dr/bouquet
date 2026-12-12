import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../../services/api';
import './Home.css';

const CategorySlider = ({ bouquets = [] }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/categories`);
        const data = await res.json();
        if (data.success) {
          setCategories(data.categories);
        }
      } catch {
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold mb-1">Shop by Category</h2>
            <p className="text-muted small mb-0">Find the perfect handmade wool arrangement</p>
          </div>
        </div>

        <div className="row g-3 g-md-4">
          {categories.map((cat) => {
            const count = bouquets.filter((item) => item.category === cat.slug).length;
            const countLabel = `${count} ${count === 1 ? 'Design' : 'Designs'}`;

            return (
              <div className="col-6 col-md-3" key={cat.id}>
                <div
                  className="card border-0 shadow-sm rounded-4 overflow-hidden category-card h-100"
                  onClick={() => navigate(`/shop?category=${cat.slug}`)}
                >
                  <div className="category-img-wrapper">
                    <img src={cat.image} alt={cat.title} className="card-img-top category-img" />
                  </div>
                  <div className="card-body text-center py-3">
                    <h6 className="fw-bold mb-1">{cat.title}</h6>
                    <span className="text-muted small">{countLabel}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySlider;