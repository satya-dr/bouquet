import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const CustomerAuth = () => {
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { loginCustomer, registerCustomer, resetCustomerPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from || '/profile';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setError('');
    setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    if (mode === 'forgot') {
      const res = await resetCustomerPassword({
        phone: formData.phone,
        name: formData.name,
        newPassword: formData.password,
      });
      setLoading(false);

      if (res.success) {
        setSuccessMsg(res.message);
        setFormData((prev) => ({ ...prev, password: '' }));
        setMode('login');
      } else {
        setError(res.message);
      }
      return;
    }

    const res =
      mode === 'signup'
        ? await registerCustomer(formData)
        : await loginCustomer(formData.phone, formData.password);

    setLoading(false);

    if (res.success) {
      navigate(redirectPath);
    } else {
      setError(res.message);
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
              {mode === 'signup'
                ? 'Create Account'
                : mode === 'forgot'
                ? 'Reset Password'
                : 'Welcome Back'}
            </h3>
            <p className="text-muted small mb-0">
              {mode === 'signup'
                ? 'Sign up to save your delivery details & track wool orders'
                : mode === 'forgot'
                ? 'Verify your registered phone number & full name to set a new password'
                : 'Log in to view your MyBouquet orders and saved address'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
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

            {(mode === 'signup' || mode === 'forgot') && (
              <div className="mb-3">
                <label className="form-label small fw-semibold">
                  {mode === 'forgot' ? 'Registered Full Name' : 'Full Name'}
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-control rounded-3"
                  placeholder="Enter your full name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            )}

            {mode === 'signup' && (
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

            <div className="mb-2">
              <label className="form-label small fw-semibold">
                {mode === 'forgot' ? 'New Password' : 'Password'}
              </label>
              <input
                type="password"
                name="password"
                className="form-control rounded-3"
                placeholder={mode === 'forgot' ? 'Create a new password' : 'Enter password'}
                required
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {mode === 'login' && (
              <div className="text-end mb-3">
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 floral-text fw-semibold text-decoration-none"
                  onClick={() => switchMode('forgot')}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {error && <p className="text-danger small mb-3">{error}</p>}
            {successMsg && <p className="text-success small fw-semibold mb-3">{successMsg}</p>}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-100 mt-2 mb-3"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : mode === 'signup'
                ? 'Sign Up'
                : mode === 'forgot'
                ? 'Update Password'
                : 'Login'}
            </Button>
          </form>

          <div className="text-center small">
            {mode === 'forgot' ? (
              <button
                type="button"
                className="btn btn-link btn-sm p-0 floral-text fw-bold text-decoration-none"
                onClick={() => switchMode('login')}
              >
                ← Back to Login
              </button>
            ) : (
              <>
                <span className="text-muted">
                  {mode === 'signup' ? 'Already have an account? ' : "Don't have an account? "}
                </span>
                <button
                  type="button"
                  className="btn btn-link btn-sm p-0 floral-text fw-bold text-decoration-none"
                  onClick={() => switchMode(mode === 'signup' ? 'login' : 'signup')}
                >
                  {mode === 'signup' ? 'Login' : 'Sign Up'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerAuth;