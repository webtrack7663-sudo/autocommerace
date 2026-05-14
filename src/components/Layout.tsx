import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store';

export function Header() {
  const { user, token, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom sticky-top">
        <div className="container-lg">
          <Link to="/" className="navbar-brand d-flex align-items-center gap-3">
            <div style={{ fontSize: '32px' }}>🚗</div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '2px' }}>Cars4everybody</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Premium Marketplace</div>
            </div>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link to="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/inventory" className="nav-link">Inventory</Link>
              </li>
              {token && (
                <>
                  <li className="nav-item">
                    <Link to="/favorites" className="nav-link">❤️ Favorites</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/orders" className="nav-link">📦 Orders</Link>
                  </li>
                </>
              )}
              <li className="nav-item">
                <Link to="/contact" className="nav-link">Support</Link>
              </li>
              {user?.is_admin && (
                <li className="nav-item">
                  <Link to="/admin" className="nav-link">Admin</Link>
                </li>
              )}
              {token ? (
                <li className="nav-item ms-2 dropdown">
                  <button
                    className="btn btn-primary dropdown-toggle"
                    type="button"
                    id="userMenu"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {user?.first_name || user?.email || 'Account'}
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
                    <li>
                      <Link to="/profile" className="dropdown-item">👤 My Profile</Link>
                    </li>
                    <li>
                      <Link to="/orders" className="dropdown-item">📦 My Orders</Link>
                    </li>
                    <li>
                      <Link to="/favorites" className="dropdown-item">❤️ Favorites</Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        🚪 Logout
                      </button>
                    </li>
                  </ul>
                </li>
              ) : (
                <li className="nav-item ms-2">
                  <Link to="/login" className="btn btn-primary">Sign In</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-light border-top py-5">
      <div className="container-lg">
        <div className="row mb-4">
          {/* Brand Column */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div style={{ fontSize: '24px' }}>🚗</div>
              <h5 className="mb-0">Cars4everybody</h5>
            </div>
            <p className="text-muted small">Premium online automotive marketplace connecting buyers with quality vehicles worldwide.</p>
            <div className="d-flex gap-2">
              <a href="#" className="btn btn-sm btn-light">Facebook</a>
             {/* <a href="#" className="btn btn-sm btn-light">Twitter</a> */}
              <a href="#" className="btn btn-sm btn-light">Instagram</a>
              <a href="#" className="btn btn-sm btn-light">TikTok</a>
            </div>
          </div>

          {/* Discover Column */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h5>Discover</h5>
            <ul className="list-unstyled">
              <li><Link to="/inventory" className="text-decoration-none">Browse All Vehicles</Link></li>
              <li><Link to="/inventory?condition=new" className="text-decoration-none">New Cars</Link></li>
              <li><Link to="/inventory?condition=used" className="text-decoration-none">Used Cars</Link></li>
              <li><Link to="/inventory?condition=certified" className="text-decoration-none">Certified Pre-Owned</Link></li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h5>Support</h5>
            <ul className="list-unstyled">
              <li><Link to="/contact" className="text-decoration-none">Contact Us</Link></li>
              <li><a href="#" className="text-decoration-none">Help Center</a></li>
              <li><a href="#" className="text-decoration-none">FAQ</a></li>
              <li><a href="#" className="text-decoration-none">Shipping Info</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h5>Get In Touch</h5>
            <div className="card mb-2">
              <div className="card-body p-3">
                <small className="text-muted">EMAIL</small>
                <p className="mb-0 fw-bold">info@cars4everybody.com</p>
              </div>
            </div>
            <div className="card mb-2">
              <div className="card-body p-3">
                <small className="text-muted">PHONE</small>
                <p className="mb-0 fw-bold">1-800-CARS-4ALL</p>
              </div>
            </div>
            <div className="card">
              <div className="card-body p-3">
                <small className="text-muted">SUPPORT</small>
                <p className="mb-0 fw-bold">24/7 Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr />

        <div className="row">
          <div className="col-12 col-md-6">
            <p className="text-muted small">© 2026 Cars4everybody Inc. All rights reserved.</p>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <a href="#" className="text-muted text-decoration-none small me-3">Privacy Policy</a>
            <a href="#" className="text-muted text-decoration-none small me-3">Terms of Service</a>
            <a href="#" className="text-muted text-decoration-none small">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
