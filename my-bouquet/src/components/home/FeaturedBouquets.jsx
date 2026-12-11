import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import './Home.css';

const featuredItems = [
  {
    id: 101,
    name: 'Handmade Crochet Red Rose Bouquet',
    category: 'bouquets',
    price: 599,
    rating: 4.9,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 102,
    name: 'Mini Sunflower Wool Keychain',
    category: 'keychains',
    price: 149,
    rating: 4.8,
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 103,
    name: 'Pastel Tulip & Daisy Yarn Bouquet',
    category: 'bouquets',
    price: 749,
    rating: 4.9,
    tag: 'Gift Pick',
    image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 104,
    name: 'Cute Strawberry & Tulip Bag Charm',
    category: 'keychains',
    price: 199,
    rating: 4.7,
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=500&q=80',
  },
];

const FeaturedBouquets = ({ onAddToCart }) => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold mb-1">Bestselling Bouquets</h2>
            <p className="text-muted small mb-0">Most loved arrangements ordered this week</p>
          </div>
          <Link to="/shop" className="text-decoration-none fw-semibold floral-text">
            View All →
          </Link>
        </div>

        <div className="row g-4">
          {featuredItems.map((item) => (
            <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
              <div className="card border-0 shadow-sm rounded-4 h-100 product-card overflow-hidden">
                <div className="position-relative product-img-wrapper">
                  <span className="badge rounded-pill floral-pill position-absolute top-0 start-0 m-3">
                    {item.tag}
                  </span>
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image} alt={item.name} className="card-img-top product-img" />
                  </Link>
                </div>

                <div className="card-body d-flex flex-column justify-content-between p-3">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="text-warning small fw-semibold">★ {item.rating}</span>
                      <span className="fw-bold fs-5 text-dark">₹{item.price}</span>
                    </div>
                    <Link
                      to={`/product/${item.id}`}
                      className="text-decoration-none text-dark"
                    >
                      <h6 className="fw-bold mb-3">{item.name}</h6>
                    </Link>
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    className="w-100"
                    onClick={() => onAddToCart && onAddToCart(item)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBouquets;