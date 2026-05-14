import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '@/services/api';
import { useAuthStore } from '@/store';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login(email, password);
      const { access_token, user } = response.data;
      login(user, access_token);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light d-flex align-items-center justify-content-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            {/* Header Section */}
            <div className="text-center mb-4">
              <h1 className="display-4 fw-bold text-primary mb-2">Welcome Back</h1>
              <p className="lead text-muted">Sign in to your account</p>
            </div>

            {/* Login Card */}
            <div className="card shadow-lg border-0">
              <div className="card-header bg-primary text-white">
                <h3 className="mb-0 text-center">🔐 Sign In</h3>
              </div>
              <div className="card-body p-4">
                {/* Error Message */}
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <strong>⚠️ Error:</strong> {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  {/* Email Input */}
                  <div className="mb-3">
                    <label className="form-label fw-bold">
                      <span className="me-2">📧</span> Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  {/* Password Input */}
                  <div className="mb-3">
                    <label className="form-label fw-bold">
                      <span className="me-2">🔐</span> Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="rememberMe" />
                      <label className="form-check-label" htmlFor="rememberMe">
                        Remember me
                      </label>
                    </div>
                    <a href="#" className="text-decoration-none">Forgot password?</a>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary btn-lg w-100 fw-bold"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Signing In...
                      </>
                    ) : (
                      <>
                        <span className="me-2">🚀</span> Sign In
                      </>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="my-4">
                  <hr />
                  <div className="text-center">
                    <span className="bg-white px-3 text-muted">OR</span>
                  </div>
                </div>

                {/* Social Login Options */}
                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <button className="btn btn-outline-secondary w-100" title="Login with Google">
                      🔵 Google
                    </button>
                  </div>
                  <div className="col-4">
                    <button className="btn btn-outline-secondary w-100" title="Login with Facebook">
                      📱 Facebook
                    </button>
                  </div>
                  <div className="col-4">
                    <button className="btn btn-outline-secondary w-100" title="Login with Apple">
                      🍎 Apple
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="card-footer bg-light text-center">
                <p className="mb-0 text-muted">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-primary fw-bold text-decoration-none">
                    Create one here
                  </Link>
                </p>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="row g-3 mt-4">
              <div className="col-4">
                <div className="card text-center border-0 shadow-sm">
                  <div className="card-body p-3">
                    <div className="display-6 mb-2">🔒</div>
                    <small className="text-muted fw-semibold">Secure</small>
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="card text-center border-0 shadow-sm">
                  <div className="card-body p-3">
                    <div className="display-6 mb-2">⚡</div>
                    <small className="text-muted fw-semibold">Fast</small>
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="card text-center border-0 shadow-sm">
                  <div className="card-body p-3">
                    <div className="display-6 mb-2">✅</div>
                    <small className="text-muted fw-semibold">Trusted</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
