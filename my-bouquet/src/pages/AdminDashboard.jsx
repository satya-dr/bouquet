import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../services/api';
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
  const [categories, setCategories] = useState([]);

  const [newCategory, setNewCategory] = useState({ title: '' });
  const [catImageFile, setCatImageFile] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [addingCategory, setAddingCategory] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    yarnType: '100% Soft Acrylic Wool',
    tag: 'New Arrival',
    description: '',
    customizable: true,
  });
  const [imageFile, setImageFile] = useState(null);
  const [editingProductId, setEditingProductId] = useState(null);
  const [addingProduct, setAddingProduct] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`);
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch {
      // Ignore fetch errors
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/categories`);
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories);
        if (data.categories.length > 0) {
          setNewProduct((prev) => ({
            ...prev,
            category: prev.category || data.categories[0].slug,
          }));
        }
      }
    } catch {
      // Ignore fetch errors
    }
  };

  useEffect(() => {
    const isAuth = sessionStorage.getItem('bouquet_admin_auth') === 'true';
    if (!isAuth) {
      navigate('/admin');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/dashboard-data`);
        const data = await res.json();
        if (data.success) {
          setOrders(data.orders);
          setBulkInquiries(data.bulkInquiries);
        }
      } catch {
        // Ignore fetch errors
      }
    };

    fetchDashboardData();
    fetchProducts();
    fetchCategories();
  }, [navigate]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) =>
          prev.map((o) => (o.orderId === orderId ? { ...o, status: newStatus } : o))
        );
      }
    } catch {
      alert('Failed to update status.');
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm(`Delete order ${orderId} permanently?`)) return;
    try {
      const res = await fetch(`${API_BASE_URL}/admin/orders/${orderId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) => prev.filter((o) => o.orderId !== orderId));
      }
    } catch {
      alert('Failed to delete order.');
    }
  };

  const startEditCategory = (cat) => {
    setEditingCategoryId(cat.id);
    setNewCategory({ title: cat.title });
    setCatImageFile(null);
  };

  const cancelEditCategory = () => {
    setEditingCategoryId(null);
    setNewCategory({ title: '' });
    setCatImageFile(null);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (!editingCategoryId && !catImageFile) {
      alert('Please select a category image.');
      return;
    }

    setAddingCategory(true);
    try {
      const formData = new FormData();
      formData.append('title', newCategory.title);
      if (catImageFile) {
        formData.append('imageFile', catImageFile);
      }

      const url = editingCategoryId
        ? `${API_BASE_URL}/categories/${editingCategoryId}`
        : `${API_BASE_URL}/categories`;
      const method = editingCategoryId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: formData,
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        alert(`Backend returned non-JSON (Status ${res.status}). Make sure node server.js is restarted!`);
        setAddingCategory(false);
        return;
      }

      if (data.success) {
        if (editingCategoryId) {
          setCategories((prev) =>
            prev.map((c) => (c.id === editingCategoryId ? data.category : c))
          );
          fetchProducts();
          alert('Category updated!');
        } else {
          setCategories((prev) => [...prev, data.category]);
          setNewProduct((prev) => ({
            ...prev,
            category: prev.category || data.category.slug,
          }));
          alert('Category saved to MySQL!');
        }
        cancelEditCategory();
        e.target.reset();
      } else {
        alert(data.message || 'Failed to save category.');
      }
    } catch (err) {
      alert(`Network error: ${err.message}. Check if backend port 5000 is running.`);
    } finally {
      setAddingCategory(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/categories/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setCategories((prev) => prev.filter((c) => c.id !== id));
        if (editingCategoryId === id) cancelEditCategory();
      }
    } catch {
      alert('Failed to delete category.');
    }
  };

  const startEditProduct = (item) => {
    setEditingProductId(item.id);
    setNewProduct({
      name: item.name,
      category: item.category,
      price: item.price,
      yarnType: item.yarnType || '100% Soft Acrylic Wool',
      tag: item.tag || '',
      description: item.description || '',
      customizable: Boolean(item.customizable),
    });
    setImageFile(null);
  };

  const cancelEditProduct = () => {
    setEditingProductId(null);
    setNewProduct({
      name: '',
      category: categories[0]?.slug || '',
      price: '',
      yarnType: '100% Soft Acrylic Wool',
      tag: 'New Arrival',
      description: '',
      customizable: true,
    });
    setImageFile(null);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!editingProductId && !imageFile) {
      alert('Please select a product image file.');
      return;
    }

    setAddingProduct(true);
    try {
      const formData = new FormData();
      formData.append('name', newProduct.name);
      formData.append('category', newProduct.category || 'bouquets');
      formData.append('price', newProduct.price);
      formData.append('yarnType', newProduct.yarnType);
      formData.append('tag', newProduct.tag);
      formData.append('description', newProduct.description);
      formData.append('customizable', String(newProduct.customizable));
      if (imageFile) {
        formData.append('imageFile', imageFile);
      }

      const url = editingProductId
        ? `${API_BASE_URL}/products/${editingProductId}`
        : `${API_BASE_URL}/products`;
      const method = editingProductId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: formData,
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        alert(`404 on URL: ${url} | Response: ${text.slice(0, 120)}`);
        setAddingCategory(false);
        return;
      }

      if (data.success) {
        if (editingProductId) {
          setProducts((prev) =>
            prev.map((p) => (p.id === editingProductId ? data.product : p))
          );
          alert('Product updated in MySQL!');
        } else {
          setProducts((prev) => [data.product, ...prev]);
          alert('Product & image saved to MySQL database!');
        }
        cancelEditProduct();
        e.target.reset();
      } else {
        alert(data.message || 'Failed to save product.');
      }
    } catch (err) {
      alert(`Network error: ${err.message}. Check if backend port 5000 is running.`);
    } finally {
      setAddingProduct(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product from database?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        if (editingProductId === id) cancelEditProduct();
      }
    } catch {
      alert('Failed to delete product.');
    }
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
            <p className="text-muted small mb-0">
              Manage MyBouquet MySQL orders, categories, and handmade crafts
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-6 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <span className="text-muted small">Total Orders</span>
              <h4 className="fw-bold mb-0">{orders.length}</h4>
            </div>
          </div>
          <div className="col-6 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <span className="text-muted small">Total Revenue</span>
              <h4 className="fw-bold floral-text mb-0">₹{totalRevenue}</h4>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <span className="text-muted small">Database Products</span>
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
                activeTab === 'categories' ? 'btn-floral-primary text-white' : 'bg-white text-dark'
              }`}
              onClick={() => setActiveTab('categories')}
            >
              Categories ({categories.length})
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
              Products & Upload ({products.length})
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
                            {order.customer.address}, {order.customer.city} ({order.customer.pincode})
                          </div>
                        </td>
                        <td>
                          {order.items.map((item, idx) => (
                            <div key={idx}>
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
                          <div className="d-flex align-items-center gap-2">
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
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger rounded-pill px-2"
                              onClick={() => handleDeleteOrder(order.orderId)}
                            >
                              Delete
                            </button>
                          </div>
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

        {activeTab === 'categories' && (
          <div className="row g-4">
            <div className="col-lg-5">
              <form
                onSubmit={handleSaveCategory}
                className="card border-0 shadow-sm rounded-4 p-4"
              >
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">
                    {editingCategoryId ? 'Edit Category' : 'Add New Category'}
                  </h5>
                  {editingCategoryId && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                      onClick={cancelEditCategory}
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Category Name</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    placeholder="e.g. Wool Bouquets"
                    required
                    value={newCategory.title}
                    onChange={(e) => setNewCategory({ title: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">
                    {editingCategoryId
                      ? 'Replace Cover Image (Optional)'
                      : 'Category Cover Image'}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control rounded-3"
                    required={!editingCategoryId}
                    onChange={(e) => setCatImageFile(e.target.files[0])}
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-100"
                  disabled={addingCategory}
                >
                  {addingCategory
                    ? 'Saving...'
                    : editingCategoryId
                    ? 'Update Category'
                    : 'Add Category to MySQL'}
                </Button>
              </form>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h5 className="fw-bold mb-3">Your Categories ({categories.length})</h5>
                {categories.length === 0 ? (
                  <p className="text-muted small mb-0">
                    No categories added yet. Create your first category on the left!
                  </p>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="d-flex align-items-center justify-content-between border-bottom pb-2 gap-2"
                      >
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={cat.image}
                            alt={cat.title}
                            className="rounded-3"
                            style={{ width: '54px', height: '54px', objectFit: 'cover' }}
                          />
                          <div>
                            <div className="fw-semibold small">{cat.title}</div>
                            <small className="text-muted">Slug: {cat.slug}</small>
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary rounded-pill px-3"
                            onClick={() => startEditCategory(cat)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger rounded-pill px-3"
                            onClick={() => handleDeleteCategory(cat.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="row g-4">
            <div className="col-lg-5">
              <form
                onSubmit={handleSaveProduct}
                className="card border-0 shadow-sm rounded-4 p-4"
              >
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">
                    {editingProductId ? 'Edit Craft' : 'Add New Craft to Database'}
                  </h5>
                  {editingProductId && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                      onClick={cancelEditProduct}
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Craft Name</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    placeholder="e.g. Handmade Rose Wool Bouquet"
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
                      required
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    >
                      {categories.length === 0 ? (
                        <option value="bouquets">Add a category first</option>
                      ) : (
                        categories.map((cat) => (
                          <option key={cat.id} value={cat.slug}>
                            {cat.title}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Price (₹)</label>
                    <input
                      type="number"
                      className="form-control rounded-3"
                      placeholder="499"
                      required
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">
                    {editingProductId
                      ? 'Replace Product Image (Optional)'
                      : 'Upload Product Image'}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control rounded-3"
                    required={!editingProductId}
                    onChange={(e) => setImageFile(e.target.files[0])}
                  />
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Yarn Type</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={newProduct.yarnType}
                      onChange={(e) => setNewProduct({ ...newProduct, yarnType: e.target.value })}
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Badge Tag</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      placeholder="Bestseller / New"
                      value={newProduct.tag}
                      onChange={(e) => setNewProduct({ ...newProduct, tag: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Description</label>
                  <textarea
                    rows="2"
                    className="form-control rounded-3"
                    placeholder="Short description of the handmade item..."
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, description: e.target.value })
                    }
                  ></textarea>
                </div>

                <div className="form-check mb-3">
                  <input
                    id="customCheck"
                    type="checkbox"
                    className="form-check-input"
                    checked={newProduct.customizable}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, customizable: e.target.checked })
                    }
                  />
                  <label htmlFor="customCheck" className="form-check-label small">
                    Allow Yarn Color & Gift Note Customization
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-100"
                  disabled={addingProduct || categories.length === 0}
                >
                  {addingProduct
                    ? 'Saving...'
                    : editingProductId
                    ? 'Update Product'
                    : 'Save Product to MySQL'}
                </Button>
              </form>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h5 className="fw-bold mb-3">MySQL Products ({products.length})</h5>
                {products.length === 0 ? (
                  <p className="text-muted small mb-0">
                    No products in database yet. Upload your first item on the left!
                  </p>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {products.map((item) => (
                      <div
                        key={item.id}
                        className="d-flex align-items-center justify-content-between border-bottom pb-2 gap-2"
                      >
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="rounded-3"
                            style={{ width: '54px', height: '54px', objectFit: 'cover' }}
                          />
                          <div>
                            <div className="fw-semibold small">{item.name}</div>
                            <small className="text-muted text-capitalize">
                              {item.category} • ₹{item.price}
                            </small>
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary rounded-pill px-3"
                            onClick={() => startEditProduct(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger rounded-pill px-3"
                            onClick={() => handleDeleteProduct(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;