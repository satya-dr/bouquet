import React from 'react';
import { Link } from 'react-router-dom';
import './Common.css';

const Footer = () => {
  return (
    <footer className="bg-light text-dark pt-5 pb-3 border-top mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold floral-brand mb-3">MyBouquet</h5>
            <p className="text-muted small">
              Handcrafted fresh flower bouquets delivered right to your doorstep. Same-day and midnight delivery available for every special occasion.
            </p>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link to="/" className="text-decoration-none text-muted footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-decoration-none text-muted footer-link">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-decoration-none text-muted footer-link">
                  My Cart
                </Link>
              </li>
              <li>
  <Link to="/track-order" className="text-decoration-none text-muted footer-link">
    Track Order
  </Link>
</li>
<li>
  <Link to="/bulk-orders" className="text-decoration-none text-muted footer-link">
    Bulk & Return Gifts
  </Link>
</li>
<li>
  <Link to="/admin" className="text-decoration-none text-muted footer-link">
    Seller Admin
  </Link>
</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">Occasions</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link to="/shop?occasion=birthday" className="text-decoration-none text-muted footer-link">
                  Birthday Flowers
                </Link>
              </li>
              <li>
                <Link to="/shop?occasion=anniversary" className="text-decoration-none text-muted footer-link">
                  Anniversary Specials
                </Link>
              </li>
              <li>
                <Link to="/shop?occasion=wedding" className="text-decoration-none text-muted footer-link">
                  Wedding Bouquets
                </Link>
              </li>
              
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">Customer Support</h6>
            <ul className="list-unstyled small text-muted d-flex flex-column gap-2">
              <li>Delivery Hours: 8:00 AM – 11:59 PM</li>
              <li>Support: +91 9733091268</li>
              <li>Email: satyajit19599@gmail.com</li>
            </ul>
          </div>
        </div>

        <hr className="my-4 text-muted" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center small text-muted">
          <p className="mb-2 mb-sm-0">© {new Date().getFullYear()} MyBouquet. All rights reserved.</p>
          <div className="d-flex gap-3">
            <Link to="/privacy" className="text-decoration-none text-muted footer-link">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-decoration-none text-muted footer-link">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;