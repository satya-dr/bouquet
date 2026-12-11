import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import bouquetsData from '../data/bouquetsData';
import Button from '../components/common/Button';

const statusOptions = [
  'Order Placed',
  'Crafting in Progress',
  'Packed & Ready',
  'Dispatched',
  'Delivered',
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [bulkInquiries, setBulkInquiries] = useState([]);
  const [products, setProducts] = useState([]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'bouquets',
    yarnType: 'Milk Cotton Wool',
    price: '',
    tag: 'New',
    customizable: true,
    description: '',
    image:
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=500&q=80',
  });

  useEffect(() => {
    const isAuth = sessionStorage.getItem('bouquet_admin_auth') === 'true';
    if (!isAuth) {
      navigate('/admin');
      return;
    }

    const savedOrders = JSON.parse(localStorage.getItem('bouquet_orders') || '[]');
    const savedBulk = JSON.parse(localStorage.getItem('bouquet_bulk_inquiries') || '[]');
    const customProducts = JSON.parse(localStorage.getItem('bouquet_custom_products') || '[]');

    setOrders(savedOrders);
    setBulkInquiries(savedBulk);
    setProducts([...customProducts, ...bouquetsData]);
  }, [navigate]);

  const handleStatusChange = (orderId, newStatus) => {
    const updated = orders.map((o) =>
      o.orderId === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updated);
    localStorage.setItem('bouquet_orders', JSON.stringify(updated));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const created = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price),
      rating: 5.0,
    };

    const existingCustom = JSON.parse(localStorage.getItem('bouquet_custom_products') || '[]');
    const updatedCustom = [created, ...existingCustom];
    localStorage.setItem('bouquet_custom_products', JSON.stringify(updatedCustom));

    setProducts([created, ...products]);
    setNewProduct({
      name: '',
      category: 'bouquets',
      yarnType: 'Milk Cotton Wool',
      price: '',
      tag: 'New',
      customizable: true,
      description: '',
      image:
        'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=500&q=80',
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem('bouquet_admin_auth');
    navigate('/admin');
  };

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-0">Seller Dashboard</h2>
            <p className="text-muted small mb-0">Manage MyBouquet orders, bulk inquiries, and catalog</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <span className="text-muted small">Total Orders</span>
              <h4 className="fw-bold mb-0">{orders.length}</h4>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <span className="text-muted small">Total Revenue</span>
              <h4 className="fw-bold floral-text mb-0">₹{totalRevenue}</h4>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <span className="text-muted small">Bulk Inquiries</span>
              <h4 className="fw-bold mb-0">{bulkInquiries.length}</h4>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <span className="text-muted small">Active Crafts</span>
              <h4 className="fw-bold mb-0">{products.length}</h4>
            </div>
          </div>
        </div>

        <ul className="nav nav-pills gap-2 mb-4">
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link rounded-pill px-4 ${
                activeTab === 'orders' ? 'btn-floral-primary text-white' : 'bg-white text-dark'
              }`}
              onClick={() => setActiveTab('orders')}
            >
              Customer Orders ({orders.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link rounded-pill px-4 ${
                activeTab === 'bulk' ? 'btn-floral-primary text-white' : 'bg-white text-dark'
              }`}
              onClick={() => setActiveTab('bulk')}
            >
              Bulk Inquiries ({bulkInquiries.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link rounded-pill px-4 ${
                activeTab === 'products' ? 'btn-floral-primary text-white' : 'bg-white text-dark'
              }`}
              onClick={() => setActiveTab('products')}
            >
              Add / View Crafts
            </button>
          </li>
        </ul>

        {activeTab === 'orders' && (
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h5 className="fw-bold mb-3">Recent Orders</h5>
            {orders.length === 0 ? (
              <p className="text-muted small mb-0">No orders placed yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle small">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Payment / UTR</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.orderId}>
                        <td className="fw-bold">{order.orderId}</td>
                        <td>
                          <div className="fw-semibold">{order.customer.fullName}</div>
                          <div className="text-muted">{order.customer.phone}</div>
                          <div className="text-muted">
                            {order.customer.city} ({order.customer.pincode})
                          </div>
                        </td>
                        <td>
                          {order.items.map((item) => (
                            <div key={item.id}>
                              {item.name} × {item.quantity}
                              {item.customization && (
                                <span className="text-muted">
                                  {' '}
                                  [{item.customization.yarnColor}]
                                </span>
                              )}
                            </div>
                          ))}
                        </td>
                        <td>
                          <span className="badge bg-light text-dark border">
                            {order.customer.paymentMethod}
                          </span>
                          {order.utrId && (
                            <div className="text-muted mt-1">UTR: {order.utrId}</div>
                          )}
                        </td>
                        <td className="fw-bold floral-text">₹{order.total}</td>
                        <td>
                          <select
                            className="form-select form-select-sm rounded-3"
                            value={order.status || 'Order Placed'}
                            onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                          >
                            {statusOptions.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'bulk' && (
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h5 className="fw-bold mb-3">Bulk Gift Inquiries</h5>
            {bulkInquiries.length === 0 ? (
              <p className="text-muted small mb-0">No bulk inquiries submitted yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle small">
                  <thead>
                    <tr>
                      <th>Ref ID</th>
                      <th>Contact</th>
                      <th>Occasion & Item</th>
                      <th>Qty</th>
                      <th>Needed By</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkInquiries.map((inq) => (
                      <tr key={inq.id}>
                        <td className="fw-bold">{inq.id}</td>
                        <td>
                          <div className="fw-semibold">{inq.name}</div>
                          <div className="text-muted">{inq.phone}</div>
                        </td>
                        <td>
                          <div>{inq.occasion}</div>
                          <div className="text-muted">{inq.itemType}</div>
                        </td>
                        <td className="fw-bold">{inq.quantity} pcs</td>
                        <td>{inq.deliveryDate}</td>
                        <td>{inq.notes || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="row g-4">
            <div className="col-lg-5">
              <form
                onSubmit={handleAddProduct}
                className="card border-0 shadow-sm rounded-4 p-4"
              >
                <h5 className="fw-bold mb-3">Add New Wool Craft</h5>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Craft Name</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    required
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  />
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Category</label>
                    <select
                      className="form-select rounded-3"
                      value={newProduct.category}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, category: e.target.value })
                      }
                    >
                      <option value="bouquets">Wool Bouquets</option>
                      <option value="keychains">Keychains</option>
                      <option value="single-stems">Single Stems</option>
                      <option value="charms">Car & Bag Charms</option>
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Price (₹)</label>
                    <input
                      type="number"
                      className="form-control rounded-3"
                      required
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Yarn Type</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    value={newProduct.yarnType}
                    onChange={(e) => setNewProduct({ ...newProduct, yarnType: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Image URL</label>
                  <input
                    type="url"
                    className="form-control rounded-3"
                    required
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Description</label>
                  <textarea
                    rows="2"
                    className="form-control rounded-3"
                    required
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, description: e.target.value })
                    }
                  ></textarea>
                </div>

                <Button type="submit" variant="primary" className="w-100">
                  Add Craft to Catalog
                </Button>
              </form>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h5 className="fw-bold mb-3">Current Catalog ({products.length})</h5>
                <div className="d-flex flex-column gap-2">
                  {products.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex align-items-center justify-content-between border-bottom pb-2"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="rounded-3"
                          style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                        />
                        <div>
                          <div className="fw-semibold small">{item.name}</div>
                          <small className="text-muted text-capitalize">{item.category}</small>
                        </div>
                      </div>
                      <span className="fw-bold floral-text small">₹{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;