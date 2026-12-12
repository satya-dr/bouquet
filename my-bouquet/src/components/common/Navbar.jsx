import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Common.css';

const Navbar = ({ cartCount = 0 }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const { customer } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const isNavActive = (path, category = null) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    if (location.pathname !== path) {
      return false;
    }
    const currentCategory = new URLSearchParams(location.search).get('category');
    return currentCategory === category;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top glass-navbar py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4 floral-brand" to="/">
          MyBouquet
        </Link>

        <div className="d-flex align-items-center order-lg-3 gap-3">
          <Link to="/cart" className="position-relative text-dark text-decoration-none fs-5">
            🛒
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill floral-badge">
                {cartCount}
              </span>
            )}
          </Link>

          {customer ? (
            <Link
              to="/profile"
              className="btn btn-sm btn-floral-outline rounded-pill px-3 fw-semibold"
            >
              Hi, {customer.name.split(' ')[0]}
            </Link>
          ) : (
            <Link
              to="/login"
              className="btn btn-sm btn-floral-primary rounded-pill px-3 fw-semibold"
            >
              Login
            </Link>
          )}

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className="collapse navbar-collapse order-lg-2" id="mainNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <Link
                className={`nav-link fw-medium ${isNavActive('/') ? 'active' : ''}`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link fw-medium ${isNavActive('/shop', null) ? 'active' : ''}`}
                to="/shop"
              >
                All Crafts
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link fw-medium ${isNavActive('/shop', 'bouquets') ? 'active' : ''}`}
                to="/shop?category=bouquets"
              >
                Wool Bouquets
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link fw-medium ${isNavActive('/shop', 'keychains') ? 'active' : ''}`}
                to="/shop?category=keychains"
              >
                Keychains
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link fw-medium ${isNavActive('/shop', 'single-stems') ? 'active' : ''}`}
                to="/shop?category=single-stems"
              >
                Single Stems
              </Link>
            </li>
          </ul>

          <form className="d-flex me-lg-3 mt-2 mt-lg-0" onSubmit={handleSearch}>
            <div className="input-group input-group-sm">
              <input
                type="text"
                className="form-control rounded-start-pill border-end-0 ps-3 bg-white bg-opacity-75"
                placeholder="Search wool roses, keychains..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                className="btn btn-outline-secondary rounded-end-pill border-start-0 pe-3 bg-white bg-opacity-75"
                type="submit"
              >
                🔍
              </button>
            </div>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;