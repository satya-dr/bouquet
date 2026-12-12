import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import bouquetsData from '../data/bouquetsData';
import API_BASE_URL from '../services/api';
import Button from '../components/common/Button';
import '../components/shop/Shop.css';

const yarnColors = [
  { name: 'Crimson Red', hex: '#d6336c' },
  { name: 'Pastel Pink', hex: '#f783ac' },
  { name: 'Sunflower Yellow', hex: '#fcc419' },
  { name: 'Lavender Purple', hex: '#9775fa' },
  { name: 'Cream White', hex: '#f8f9fa' },
  { name: 'Sky Blue', hex: '#4dabf7' },
];

const ProductDetails = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(
    () => bouquetsData.find((item) => String(item.id) === String(id)) || null
  );
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState(yarnColors[0].name);
  const [giftNote, setGiftNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/products/${id}`);
        const data = await res.json();
        if (data.success && data.product) {
          setProduct(data.product);
        }
      } catch {
        // Keep fallback if found
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading && !product) {
    return (
      <div className="container py-5 text-center">
        <p className="text-muted">Loading craft details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h3 className="fw-bold mb-3">Craft Not Found</h3>
        <Button variant="primary" onClick={() => navigate('/shop')}>
          Back to Collection
        </Button>
      </div>
    );
  }

  const handleAdd = (redirectToCart = false) => {
    const itemToAdd = {
      ...product,
      id: product.customizable ? `${product.id}-${selectedColor}` : product.id,
      customization: product.customizable
        ? {
            yarnColor: selectedColor,
            wrapStyle: 'Classic Kraft Paper',
            giftNote: giftNote.trim(),
          }
        : null,
    };

    for (let i = 0; i < quantity; i++) {
      onAddToCart(itemToAdd);
    }

    if (redirectToCart) {
      navigate('/cart');
    }
  };

  return (
    <section className="py-5 bg-white">
      <div className="container">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-muted">
                Home
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/shop" className="text-decoration-none text-muted">
                Shop
              </Link>
            </li>
            <li className="breadcrumb-item active text-dark fw-medium" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden shadow-sm border">
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid w-100"
                style={{ maxHeight: '480px', objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className="col-lg-6">
            <div className="d-flex align-items-center gap-2 mb-2">
              {product.tag && (
                <span className="badge rounded-pill floral-pill px-3 py-1">
                  {product.tag}
                </span>
              )}
              <span className="text-warning fw-semibold small">★ {product.rating} (48 Reviews)</span>
            </div>

            <h2 className="fw-bold mb-2">{product.name}</h2>
            <p className="text-muted small mb-3">Material: {product.yarnType}</p>
            <h3 className="fw-bold floral-text mb-3">₹{product.price}</h3>

            <p className="text-muted mb-4">{product.description}</p>

            {product.customizable && (
              <div className="p-3 bg-light rounded-4 mb-4">
                <label className="form-label fw-semibold small mb-2">
                  Select Primary Yarn Color: <span className="floral-text">{selectedColor}</span>
                </label>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {yarnColors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      className={`color-swatch-btn ${selectedColor === color.name ? 'active' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                      onClick={() => setSelectedColor(color.name)}
                    ></button>
                  ))}
                </div>

                <label className="form-label fw-semibold small mb-1">
                  Free Gift Card Message (Optional)
                </label>
                <input
                  type="text"
                  className="form-control form-control-sm rounded-3"
                  placeholder="Write a custom note..."
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                />
              </div>
            )}

            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="fw-semibold small">Quantity:</span>
              <div className="btn-group border rounded-pill overflow-hidden">
                <button
                  type="button"
                  className="btn btn-sm btn-light px-3 fw-bold"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="px-3 py-1 fw-semibold bg-white">{quantity}</span>
                <button
                  type="button"
                  className="btn btn-sm btn-light px-3 fw-bold"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3">
              <Button variant="outline" size="lg" onClick={() => handleAdd(false)}>
                Add to Cart
              </Button>
              <Button variant="primary" size="lg" onClick={() => handleAdd(true)}>
                Buy Now
              </Button>
            </div>

            <div className="mt-4 pt-3 border-top small text-muted d-flex flex-column gap-1">
              <span>✓ 100% Handmade with love — never wilts or fades</span>
              <span>✓ Dispatched within 2–3 days across India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;