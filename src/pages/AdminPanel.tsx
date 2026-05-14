import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vehicleService, adminService, purchaseService } from '@/services/api';
import { Vehicle } from '@/types';
import { useAuthStore } from '@/store';
import { formatPrice } from '@/utils/formatters';

interface Purchase {
  id: number;
  vehicle_id: number;
  customer_name: string;
  customer_email: string;
  purchase_price: number;
  order_status: string;
  created_at: string;
}

interface SalesReport {
  total_sales: number;
  total_revenue: number;
  order_status: { pending: number; processing: number; shipped: number; delivered: number };
  weekly_sales: number;
}

interface DashboardStats {
  total_vehicles: number;
  available_vehicles: number;
  featured_vehicles: number;
  total_users: number;
  total_inquiries: number;
  pending_inquiries: number;
  total_favorites: number;
  total_purchases: number;
  total_revenue: number;
}

interface Inquiry {
  id: number;
  user_id: number;
  vehicle_id: number | null;
  message: string;
  status: string;
  created_at: string;
  user?: any;
  vehicle?: Vehicle;
}

export function AdminPanel() {
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [salesReport, setSalesReport] = useState<SalesReport | null>(null);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const { user, token } = useAuthStore();
  const navigate = useNavigate();

  const [vehicleForm, setVehicleForm] = useState({
    year: new Date().getFullYear(),
    make: '',
    model: '',
    trim: '',
    vin: '',
    stock_number: '',
    price: '',
    mileage: '',
    condition: 'used',
    body_type: '',
    color: '',
    interior_color: '',
    transmission: '',
    engine: '',
    fuel_type: '',
    drivetrain: '',
    mpg_city: '',
    mpg_highway: '',
    description: '',
    features: '',
    image_urls: '',
    is_featured: false,
    is_available: true,
  });

  useEffect(() => {
    if (token && user?.is_admin) {
      setIsAuthenticated(true);
      loadDashboardData();
    }
  }, [token, user]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'admin123') {
      setIsAuthenticated(true);
      setAdminPassword('');
      loadDashboardData();
    } else {
      alert('Invalid password');
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch dashboard stats
      try {
        const statsRes = await adminService.getDashboardStats();
        setDashboardStats(statsRes.data);
      } catch (err) {
        console.log('Dashboard stats not available');
      }

      // Fetch vehicles
      try {
        const vehiclesRes = await adminService.getAllVehicles();
        const vehiclesList = Array.isArray(vehiclesRes.data) ? vehiclesRes.data : [];
        setVehicles(vehiclesList);
      } catch (err) {
        const vehiclesRes = await vehicleService.getVehicles();
        const vehiclesList = Array.isArray(vehiclesRes.data) ? vehiclesRes.data : [];
        setVehicles(vehiclesList);
      }

      // Fetch purchases
      try {
        const purchasesRes = await purchaseService.getPurchases();
        const purchasesData = Array.isArray(purchasesRes.data) ? purchasesRes.data : [];
        setPurchases(purchasesData);
      } catch (err) {
        console.log('Purchases not available yet');
      }

      // Fetch inquiries - fetch with higher limit to get all inquiries
      try {
        const inquiriesRes = await adminService.getAllInquiries(0, 1000); // Get up to 1000 inquiries
        const inquiriesData = Array.isArray(inquiriesRes.data) ? inquiriesRes.data : [];
        setInquiries(inquiriesData);
      } catch (err) {
        console.log('Inquiries not available yet');
      }

      // Fetch sales report
      try {
        const reportRes = await purchaseService.getSalesSummary();
        setSalesReport(reportRes.data);
      } catch (err) {
        console.log('Reports not available yet');
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate('/');
  };

  const updatePurchaseStatus = async (purchaseId: number, newStatus: string) => {
    try {
      await purchaseService.updatePurchase(purchaseId, { order_status: newStatus });
      loadDashboardData();
    } catch (error) {
      console.error('Failed to update purchase:', error);
      alert('Failed to update purchase status');
    }
  };

  const updateInquiryStatus = async (inquiryId: number, newStatus: string) => {
    try {
      await adminService.updateInquiryStatus(inquiryId, newStatus);
      loadDashboardData();
    } catch (error) {
      console.error('Failed to update inquiry:', error);
      alert('Failed to update inquiry status');
    }
  };

  const handleVehicleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const vehicleData = {
        ...vehicleForm,
        price: parseFloat(vehicleForm.price),
        mileage: vehicleForm.mileage ? parseInt(vehicleForm.mileage) : null,
        mpg_city: vehicleForm.mpg_city ? parseFloat(vehicleForm.mpg_city) : null,
        mpg_highway: vehicleForm.mpg_highway ? parseFloat(vehicleForm.mpg_highway) : null,
      };

      if (editingVehicle) {
        await vehicleService.updateVehicle(editingVehicle.id, vehicleData);
      } else {
        await vehicleService.createVehicle(vehicleData);
      }

      setShowVehicleForm(false);
      setEditingVehicle(null);
      resetVehicleForm();
      loadDashboardData();
      alert(editingVehicle ? 'Vehicle updated successfully!' : 'Vehicle created successfully!');
    } catch (error: any) {
      console.error('Failed to save vehicle:', error);
      alert(error.response?.data?.detail || 'Failed to save vehicle');
    }
  };

  const handleEditVehicle = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setVehicleForm({
      year: vehicle.year,
      make: vehicle.make,
      model: vehicle.model,
      trim: vehicle.trim || '',
      vin: vehicle.vin,
      stock_number: vehicle.stock_number,
      price: vehicle.price.toString(),
      mileage: vehicle.mileage?.toString() || '',
      condition: vehicle.condition,
      body_type: vehicle.body_type || '',
      color: vehicle.color || '',
      interior_color: vehicle.interior_color || '',
      transmission: vehicle.transmission || '',
      engine: vehicle.engine || '',
      fuel_type: vehicle.fuel_type || '',
      drivetrain: vehicle.drivetrain || '',
      mpg_city: vehicle.mpg_city?.toString() || '',
      mpg_highway: vehicle.mpg_highway?.toString() || '',
      description: vehicle.description || '',
      features: vehicle.features || '',
      image_urls: vehicle.image_urls || '',
      is_featured: vehicle.is_featured,
      is_available: vehicle.is_available,
    });
    setShowVehicleForm(true);
  };

  const handleDeleteVehicle = async (vehicleId: number) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) {
      return;
    }

    try {
      await vehicleService.deleteVehicle(vehicleId);
      loadDashboardData();
      alert('Vehicle deleted successfully!');
    } catch (error: any) {
      console.error('Failed to delete vehicle:', error);
      alert(error.response?.data?.detail || 'Failed to delete vehicle');
    }
  };

  const resetVehicleForm = () => {
    setVehicleForm({
      year: new Date().getFullYear(),
      make: '',
      model: '',
      trim: '',
      vin: '',
      stock_number: '',
      price: '',
      mileage: '',
      condition: 'used',
      body_type: '',
      color: '',
      interior_color: '',
      transmission: '',
      engine: '',
      fuel_type: '',
      drivetrain: '',
      mpg_city: '',
      mpg_highway: '',
      description: '',
      features: '',
      image_urls: '',
      is_featured: false,
      is_available: true,
    });
  };

  if (!isAuthenticated && !user?.is_admin) {
    return (
      <div className="min-h-screen bg-light d-flex align-items-center justify-content-center py-5">
        <div className="card shadow-lg" style={{ maxWidth: '400px', width: '100%' }}>
          <div className="card-header bg-primary text-white">
            <h3 className="card-title mb-0 text-center">Admin Dashboard</h3>
            <p className="text-center mb-0 small">Secure Access Required</p>
          </div>
          <div className="card-body">
            <form onSubmit={handleAdminLogin}>
              <div className="mb-3">
                <label className="form-label fw-bold">Password</label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="form-control"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100 fw-bold">
                Login
              </button>
            </form>
            <p className="text-center text-muted small mt-3 mb-0">Demo password: admin123</p>
            <p className="text-center mt-2">
              <a href="/login" className="text-decoration-none">Or login with admin account</a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light">
      {/* Header */}
      <div className="bg-primary text-white shadow">
        <div className="container-lg">
          <div className="d-flex justify-content-between align-items-center py-3">
            <h2 className="mb-0">📊 Admin Dashboard</h2>
            <button onClick={handleLogout} className="btn btn-danger">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container-lg py-4">
        {/* Tabs */}
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📈 Overview
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'vehicles' ? 'active' : ''}`}
              onClick={() => setActiveTab('vehicles')}
            >
              🚗 Vehicles ({vehicles.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'purchases' ? 'active' : ''}`}
              onClick={() => setActiveTab('purchases')}
            >
              🛒 Purchases ({purchases.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'inquiries' ? 'active' : ''}`}
              onClick={() => setActiveTab('inquiries')}
            >
              📧 Inquiries ({inquiries.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => setActiveTab('reports')}
            >
              📊 Reports
            </button>
          </li>
        </ul>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            <div className="row g-4 mb-4">
              <div className="col-12 col-md-6 col-lg-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <p className="text-muted small mb-2">Total Vehicles</p>
                    <h2 className="text-primary mb-0">{dashboardStats?.total_vehicles || vehicles.length}</h2>
                    <small className="text-muted">{dashboardStats?.available_vehicles || 0} available</small>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <p className="text-muted small mb-2">Total Sales</p>
                    <h2 className="text-success mb-0">{dashboardStats?.total_purchases || salesReport?.total_sales || 0}</h2>
                    <small className="text-muted">{salesReport?.weekly_sales || 0} this week</small>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <p className="text-muted small mb-2">Total Revenue</p>
                    <h2 className="text-info mb-0">${(dashboardStats?.total_revenue || salesReport?.total_revenue || 0).toLocaleString()}</h2>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <p className="text-muted small mb-2">Total Users</p>
                    <h2 className="text-warning mb-0">{dashboardStats?.total_users || 0}</h2>
                    <small className="text-muted">{dashboardStats?.pending_inquiries || 0} pending inquiries</small>
                  </div>
                </div>
              </div>
            </div>
            {loading && (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Vehicles Tab */}
        {activeTab === 'vehicles' && (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Vehicle Management</h4>
              <button
                className="btn btn-primary"
                onClick={() => {
                  resetVehicleForm();
                  setEditingVehicle(null);
                  setShowVehicleForm(true);
                }}
              >
                ➕ Add New Vehicle
              </button>
            </div>

            {showVehicleForm && (
              <div className="card shadow-sm mb-4">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleVehicleFormSubmit}>
                    <div className="row g-3">
                      <div className="col-12 col-md-3">
                        <label className="form-label fw-bold">Year *</label>
                        <input
                          type="number"
                          className="form-control"
                          value={vehicleForm.year}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, year: parseInt(e.target.value) })}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-3">
                        <label className="form-label fw-bold">Make *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.make}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, make: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-3">
                        <label className="form-label fw-bold">Model *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.model}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, model: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-3">
                        <label className="form-label fw-bold">Trim</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.trim}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, trim: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">VIN *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.vin}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, vin: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">Stock Number *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.stock_number}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, stock_number: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">Price *</label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-control"
                          value={vehicleForm.price}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, price: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">Mileage</label>
                        <input
                          type="number"
                          className="form-control"
                          value={vehicleForm.mileage}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, mileage: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">Condition *</label>
                        <select
                          className="form-select"
                          value={vehicleForm.condition}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, condition: e.target.value })}
                          required
                        >
                          <option value="new">New</option>
                          <option value="used">Used</option>
                          <option value="certified">Certified Pre-Owned</option>
                        </select>
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">Color</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.color}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, color: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">Interior Color</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.interior_color}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, interior_color: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">Transmission</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.transmission}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, transmission: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">Engine</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.engine}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, engine: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">Fuel Type</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.fuel_type}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, fuel_type: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-12">
                        <label className="form-label fw-bold">Description</label>
                        <textarea
                          className="form-control"
                          rows={3}
                          value={vehicleForm.description}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, description: e.target.value })}
                        />
                      </div>
                      <div className="col-12 col-md-12">
                        <label className="form-label fw-bold">Features (comma-separated)</label>
                        <input
                          type="text"
                          className="form-control"
                          value={vehicleForm.features}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, features: e.target.value })}
                          placeholder="Bluetooth, Backup Camera, Navigation..."
                        />
                      </div>
                      <div className="col-12 col-md-12">
                        <label className="form-label fw-bold">Image URL</label>
                        <input
                          type="url"
                          className="form-control"
                          value={vehicleForm.image_urls}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, image_urls: e.target.value })}
                          placeholder="https://example.com/image.jpg"
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={vehicleForm.is_featured}
                            onChange={(e) => setVehicleForm({ ...vehicleForm, is_featured: e.target.checked })}
                          />
                          <label className="form-check-label fw-bold">Featured Vehicle</label>
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={vehicleForm.is_available}
                            onChange={(e) => setVehicleForm({ ...vehicleForm, is_available: e.target.checked })}
                          />
                          <label className="form-check-label fw-bold">Available</label>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 d-flex gap-2">
                      <button type="submit" className="btn btn-primary">
                        {editingVehicle ? 'Update Vehicle' : 'Create Vehicle'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          setShowVehicleForm(false);
                          setEditingVehicle(null);
                          resetVehicleForm();
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div className="card shadow-sm">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Vehicle</th>
                        <th>Price</th>
                        <th>Mileage</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles.map((vehicle) => (
                        <tr key={vehicle.id}>
                          <td>
                            <div className="fw-bold">{vehicle.year} {vehicle.make} {vehicle.model}</div>
                            <small className="text-muted">{vehicle.stock_number}</small>
                          </td>
                          <td className="fw-semibold">{formatPrice(vehicle.price)}</td>
                          <td>{vehicle.mileage?.toLocaleString() || 'N/A'} mi</td>
                          <td>
                            <span className={`badge ${vehicle.is_available ? 'bg-success' : 'bg-danger'}`}>
                              {vehicle.is_available ? 'Available' : 'Sold'}
                            </span>
                          </td>
                          <td>
                            <div className="btn-group btn-group-sm">
                              <button
                                className="btn btn-outline-primary"
                                onClick={() => handleEditVehicle(vehicle)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-outline-danger"
                                onClick={() => handleDeleteVehicle(vehicle.id)}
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
              </div>
            </div>
          </div>
        )}

        {/* Purchases Tab */}
        {activeTab === 'purchases' && (
          <div className="card shadow-sm">
            <div className="card-body p-0">
              {purchases.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {purchases.map((purchase) => (
                        <tr key={purchase.id}>
                          <td>
                            <div className="fw-bold">{purchase.customer_name}</div>
                            <small className="text-muted">{purchase.customer_email}</small>
                          </td>
                          <td className="fw-semibold">{formatPrice(purchase.purchase_price)}</td>
                          <td>
                            <select
                              className="form-select form-select-sm"
                              value={purchase.order_status}
                              onChange={(e) => updatePurchaseStatus(purchase.id, e.target.value)}
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                            </select>
                          </td>
                          <td className="small text-muted">
                            {new Date(purchase.created_at).toLocaleDateString()}
                          </td>
                          <td>
                            <button 
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => {
                                // Show purchase details in a modal or alert
                                const purchaseDetails = `
Purchase ID: ${purchase.id}
Customer: ${purchase.customer_name}
Email: ${purchase.customer_email}
Amount: ${formatPrice(purchase.purchase_price)}
Status: ${purchase.order_status}
Date: ${new Date(purchase.created_at).toLocaleString()}
                                `.trim();
                                alert(purchaseDetails);
                              }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-5 text-muted">No purchases yet</div>
              )}
            </div>
          </div>
        )}

        {/* Inquiries Tab */}
        {activeTab === 'inquiries' && (
          <div className="card shadow-sm">
            <div className="card-body p-0">
              {inquiries.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>User</th>
                        <th>Vehicle</th>
                        <th>Message</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.map((inquiry) => (
                        <tr key={inquiry.id}>
                          <td>
                            {inquiry.user ? (
                              <>
                                <div className="fw-bold">{inquiry.user.first_name} {inquiry.user.last_name}</div>
                                <small className="text-muted">{inquiry.user.email}</small>
                              </>
                            ) : (
                              <span className="text-muted">N/A</span>
                            )}
                          </td>
                          <td>
                            {inquiry.vehicle ? (
                              `${inquiry.vehicle.year} ${inquiry.vehicle.make} ${inquiry.vehicle.model}`
                            ) : (
                              <span className="text-muted">General Inquiry</span>
                            )}
                          </td>
                          <td>
                            <small className="text-muted">{inquiry.message?.substring(0, 50)}...</small>
                          </td>
                          <td>
                            <select
                              className="form-select form-select-sm"
                              value={inquiry.status}
                              onChange={(e) => updateInquiryStatus(inquiry.id, e.target.value)}
                            >
                              <option value="pending">Pending</option>
                              <option value="responded">Responded</option>
                              <option value="closed">Closed</option>
                            </select>
                          </td>
                          <td className="small text-muted">
                            {new Date(inquiry.created_at).toLocaleDateString()}
                          </td>
                          <td>
                            <button 
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => {
                                // Show inquiry details in a modal or alert
                                const inquiryDetails = `
Inquiry ID: ${inquiry.id}
User: ${inquiry.user ? `${inquiry.user.first_name} ${inquiry.user.last_name}` : 'N/A'}
Email: ${inquiry.user?.email || (inquiry as any).email || 'N/A'}
Phone: ${inquiry.user?.phone || (inquiry as any).phone || 'N/A'}
Vehicle: ${inquiry.vehicle ? `${inquiry.vehicle.year} ${inquiry.vehicle.make} ${inquiry.vehicle.model}` : 'General Inquiry'}
Status: ${inquiry.status}
Date: ${new Date(inquiry.created_at).toLocaleString()}
Message: ${inquiry.message?.substring(0, 200)}${inquiry.message && inquiry.message.length > 200 ? '...' : ''}
                                `.trim();
                                alert(inquiryDetails);
                              }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-5 text-muted">No inquiries yet</div>
              )}
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && salesReport && (
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">Sales By Status</h5>
                </div>
                <div className="card-body">
                  <ul className="list-unstyled mb-0">
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span>Pending</span>
                      <span className="fw-bold">{salesReport.order_status.pending}</span>
                    </li>
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span>Processing</span>
                      <span className="fw-bold">{salesReport.order_status.processing}</span>
                    </li>
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span>Shipped</span>
                      <span className="fw-bold">{salesReport.order_status.shipped}</span>
                    </li>
                    <li className="d-flex justify-content-between py-2">
                      <span>Delivered</span>
                      <span className="fw-bold">{salesReport.order_status.delivered}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="card shadow-sm">
                <div className="card-header bg-success text-white">
                  <h5 className="mb-0">Revenue Overview</h5>
                </div>
                <div className="card-body">
                  <ul className="list-unstyled mb-0">
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span>Total Sales</span>
                      <span className="fw-bold">{salesReport.total_sales}</span>
                    </li>
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span>Total Revenue</span>
                      <span className="fw-bold text-success">${salesReport.total_revenue.toLocaleString()}</span>
                    </li>
                    <li className="d-flex justify-content-between py-2 border-bottom">
                      <span>Avg Sale Value</span>
                      <span className="fw-bold">${(salesReport.total_revenue / (salesReport.total_sales || 1)).toLocaleString()}</span>
                    </li>
                    <li className="d-flex justify-content-between py-2">
                      <span>This Week</span>
                      <span className="fw-bold text-primary">{salesReport.weekly_sales}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
