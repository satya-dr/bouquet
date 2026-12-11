import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Common.css';

const Navbar = ({ cartCount = 0 }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3">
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
              <NavLink className="nav-link fw-medium" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/shop">
                All Bouquets
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/shop?occasion=birthday">
                Birthday
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/shop?occasion=anniversary">
                Anniversary
              </NavLink>
            </li>
          </ul>

          <form className="d-flex me-lg-3 mt-2 mt-lg-0" onSubmit={handleSearch}>
            <div className="input-group input-group-sm">
              <input
                type="text"
                className="form-control rounded-start-pill border-end-0 ps-3"
                placeholder="Search roses, lilies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                className="btn btn-outline-secondary rounded-end-pill border-start-0 pe-3"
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