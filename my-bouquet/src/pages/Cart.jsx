import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/common/Button';

const Cart = ({ items: propItems, onUpdateQty, onRemove }) => {
  const navigate = useNavigate();
  const cartContext = useCart();

  const items = propItems || cartContext?.cartItems || [];
  const handleUpdateQty = onUpdateQty || cartContext?.updateQuantity;
  const handleRemove = onRemove || cartContext?.removeFromCart;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 0 && subtotal < 499 ? 49 : 0;
  const total = subtotal + deliveryCharge;

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Your Shopping Cart</h2>
          <p className="text-muted small mb-0">
            Review your handmade wool crafts before checkout
          </p>
        </div>

        {items.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
            <h5 className="fw-bold mb-2">Your cart is empty</h5>
            <p className="text-muted small mb-4">
              Explore our crocheted bouquets, keychains, and everlasting single stems.
            </p>
            <div>
              <Link to="/shop" className="btn btn-floral-primary rounded-pill px-4 py-2 fw-semibold">
                Browse Crafts →
              </Link>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 bg-white">
                <div className="d-flex flex-column gap-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex flex-wrap align-items-center justify-content-between border-bottom pb-3 gap-3"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="rounded-3"
                          style={{ width: '72px', height: '72px', objectFit: 'cover' }}
                        />
                        <div>
                          <Link
                            to={`/product/${item.productId || item.id}`}
                            className="text-decoration-none text-dark"
                          >
                            <h6 className="fw-bold mb-1">{item.name}</h6>
                          </Link>
                          <div className="fw-semibold floral-text small">₹{item.price}</div>
                          {item.customization && (
                            <div className="text-muted small mt-1">
                              Yarn: {item.customization.yarnColor}
                              {item.customization.giftNote && ` • Note: "${item.customization.giftNote}"`}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="d-flex align-items-center gap-3">
                        <div className="btn-group btn-group-sm" role="group">
                          <button
                            type="button"
                            className="btn btn-outline-secondary px-2"
                            onClick={() => handleUpdateQty && handleUpdateQty(item.id, item.quantity - 1)}
                          >
                            −
                          </button>
                          <span className="btn btn-light disabled fw-semibold px-3">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="btn btn-outline-secondary px-2"
                            onClick={() => handleUpdateQty && handleUpdateQty(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>

                        <div className="fw-bold text-dark" style={{ minWidth: '65px', textAlign: 'right' }}>
                          ₹{item.price * item.quantity}
                        </div>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger rounded-pill px-3"
                          onClick={() => handleRemove && handleRemove(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
                <h5 className="fw-bold mb-3">Order Summary</h5>
                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span className="fw-semibold">₹{subtotal}</span>
                </div>
                <div className="d-flex justify-content-between small mb-3">
                  <span className="text-muted">Delivery</span>
                  <span className="fw-semibold">
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                  <span>Total</span>
                  <span className="floral-text">₹{total}</span>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-100"
                  onClick={() => navigate('/checkout')}
                >
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;