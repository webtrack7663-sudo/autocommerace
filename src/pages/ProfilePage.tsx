import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '@/services/api';
import { useAuthStore } from '@/store';

export function ProfilePage() {
  const { user, token, logout } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone: user.phone || '',
        password: '',
        confirmPassword: '',
      });
    } else {
      // Fetch user data
      const fetchUser = async () => {
        try {
          const response = await userService.getCurrentUser();
          const userData = response.data;
          setFormData({
            first_name: userData.first_name || '',
            last_name: userData.last_name || '',
            email: userData.email || '',
            phone: userData.phone || '',
            password: '',
            confirmPassword: '',
          });
        } catch (error) {
          console.error('Failed to fetch user:', error);
        }
      };
      fetchUser();
    }
  }, [token, user, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // If password is provided, check if it matches confirm password
    if (formData.password && formData.password !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    if (formData.password && formData.password.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    setLoading(true);
    try {
      const updateData: any = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone: formData.phone,
      };

      // Only include password if it's provided
      if (formData.password) {
        updateData.password = formData.password;
      }

      await userService.updateProfile(updateData);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      
      // Clear password fields after successful update
      setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
    } catch (error: any) {
      console.error('Failed to update profile:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.detail || 'Failed to update profile. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!token) {
    return null;
  }

  return (
    <div>
      {/* Header Section */}
      <section className="bg-primary text-white py-5">
        <div className="container-lg">
          <h1 className="display-5 fw-bold mb-2">👤 My Profile</h1>
          <p className="lead">Manage your account settings and preferences</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-lg py-5">
        {message && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'danger'} alert-dismissible fade show mb-4`}>
            {message.text}
            <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
          </div>
        )}

        <div className="row g-4">
          {/* Profile Form */}
          <div className="col-12 col-lg-8">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h3 className="mb-0">Profile Information</h3>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-bold">First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="John"
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-bold">Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="Doe"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="(555) 000-0000"
                      />
                    </div>
                    <div className="col-12">
                      <hr />
                      <h5 className="mb-3">Change Password</h5>
                      <p className="text-muted small">Leave blank if you don't want to change your password</p>
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-bold">New Password</label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="Enter new password"
                        minLength={6}
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-bold">Confirm Password</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="Confirm new password"
                        minLength={6}
                      />
                    </div>
                  </div>
                  <div className="mt-4 d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Updating...
                        </>
                      ) : (
                        'Update Profile'
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm mb-3">
              <div className="card-header bg-info text-white">
                <h5 className="mb-0">Quick Actions</h5>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  <a href="/orders" className="btn btn-outline-primary">
                    📦 My Orders
                  </a>
                  <a href="/favorites" className="btn btn-outline-danger">
                    ❤️ My Favorites
                  </a>
                  {user?.is_admin && (
                    <a href="/admin" className="btn btn-outline-success">
                      🔧 Admin Panel
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="card shadow-sm">
              <div className="card-header bg-secondary text-white">
                <h5 className="mb-0">Account Info</h5>
              </div>
              <div className="card-body">
                <p className="mb-2">
                  <strong>Account Type:</strong>{' '}
                  <span className="badge bg-primary">
                    {user?.is_admin ? 'Admin' : 'User'}
                  </span>
                </p>
                <p className="mb-2">
                  <strong>Status:</strong>{' '}
                  <span className={`badge ${user?.is_active ? 'bg-success' : 'bg-danger'}`}>
                    {user?.is_active ? 'Active' : 'Inactive'}
                  </span>
                </p>
                {user?.created_at && (
                  <p className="mb-0 text-muted small">
                    Member since: {new Date(user.created_at).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

