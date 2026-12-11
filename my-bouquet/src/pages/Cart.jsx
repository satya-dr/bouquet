import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import UpiPaymentModal from '../components/cart/UpiPaymentModal';
import { useAuth } from '../context/AuthContext';

const Cart = ({ cart, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const navigate = useNavigate();
  const { customer } = useAuth();

  const [customerInfo, setCustomerInfo] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'UPI',
  });

  const [showUpiModal, setShowUpiModal] = useState(false);
  const [pendingOrderId, setPendingOrderId] = useState('');

  useEffect(() => {
    if (customer) {
      setCustomerInfo((prev) => ({
        ...prev,
        fullName: prev.fullName || customer.name || '',
        phone: prev.phone || customer.phone || '',
        address: prev.address || customer.address || '',
        city: prev.city || customer.city || '',
        pincode: prev.pincode || customer.pincode || '',
      }));
    }
  }, [customer]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal > 0 && subtotal < 499 ? 49 : 0;
  const grandTotal = subtotal + shippingFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const finalizeOrder = (orderId, utrId = null) => {
    const orderDetails = {
      orderId,
      customer: customerInfo,
      items: cart,
      total: grandTotal,
      utrId,
      status: 'Order Placed',
      date: new Date().toLocaleDateString('en-IN'),
    };

    const existingOrders = JSON.parse(localStorage.getItem('bouquet_orders') || '[]');
    localStorage.setItem('bouquet_orders', JSON.stringify([orderDetails, ...existingOrders]));

    onClearCart();
    navigate('/order-success', { state: { order: orderDetails } });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const generatedId = `BQ-${Math.floor(100000 + Math.random() * 900000)}`;

    if (customerInfo.paymentMethod === 'UPI') {
      setPendingOrderId(generatedId);
      setShowUpiModal(true);
    } else {
      finalizeOrder(generatedId, null);
    }
  };

  if (cart.length === 0) {
    return (
      <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
        <div className="container text-center">
          <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: '500px' }}>
            <h3 className="fw-bold mb-2">Your Cart is Empty</h3>
            <p className="text-muted small mb-4">
              Looks like you haven't added any handmade wool bouquets or keychains yet.
            </p>
            <div>
              <Button variant="primary" onClick={() => navigate('/shop')}>
                Explore Wool Crafts
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <h2 className="fw-bold mb-4">Shopping Cart & Checkout</h2>

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
              <h5 className="fw-bold mb-3">Selected Crafts ({cart.length})</h5>
              <div className="d-flex flex-column gap-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex align-items-center justify-content-between border-bottom pb-3 gap-3"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="rounded-3"
                        style={{ width: '72px', height: '72px', objectFit: 'cover' }}
                      />
                      <div>
                        <h6 className="fw-bold mb-1">{item.name}</h6>
                        {item.customization && (
                          <div className="small text-muted">
                            <span>Color: {item.customization.yarnColor}</span>
                            {item.customization.wrapStyle && (
                              <span> • {item.customization.wrapStyle}</span>
                            )}
                            {item.customization.giftNote && (
                              <div className="fst-italic">Note: "{item.customization.giftNote}"</div>
                            )}
                          </div>
                        )}
                        <span className="fw-semibold floral-text small">₹{item.price} each</span>
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <div className="btn-group border rounded-pill overflow-hidden">
                        <button
                          type="button"
                          className="btn btn-sm btn-light px-2 fw-bold"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="px-2 py-1 small fw-semibold bg-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm btn-light px-2 fw-bold"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn btn-sm text-danger fw-semibold"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <Link to="/shop" className="text-decoration-none floral-text fw-semibold small">
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <form onSubmit={handlePlaceOrder} className="card border-0 shadow-sm rounded-4 p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">Delivery Details</h5>
                {!customer && (
                  <Link to="/login" state={{ from: '/cart' }} className="small floral-text fw-semibold text-decoration-none">
                    Login for auto-fill
                  </Link>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className="form-control rounded-3"
                  required
                  value={customerInfo.fullName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control rounded-3"
                  required
                  value={customerInfo.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Full Delivery Address</label>
                <textarea
                  name="address"
                  rows="2"
                  className="form-control rounded-3"
                  required
                  value={customerInfo.address}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-7">
                  <label className="form-label small fw-semibold">City / District</label>
                  <input
                    type="text"
                    name="city"
                    className="form-control rounded-3"
                    required
                    value={customerInfo.city}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-5">
                  <label className="form-label small fw-semibold">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    className="form-control rounded-3"
                    required
                    value={customerInfo.pincode}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label small fw-semibold">Payment Mode</label>
                <select
                  name="paymentMethod"
                  className="form-select rounded-3"
                  value={customerInfo.paymentMethod}
                  onChange={handleInputChange}
                >
                  <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                  <option value="COD">Cash on Delivery</option>
                </select>
              </div>

              <div className="border-top pt-3 mb-3 small">
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-muted">Subtotal</span>
                  <span className="fw-semibold">₹{subtotal}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Shipping (Free above ₹499)</span>
                  <span className="fw-semibold">{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                </div>
                <div className="d-flex justify-content-between fs-6 fw-bold border-top pt-2">
                  <span>Total Payable</span>
                  <span className="floral-text">₹{grandTotal}</span>
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-100">
                {customerInfo.paymentMethod === 'UPI'
                  ? `Proceed to Pay ₹${grandTotal}`
                  : `Place Order (₹${grandTotal})`}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <UpiPaymentModal
        isOpen={showUpiModal}
        amount={grandTotal}
        orderId={pendingOrderId}
        upiId="mybouquet@upi"
        merchantName="MyBouquet Crafts"
        onClose={() => setShowUpiModal(false)}
        onConfirmPayment={(utrId) => {
          setShowUpiModal(false);
          finalizeOrder(pendingOrderId, utrId);
        }}
      />
    </section>
  );
};

export default Cart;