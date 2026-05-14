import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { vehicleService, userService } from '@/services/api';
import { Vehicle } from '@/types';
import { useAuthStore, useVehicleStore } from '@/store';
import { formatPrice } from '@/utils/formatters';

export function VehicleDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, token } = useAuthStore();
  const { favorites, addFavorite, removeFavorite } = useVehicleStore();

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!id) {
        setError('Invalid vehicle ID');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await vehicleService.getVehicleById(parseInt(id));
        setVehicle(response.data);
      } catch (err: any) {
        console.error('Failed to fetch vehicle:', err);
        setError(err.response?.data?.detail || 'Vehicle not found');
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  const handleFavorite = async () => {
    if (!vehicle) return;
    
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      if (favorites.includes(vehicle.id)) {
        await userService.removeFavorite(vehicle.id);
        removeFavorite(vehicle.id);
      } else {
        await userService.addFavorite(vehicle.id);
        addFavorite(vehicle.id);
      }
    } catch (error) {
      console.error('Failed to update favorite:', error);
      alert('Failed to update favorite. Please try again.');
    }
  };

  const handleInquiry = () => {
    if (!token) {
      navigate('/login');
      return;
    }
    navigate(`/contact?vehicle_id=${vehicle?.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light">
        <div className="container-lg py-5">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading vehicle details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="min-h-screen bg-light">
        <div className="container-lg py-5">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Vehicle Not Found</h4>
            <p>{error || 'The vehicle you are looking for does not exist.'}</p>
            <hr />
            <Link to="/inventory" className="btn btn-primary">
              Browse Inventory
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.includes(vehicle.id);
  const features = vehicle.features ? vehicle.features.split(',').map(f => f.trim()) : [];

  return (
    <div className="min-h-screen bg-light">
      {/* Header */}
      <section className="bg-primary text-white py-4">
        <div className="container-lg">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/inventory" className="text-white text-decoration-none">Inventory</Link></li>
              <li className="breadcrumb-item active text-white">{vehicle.year} {vehicle.make} {vehicle.model}</li>
            </ol>
          </nav>
        </div>
      </section>

      <div className="container-lg py-5">
        <div className="row g-4">
          {/* Left Column - Images & Details */}
          <div className="col-12 col-lg-8">
            {/* Vehicle Image */}
            <div className="card shadow-sm mb-4">
              <div className="card-body p-0">
                <img
                  src={vehicle.image_urls || 'https://via.placeholder.com/800x600?text=Vehicle+Image'}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                  className="img-fluid w-100"
                  style={{ maxHeight: '500px', objectFit: 'cover' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x600?text=No+Image+Available';
                  }}
                />
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-primary text-white">
                <h3 className="mb-0">📋 Vehicle Information</h3>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-6 col-md-4">
                    <strong>Year:</strong>
                    <p className="mb-0">{vehicle.year}</p>
                  </div>
                  <div className="col-6 col-md-4">
                    <strong>Make:</strong>
                    <p className="mb-0">{vehicle.make}</p>
                  </div>
                  <div className="col-6 col-md-4">
                    <strong>Model:</strong>
                    <p className="mb-0">{vehicle.model}</p>
                  </div>
                  {vehicle.trim && (
                    <div className="col-6 col-md-4">
                      <strong>Trim:</strong>
                      <p className="mb-0">{vehicle.trim}</p>
                    </div>
                  )}
                  <div className="col-6 col-md-4">
                    <strong>Condition:</strong>
                    <p className="mb-0">
                      <span className={`badge ${
                        vehicle.condition === 'new' ? 'bg-success' :
                        vehicle.condition === 'certified' ? 'bg-info' : 'bg-secondary'
                      }`}>
                        {vehicle.condition.charAt(0).toUpperCase() + vehicle.condition.slice(1)}
                      </span>
                    </p>
                  </div>
                  {vehicle.mileage && (
                    <div className="col-6 col-md-4">
                      <strong>Mileage:</strong>
                      <p className="mb-0">{vehicle.mileage.toLocaleString()} miles</p>
                    </div>
                  )}
                  {vehicle.color && (
                    <div className="col-6 col-md-4">
                      <strong>Color:</strong>
                      <p className="mb-0">{vehicle.color}</p>
                    </div>
                  )}
                  {vehicle.transmission && (
                    <div className="col-6 col-md-4">
                      <strong>Transmission:</strong>
                      <p className="mb-0">{vehicle.transmission}</p>
                    </div>
                  )}
                  {vehicle.engine && (
                    <div className="col-6 col-md-4">
                      <strong>Engine:</strong>
                      <p className="mb-0">{vehicle.engine}</p>
                    </div>
                  )}
                  {vehicle.fuel_type && (
                    <div className="col-6 col-md-4">
                      <strong>Fuel Type:</strong>
                      <p className="mb-0">{vehicle.fuel_type}</p>
                    </div>
                  )}
                  {vehicle.drivetrain && (
                    <div className="col-6 col-md-4">
                      <strong>Drivetrain:</strong>
                      <p className="mb-0">{vehicle.drivetrain}</p>
                    </div>
                  )}
                  {vehicle.vin && (
                    <div className="col-12">
                      <strong>VIN:</strong>
                      <p className="mb-0 font-monospace">{vehicle.vin}</p>
                    </div>
                  )}
                  {vehicle.stock_number && (
                    <div className="col-12">
                      <strong>Stock Number:</strong>
                      <p className="mb-0">{vehicle.stock_number}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            {vehicle.description && (
              <div className="card shadow-sm mb-4">
                <div className="card-header bg-primary text-white">
                  <h3 className="mb-0">📝 Description</h3>
                </div>
                <div className="card-body">
                  <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>{vehicle.description}</p>
                </div>
              </div>
            )}

            {/* Features */}
            {features.length > 0 && (
              <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                  <h3 className="mb-0">✨ Features</h3>
                </div>
                <div className="card-body">
                  <div className="row g-2">
                    {features.map((feature, index) => (
                      <div key={index} className="col-12 col-md-6">
                        <div className="d-flex align-items-center">
                          <span className="text-success me-2">✓</span>
                          <span>{feature}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Price & Actions */}
          <div className="col-12 col-lg-4">
            <div className="card shadow-lg sticky-top" style={{ top: '20px' }}>
              <div className="card-header bg-success text-white text-center">
                <h2 className="mb-0">{formatPrice(vehicle.price)}</h2>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2 mb-3">
                  <Link
                    to={`/checkout/${vehicle.id}`}
                    className="btn btn-primary btn-lg"
                  >
                    🛒 Purchase Now
                  </Link>
                  <button
                    onClick={handleFavorite}
                    className={`btn ${isFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
                    disabled={!token}
                  >
                    {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
                  </button>
                  <button
                    onClick={handleInquiry}
                    className="btn btn-outline-primary"
                    disabled={!token}
                  >
                    📧 Send Inquiry
                  </button>
                </div>

                {!token && (
                  <div className="alert alert-info mb-0">
                    <small>
                      <Link to="/login" className="alert-link">Login</Link> to save favorites and send inquiries
                    </small>
                  </div>
                )}

                <hr />

                <div className="mb-3">
                  <h5>Quick Info</h5>
                  <ul className="list-unstyled">
                    <li className="mb-2">
                      <strong>Status:</strong>{' '}
                      <span className={`badge ${vehicle.is_available ? 'bg-success' : 'bg-danger'}`}>
                        {vehicle.is_available ? 'Available' : 'Sold'}
                      </span>
                    </li>
                    {vehicle.mpg_city && vehicle.mpg_highway && (
                      <li className="mb-2">
                        <strong>MPG:</strong> {vehicle.mpg_city} city / {vehicle.mpg_highway} highway
                      </li>
                    )}
                    {vehicle.body_type && (
                      <li className="mb-2">
                        <strong>Body Type:</strong> {vehicle.body_type}
                      </li>
                    )}
                  </ul>
                </div>

                <div className="alert alert-success mb-0">
                  <small>
                    <strong>✓ Free Shipping</strong><br />
                    <strong>✓ Money-Back Guarantee</strong><br />
                    <strong>✓ Secure Checkout</strong>
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

