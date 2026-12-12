import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { downloadInvoice } from '../utils/invoiceGenerator';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  return (
    <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div
          className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mx-auto"
          style={{ maxWidth: '640px' }}
        >
          <div className="text-center mb-4">
            <div
              className="rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3"
              style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#ffe3ec',
                color: '#d6336c',
                fontSize: '2rem',
              }}
            >
              ✓
            </div>
            <h2 className="fw-bold mb-1">Order Confirmation Slip</h2>
            <p className="text-muted small mb-0">
              Your handmade wool order is confirmed and queued for crafting.
            </p>
          </div>

          {order && (
            <div className="border rounded-4 p-3 p-md-4 bg-white mb-4 small">
              <div className="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-3 mb-3 gap-2">
                <div>
                  <span className="text-muted d-block">Order ID</span>
                  <span className="fw-bold fs-6">{order.orderId}</span>
                </div>
                <div className="text-sm-end">
                  <span className="text-muted d-block">Order Date</span>
                  <span className="fw-semibold">{order.date}</span>
                </div>
              </div>

              <div className="mb-3 pb-3 border-bottom">
                <div className="fw-bold mb-1">Delivery Address</div>
                <div>{order.customer.fullName} ({order.customer.phone})</div>
                <div className="text-muted">
                  {order.customer.address}, {order.customer.city} – {order.customer.pincode}
                </div>
              </div>

              <div className="mb-3 pb-3 border-bottom">
                <div className="fw-bold mb-2">Ordered Items</div>
                <div className="d-flex flex-column gap-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="d-flex justify-content-between">
                      <div>
                        <span className="fw-semibold">{item.name}</span> × {item.quantity}
                        {item.customization && (
                          <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                            Yarn: {item.customization.yarnColor}
                            {item.customization.giftNote
                              ? ` • Note: "${item.customization.giftNote}"`
                              : ''}
                          </div>
                        )}
                      </div>
                      <span className="fw-semibold">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <span className="text-muted">Payment: </span>
                  <span className="fw-semibold">{order.customer.paymentMethod}</span>
                  {order.utrId && (
                    <span className="text-muted d-block" style={{ fontSize: '0.78rem' }}>
                      UTR: {order.utrId}
                    </span>
                  )}
                </div>
                <div className="text-end">
                  <span className="text-muted d-block">Total Paid</span>
                  <span className="fw-bold fs-5 floral-text">₹{order.total}</span>
                </div>
              </div>
            </div>
          )}

          <div className="d-flex flex-wrap justify-content-center gap-3">
            {order && (
              <Button variant="primary" onClick={() => downloadInvoice(order)}>
                Download Invoice (PDF)
              </Button>
            )}
            <Button variant="outline" onClick={() => navigate('/my-orders')}>
              View My Orders
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSuccess;