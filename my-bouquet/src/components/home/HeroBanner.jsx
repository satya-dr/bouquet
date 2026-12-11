import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import './Home.css';

const HeroBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section py-5">
      <div className="container py-lg-4">
        <div className="row align-items-center g-4">
          <div className="col-lg-6 text-center text-lg-start">
            <span className="badge rounded-pill hero-tag px-3 py-2 mb-3">
              Same-Day & Midnight Delivery
            </span>
            <h1 className="display-5 fw-bold text-dark mb-3">
              Fresh Handcrafted <span className="floral-text">Bouquets</span> for Every Moment
            </h1>
            <p className="lead text-muted mb-4">
              Send farm-fresh roses, lilies, and exotic floral arrangements straight to your loved ones' doorstep with custom gift notes.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
              <Button variant="primary" size="lg" onClick={() => navigate('/shop')}>
                Shop Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/shop?occasion=birthday')}
              >
                Birthday Specials
              </Button>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80"
              alt="Fresh Rose Bouquet"
              className="img-fluid rounded-4 shadow-sm hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;