import { useState } from 'react';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalVehicles: 0,
    totalUsers: 0,
    totalInquiries: 0,
    featuredVehicles: 0,
  });

  return (
    <div className="min-vh-100 bg-light">
      <div className="container-lg py-4">
        <h1 className="display-5 fw-bold mb-5">⚙️ Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="row g-4 mb-5">
          {/* Total Vehicles */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <small className="text-muted fw-semibold">TOTAL VEHICLES</small>
                <h3 className="h2 fw-bold text-primary mt-2">{stats.totalVehicles}</h3>
              </div>
            </div>
          </div>

          {/* Total Users */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <small className="text-muted fw-semibold">TOTAL USERS</small>
                <h3 className="h2 fw-bold text-success mt-2">{stats.totalUsers}</h3>
              </div>
            </div>
          </div>

          {/* Total Inquiries */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <small className="text-muted fw-semibold">TOTAL INQUIRIES</small>
                <h3 className="h2 fw-bold text-warning mt-2">{stats.totalInquiries}</h3>
              </div>
            </div>
          </div>

          {/* Featured Vehicles */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <small className="text-muted fw-semibold">FEATURED VEHICLES</small>
                <h3 className="h2 fw-bold text-info mt-2">{stats.featuredVehicles}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Features */}
        <div className="card shadow-sm border-0">
          <div className="card-header bg-primary text-white">
            <h5 className="card-title mb-0 fw-bold">📋 Admin Features</h5>
          </div>
          <div className="card-body">
            <div className="row g-4">
              <div className="col-12 col-md-6">
                <ul className="list-unstyled">
                  <li className="mb-3"><span className="text-success fw-bold">✓</span> Manage vehicle inventory</li>
                  <li className="mb-3"><span className="text-success fw-bold">✓</span> Track user inquiries</li>
                  <li><span className="text-success fw-bold">✓</span> Manage user accounts</li>
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <ul className="list-unstyled">
                  <li className="mb-3"><span className="text-success fw-bold">✓</span> Mark vehicles as featured</li>
                  <li className="mb-3"><span className="text-success fw-bold">✓</span> Update vehicle pricing</li>
                  <li><span className="text-success fw-bold">✓</span> View analytics and statistics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
