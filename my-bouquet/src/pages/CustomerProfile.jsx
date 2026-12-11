import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const CustomerProfile = () => {
  const { customer, updateCustomerAddress, logoutCustomer } = useAuth();
  const navigate = useNavigate();

  const [myOrders, setMyOrders] = useState([]);
  const [addressForm, setAddressForm] = useState({
    address: '',
    city: '',
    pincode: '',
  });
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!customer) {
      navigate('/login');
      return;
    }

    setAddressForm({
      address: customer.address || '',
      city: customer.city || '',
      pincode: customer.pincode || '',
    });

    const allOrders = JSON.parse(localStorage.getItem('bouquet_orders') || '[]');
    const filtered = allOrders.filter(
      (o) => o.customer.phone.trim() === customer.phone.trim()
    );
    setMyOrders(filtered);
  }, [customer, navigate]);

  if (!customer) return null;

  const handleSaveAddress = (e) => {
    e.preventDefault();
    updateCustomerAddress(addressForm);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleLogout = () => {
    logoutCustomer();
    navigate('/');
  };

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-0">Hello, {customer.name}</h2>
            <p className="text-muted small mb-0">
              {customer.phone} {customer.email ? `• ${customer.email}` : ''}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <div className="row g-4">
          <div className="col-lg-4">
            <form
              onSubmit={handleSaveAddress}
              className="card border-0 shadow-sm rounded-4 p-4"
            >
              <h5 className="fw-bold mb-3">Saved Delivery Address</h5>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Street / House Address</label>
                <textarea
                  rows="2"
                  className="form-control rounded-3"
                  placeholder="Enter full address"
                  value={addressForm.address}
                  onChange={(e) =>
                    setAddressForm({ ...addressForm, address: e.target.value })
                  }
                ></textarea>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-7">
                  <label className="form-label small fw-semibold">City / District</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    value={addressForm.city}
                    onChange={(e) =>
                      setAddressForm({ ...addressForm, city: e.target.value })
                    }
                  />
                </div>
                <div className="col-5">
                  <label className="form-label small fw-semibold">Pincode</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    value={addressForm.pincode}
                    onChange={(e) =>
                      setAddressForm({ ...addressForm, pincode: e.target.value })
                    }
                  />
                </div>
              </div>

              {savedNotice && (
                <p className="text-success small fw-semibold mb-2">
                  Address saved for faster checkout!
                </p>
              )}

              <Button type="submit" variant="primary" size="sm" className="w-100">
                Save Address
              </Button>
            </form>
          </div>

          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h5 className="fw-bold mb-3">My Craft Orders ({myOrders.length})</h5>

              {myOrders.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted small mb-3">
                    You haven't ordered any handmade wool crafts yet.
                  </p>
                  <Button variant="primary" size="sm" onClick={() => navigate('/shop')}>
                    Start Shopping
                  </Button>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {myOrders.map((order) => (
                    <div
                      key={order.orderId}
                      className="border rounded-4 p-3 bg-white"
                    >
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-2 mb-2">
                        <div>
                          <span className="fw-bold me-2">{order.orderId}</span>
                          <small className="text-muted">Placed on {order.date}</small>
                        </div>
                        <span className="badge rounded-pill hero-tag px-3 py-1">
                          {order.status || 'Order Placed'}
                        </span>
                      </div>

                      <div className="small mb-2">
                        {order.items.map((item) => (
                          <div key={item.id} className="text-dark">
                            {item.name} × {item.quantity}
                            {item.customization && (
                              <span className="text-muted">
                                {' '}
                                ({item.customization.yarnColor})
                              </span>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="d-flex justify-content-between align-items-center small pt-1">
                        <span className="text-muted">
                          Payment: {order.customer.paymentMethod}
                        </span>
                        <span className="fw-bold floral-text">Total: ₹{order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerProfile;