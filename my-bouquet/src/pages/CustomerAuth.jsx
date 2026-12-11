import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const CustomerAuth = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  const { loginCustomer, registerCustomer } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from || '/profile';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isSignup) {
      const res = registerCustomer(formData);
      if (res.success) {
        navigate(redirectPath);
      } else {
        setError(res.message);
      }
    } else {
      const res = loginCustomer(formData.phone, formData.password);
      if (res.success) {
        navigate(redirectPath);
      } else {
        setError(res.message);
      }
    }
  };

  return (
    <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div
          className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mx-auto"
          style={{ maxWidth: '440px' }}
        >
          <div className="text-center mb-4">
            <h3 className="fw-bold floral-brand mb-1">
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </h3>
            <p className="text-muted small mb-0">
              {isSignup
                ? 'Sign up to save your delivery details & track wool orders'
                : 'Log in to view your MyBouquet orders and saved address'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <div className="mb-3">
                <label className="form-label small fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control rounded-3"
                  placeholder="Enter your name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="mb-3">
              <label className="form-label small fw-semibold">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-control rounded-3"
                placeholder="10-digit mobile number"
                required
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            {isSignup && (
              <div className="mb-3">
                <label className="form-label small fw-semibold">Email (Optional)</label>
                <input
                  type="email"
                  name="email"
                  className="form-control rounded-3"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="mb-3">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control rounded-3"
                placeholder="Enter password"
                required
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {error && <p className="text-danger small mb-3">{error}</p>}

            <Button type="submit" variant="primary" size="lg" className="w-100 mb-3">
              {isSignup ? 'Sign Up' : 'Login'}
            </Button>
          </form>

          <div className="text-center small">
            <span className="text-muted">
              {isSignup ? 'Already have an account? ' : "Don't have an account? "}
            </span>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 floral-text fw-bold text-decoration-none"
              onClick={() => {
                setIsSignup(!isSignup);
                setError('');
              }}
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerAuth;