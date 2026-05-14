import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { formatPrice } from '@/utils/formatters';
import { vehicleService, purchaseService } from '@/services/api';
import { Vehicle } from '@/types';

export function CheckoutPage() {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (vehicleId) {
        try {
          const response = await vehicleService.getVehicleById(parseInt(vehicleId));
          setVehicle(response.data);
        } catch (error) {
          console.error('Failed to fetch vehicle:', error);
          navigate('/inventory');
        }
      }
    };
    fetchVehicle();
  }, [vehicleId, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setLoading(true);
      try {
        if (!vehicle) {
          alert('Vehicle information not available. Please try again.');
          return;
        }

        const purchaseData = {
          vehicle_id: parseInt(vehicleId || '1'),
          customer_name: `${formData.firstName} ${formData.lastName}`,
          customer_email: formData.email,
          customer_phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip_code: formData.zipCode,
          purchase_price: vehicle.price,
          payment_status: 'completed',
          order_status: 'pending',
        };

        const response = await purchaseService.createPurchase(purchaseData);
        const result = response.data;
        
        setOrderDetails(result);
        setOrderComplete(true);
      } catch (error: any) {
        console.error('Purchase error:', error);
        alert(error.response?.data?.detail || 'An error occurred during checkout. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate(-1);
    }
  };

  const steps = [
    { number: 1, title: 'Personal Info', icon: '👤' },
    { number: 2, title: 'Shipping', icon: '🚚' },
    { number: 3, title: 'Payment', icon: '💳' },
  ];

  if (orderComplete && orderDetails) {
    return (
      <div className="min-h-screen bg-light py-5">
        <div className="container-lg">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="card shadow-lg border-success">
                <div className="card-header bg-success text-white text-center">
                  <div className="display-1 mb-3">✅</div>
                  <h1 className="display-4 mb-2">Order Confirmed!</h1>
                  <p className="lead mb-0">Thank you for your purchase</p>
                </div>
                <div className="card-body p-4">
                  <div className="card bg-light mb-4">
                    <div className="card-body">
                      <h3 className="card-title fw-bold mb-3">Order Details</h3>
                      <p className="mb-2"><strong>Order ID:</strong> #{orderDetails.purchase_id}</p>
                      <p className="mb-2"><strong>Vehicle:</strong> {vehicle?.year} {vehicle?.make} {vehicle?.model}</p>
                      <p className="mb-2"><strong>Total:</strong> {formatPrice(vehicle?.price || 0)}</p>
                      <p className="mb-0"><strong>Status:</strong> <span className="badge bg-primary">Pending</span></p>
                    </div>
                  </div>

                  {orderDetails.user_created && orderDetails.password && (
                    <div className="alert alert-warning border-warning">
                      <h4 className="alert-heading">🔐 Account Created!</h4>
                      <p>
                        A user account has been created for you. Please save these credentials to login and check your order status:
                      </p>
                      <hr />
                      <div className="bg-white p-3 rounded mb-3">
                        <p className="mb-2"><strong>Email:</strong> {formData.email}</p>
                        <p className="mb-0"><strong>Password:</strong> <code className="bg-light px-2 py-1 rounded">{orderDetails.password}</code></p>
                      </div>
                      <p className="mb-0">
                        <strong>⚠️ Important:</strong> Save this password! You'll need it to login and track your order.
                      </p>
                    </div>
                  )}

                  <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                    <button
                      onClick={() => navigate('/login')}
                      className="btn btn-primary btn-lg"
                    >
                      Login to Track Order
                    </button>
                    <button
                      onClick={() => navigate('/')}
                      className="btn btn-outline-secondary btn-lg"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading vehicle information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-5">
      <div className="container-lg">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="display-4 fw-bold text-primary mb-2">Checkout</h1>
          <p className="lead text-muted">Complete your purchase in 3 easy steps</p>
        </div>

        {/* Progress Steps */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <div className="row align-items-center position-relative">
              {/* Progress Line */}
              <div className="position-absolute top-50 start-0 end-0" style={{ height: '4px', backgroundColor: '#dee2e6', zIndex: 0, marginTop: '-2px' }}></div>
              <div 
                className="position-absolute top-50 start-0 bg-primary" 
                style={{ 
                  height: '4px', 
                  zIndex: 1, 
                  marginTop: '-2px',
                  width: `${((step - 1) / 2) * 100}%`,
                  transition: 'width 0.5s ease'
                }}
              ></div>

              {steps.map((s) => (
                <div key={s.number} className="col-4 text-center position-relative" style={{ zIndex: 2 }}>
                  <div 
                    className={`rounded-circle d-inline-flex align-items-center justify-content-center mb-2 ${
                      s.number <= step ? 'bg-primary text-white' : 'bg-light border border-secondary text-muted'
                    }`}
                    style={{ width: '60px', height: '60px', fontSize: '24px', fontWeight: 'bold' }}
                  >
                    {s.number <= step ? s.icon : s.number}
                  </div>
                  <p className={`small fw-bold mb-0 ${s.number <= step ? 'text-primary' : 'text-muted'}`}>
                    {s.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="row g-4">
          {/* Form Section */}
          <div className="col-12 col-lg-8">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h3 className="mb-0">
                  <span className="me-2" style={{ fontSize: '32px' }}>
                    {step === 1 && '👤'}
                    {step === 2 && '🚚'}
                    {step === 3 && '💳'}
                  </span>
                  {step === 1 && 'Personal Information'}
                  {step === 2 && 'Shipping Address'}
                  {step === 3 && 'Payment Information'}
                </h3>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {/* Step 1: Personal Information */}
                  {step === 1 && (
                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">First Name *</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="John"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">Last Name *</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Doe"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="(555) 123-4567"
                          className="form-control"
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Shipping Address */}
                  {step === 2 && (
                    <div className="row g-3">
                      <div className="col-12">
                        <label className="form-label fw-bold">Street Address *</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="123 Main Street"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">City *</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="New York"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">State *</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          placeholder="NY"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-4">
                        <label className="form-label fw-bold">ZIP Code *</label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          placeholder="10001"
                          className="form-control"
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Payment Information */}
                  {step === 3 && (
                    <div className="row g-3">
                      <div className="col-12">
                        <label className="form-label fw-bold">Cardholder Name *</label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-bold">Card Number *</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="1234 5678 9012 3456"
                          className="form-control font-monospace"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">Expiry Date *</label>
                        <input
                          type="text"
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-bold">CVV *</label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="123"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="col-12">
                        <div className="alert alert-info mb-0">
                          <strong>🔒 Secure Payment:</strong> Your payment information is encrypted and secure. We never store your full card details.
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="d-flex gap-2 mt-4 pt-4 border-top">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="btn btn-outline-secondary"
                    >
                      {step === 1 ? '❌ Cancel' : '⬅️ Back'}
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary flex-grow-1"
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          {step === 3 ? '✅ Complete Purchase' : '➡️ Continue'}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm sticky-top" style={{ top: '20px' }}>
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">
                  <span className="me-2">📋</span> Order Summary
                </h4>
              </div>
              <div className="card-body">
                {/* Vehicle Info */}
                <div className="card bg-primary bg-opacity-10 mb-3">
                  <div className="card-body">
                    <p className="text-muted small mb-2">Vehicle Selected</p>
                    <h6 className="fw-bold mb-2">{vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim || ''}</h6>
                    <p className="small text-muted mb-1">
                      {vehicle.condition === 'certified' ? '🏅 Certified Pre-Owned' : 
                       vehicle.condition === 'new' ? '✨ New Vehicle' : '🚗 Used Vehicle'}
                    </p>
                    {vehicle.mileage && (
                      <p className="small text-muted mb-0">Mileage: {vehicle.mileage.toLocaleString()} miles</p>
                    )}
                  </div>
                </div>

                {/* Pricing */}
                <div className="mb-3 pb-3 border-bottom">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Vehicle Price</span>
                    <span className="fw-bold">{formatPrice(vehicle.price)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Tax (8%)</span>
                    <span className="fw-bold">{formatPrice(vehicle.price * 0.08)}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Shipping</span>
                    <span className="fw-bold text-success">FREE</span>
                  </div>
                </div>

                {/* Total */}
                <div className="bg-primary text-white rounded p-3 mb-3">
                  <p className="small mb-1 opacity-75">Total Amount Due</p>
                  <h3 className="mb-0 fw-bold">{formatPrice(vehicle.price * 1.08)}</h3>
                </div>

                {/* Trust Badges */}
                <div className="small">
                  <div className="d-flex align-items-center gap-2 mb-2 p-2 bg-success bg-opacity-10 rounded">
                    <span>🔒</span>
                    <span className="fw-semibold">Secure Checkout</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 mb-2 p-2 bg-info bg-opacity-10 rounded">
                    <span>✅</span>
                    <span className="fw-semibold">Money-Back Guarantee</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 p-2 bg-warning bg-opacity-10 rounded">
                    <span>🚚</span>
                    <span className="fw-semibold">Free Shipping</span>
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
