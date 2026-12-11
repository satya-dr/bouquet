import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import './Shop.css';

const BouquetCard = ({ product, onAddToCart, onCustomize }) => {
  return (
    <div className="card border-0 shadow-sm rounded-4 h-100 shop-product-card overflow-hidden">
      <div className="position-relative shop-img-wrapper">
        {product.tag && (
          <span className="badge rounded-pill floral-pill position-absolute top-0 start-0 m-3">
            {product.tag}
          </span>
        )}
        {product.customizable && (
          <span className="badge rounded-pill custom-yarn-badge position-absolute top-0 end-0 m-3">
            Custom Colors
          </span>
        )}
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} className="card-img-top shop-img" />
        </Link>
      </div>

      <div className="card-body d-flex flex-column justify-content-between p-3">
        <div>
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="text-muted small text-capitalize">
              {product.category.replace('-', ' ')}
            </span>
            <span className="text-warning small fw-semibold">★ {product.rating}</span>
          </div>

          <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
            <h6 className="fw-bold mb-1">{product.name}</h6>
          </Link>

          <p className="text-muted small mb-2">{product.yarnType}</p>
        </div>

        <div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="fw-bold fs-5 text-dark">₹{product.price}</span>
          </div>

          <div className="d-flex gap-2">
            {product.customizable ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-grow-1"
                  onClick={() => onCustomize && onCustomize(product)}
                >
                  Customize
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-grow-1"
                  onClick={() => onAddToCart && onAddToCart(product)}
                >
                  Add
                </Button>
              </>
            ) : (
              <Button
                variant="primary"
                size="sm"
                className="w-100"
                onClick={() => onAddToCart && onAddToCart(product)}
              >
                Add to Cart
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BouquetCard;