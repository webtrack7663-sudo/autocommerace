import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { userService, vehicleService } from '@/services/api';
import { useAuthStore } from '@/store';
import { Vehicle } from '@/types';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const vehicleIdParam = searchParams.get('vehicle_id');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const { user, token } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVehicle = async () => {
      if (vehicleIdParam) {
        try {
          const response = await vehicleService.getVehicleById(parseInt(vehicleIdParam));
          setVehicle(response.data);
          setFormData(prev => ({
            ...prev,
            message: prev.message || `I'm interested in the ${response.data.year} ${response.data.make} ${response.data.model}.`
          }));
        } catch (error) {
          console.error('Failed to fetch vehicle:', error);
        }
      }
    };
    fetchVehicle();
  }, [vehicleIdParam]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is logged in
    if (!token) {
      const proceed = window.confirm('You need to be logged in to send an inquiry. Would you like to login now?');
      if (proceed) {
        navigate('/login');
      }
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Use vehicle_id from URL if available, otherwise null for general inquiry
      const vehicleId = vehicleIdParam ? parseInt(vehicleIdParam) : null;
      // Ensure message is included
      const inquiryMessage = formData.message || `I'm interested in learning more.`;
      
      await userService.createInquiry({
        vehicle_id: vehicleId || undefined, // Send undefined instead of 0 or null
        email: formData.email || user?.email || '',
        phone: formData.phone || user?.phone || '',
        message: `Name: ${formData.name || user?.first_name || 'User'}\n\nMessage: ${inquiryMessage}`,
      });

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      console.error('Failed to submit contact form:', err);
      if (err.response?.status === 401) {
        navigate('/login');
      } else {
        setError(err.response?.data?.detail || 'Failed to send message. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header Section */}
      <section className="bg-primary text-white py-5">
        <div className="container-lg">
          <h1 className="display-5 fw-bold mb-2">📞 Contact Us</h1>
          <p className="lead">We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-lg py-5">
        {/* Error Message */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
            <strong>Error!</strong> {error}
            <button type="button" className="btn-close" onClick={() => setError(null)}></button>
          </div>
        )}

        {/* Success Message */}
        {submitted && (
          <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
            <strong>✓ Message sent successfully!</strong>
            <p className="mb-0">We'll get back to you soon.</p>
            <button type="button" className="btn-close" onClick={() => setSubmitted(false)}></button>
          </div>
        )}

        {/* Vehicle Info if inquiry about specific vehicle */}
        {vehicle && (
          <div className="alert alert-info mb-4">
            <strong>📋 Inquiry About:</strong> {vehicle.year} {vehicle.make} {vehicle.model}
            {vehicle.trim && ` ${vehicle.trim}`}
          </div>
        )}

        {/* Two Column Grid */}
        <div className="row g-5 align-items-start">
          {/* Contact Form */}
          <div className="col-12 col-lg-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h2 className="card-title h4 fw-bold mb-2">Get in Touch</h2>
                <p className="text-muted mb-4">Fill out the form below and we'll respond within 24 hours</p>
                
                <form onSubmit={handleSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold">Email</label>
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
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Phone (Optional)</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="(555) 000-0000"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="form-control"
                      rows={6}
                      placeholder="Tell us how we can help..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-100 fw-bold"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Contact Information Grid */}
          <div className="col-12 col-lg-6">
            <h2 className="h4 fw-bold mb-4">Contact Information</h2>

            {/* Contact Cards Grid */}
            <div className="row g-3 mb-4">
              {/* Phone Card */}
              <div className="col-12 col-sm-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>📞</div>
                    <h5 className="card-title fw-bold">Phone</h5>
                    <p className="card-text fw-semibold">1-800-CARS4ALL</p>
                    <p className="text-muted small">Available 24/7</p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="col-12 col-sm-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>📧</div>
                    <h5 className="card-title fw-bold">Email</h5>
                    <p className="card-text fw-semibold">info@cars4everybody.com</p>
                    <p className="text-muted small">Response within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Address Card */}
              <div className="col-12 col-sm-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>📍</div>
                    <h5 className="card-title fw-bold">Address</h5>
                    <p className="card-text fw-semibold small">Cars4everybody HQ</p>
                    <p className="text-muted small">Lancaster, PA 17601</p>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="col-12 col-sm-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>🕐</div>
                    <h5 className="card-title fw-bold">Hours</h5>
                    <p className="card-text text-muted small mb-0">Mon-Fri: 9AM - 6PM<br/>Sat: 10AM - 4PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full Width Info Box */}
            <div className="card border-0 shadow-sm border-start border-4 border-primary">
              <div className="card-body">
                <h5 className="card-title fw-bold mb-3">Why Contact Us?</h5>
                <ul className="list-unstyled">
                  <li className="mb-2"><span className="text-primary fw-bold">✓</span> Get expert advice on finding your perfect vehicle</li>
                  <li className="mb-2"><span className="text-primary fw-bold">✓</span> Ask about financing options and special promotions</li>
                  <li className="mb-2"><span className="text-primary fw-bold">✓</span> Schedule a test drive or vehicle inspection</li>
                  <li><span className="text-primary fw-bold">✓</span> Request detailed vehicle information or photos</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
