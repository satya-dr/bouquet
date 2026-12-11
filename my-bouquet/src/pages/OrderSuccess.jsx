import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  return (
    <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div
          className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mx-auto text-center"
          style={{ maxWidth: '580px' }}
        >
          <div
            className="rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3"
            style={{ width: '68px', height: '68px', backgroundColor: '#ffe3ec', color: '#d6336c', fontSize: '2rem' }}
          >
            ✓
          </div>

          <h2 className="fw-bold mb-2">Order Confirmed!</h2>
          <p className="text-muted small mb-4">
            Thank you for supporting handmade crafts. Your wool items are being carefully packed.
          </p>

          {order && (
            <div className="bg-light rounded-4 p-3 text-start small mb-4">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Order ID:</span>
                <span className="fw-bold">{order.orderId}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Recipient:</span>
                <span className="fw-semibold">{order.customer.fullName}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Delivery City:</span>
                <span>
                  {order.customer.city} – {order.customer.pincode}
                </span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Amount Paid ({order.customer.paymentMethod}):</span>
                <span className="fw-bold floral-text">₹{order.total}</span>
              </div>
            </div>
          )}

          <div className="d-flex justify-content-center gap-3">
            <Button variant="primary" onClick={() => navigate('/shop')}>
              Continue Shopping
            </Button>
            <Button variant="outline" onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSuccess;