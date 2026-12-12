import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import './Home.css';

const FeaturedBouquets = ({ bouquets = [], onAddToCart }) => {
  const bestsellers = bouquets.filter(
    (item) => item.tag && item.tag.toLowerCase().includes('bestseller')
  );
  const displayItems = (bestsellers.length > 0 ? bestsellers : bouquets).slice(0, 4);

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h2 className="fw-bold mb-1">Bestselling Bouquets</h2>
            <p className="text-muted small mb-0">Most loved handmade arrangements</p>
          </div>
          <Link
            to="/shop"
            className="btn btn-floral-outline rounded-pill px-3 px-md-4 py-2 fw-semibold text-nowrap fs-6"
          >
            View All →
          </Link>
        </div>

        {displayItems.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 p-4 text-center bg-white">
            <p className="text-muted small mb-0">
              New handmade wool crafts are coming soon!
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {displayItems.map((item) => (
              <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
                <div className="card border-0 shadow-sm rounded-4 h-100 product-card overflow-hidden">
                  <div className="position-relative product-img-wrapper">
                    {item.tag && (
                      <span className="badge rounded-pill floral-pill position-absolute top-0 start-0 m-3">
                        {item.tag}
                      </span>
                    )}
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
        )}
      </div>
    </section>
  );
};

export default FeaturedBouquets;