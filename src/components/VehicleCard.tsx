import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Vehicle } from '@/types';
import { formatPrice, formatMileage } from '@/utils/formatters';

interface VehicleCardProps {
  vehicle: Vehicle;
  onFavorite?: (id: number) => void;
  isFavorite?: boolean;
}

export function VehicleCard({ vehicle, onFavorite, isFavorite }: VehicleCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  // Handle both string and JSON array formats for image_urls
  let imageUrl = 'https://via.placeholder.com/400x300?text=No+Image';
  if (vehicle.image_urls) {
    try {
      // Try parsing as JSON array first
      const vehicleImages = typeof vehicle.image_urls === 'string' ? JSON.parse(vehicle.image_urls) : vehicle.image_urls;
      imageUrl = Array.isArray(vehicleImages) ? vehicleImages[0] : vehicle.image_urls;
    } catch {
      // If not JSON, use as direct string
      imageUrl = vehicle.image_urls;
    }
  }

  return (
    <div className="card h-100 shadow-sm border-0 overflow-hidden" style={{ transition: 'all 0.3s ease' }}>
      {/* Image Container */}
      <div className="position-relative overflow-hidden" style={{ height: '224px', backgroundColor: '#e9ecef' }}>
        <img
          src={imageError ? 'https://via.placeholder.com/400x300?text=No+Image' : imageUrl}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          className="card-img-top"
          style={{
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            transform: isHovered ? 'scale(1.1)' : 'scale(1)'
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onError={() => setImageError(true)}
        />
        
        {/* Overlay on Hover */}
        {isHovered && (
          <div className="position-absolute top-0 start-0 end-0 bottom-0" style={{
            backgroundColor: 'rgba(0,0,0,0.4)',
            transition: 'opacity 0.3s ease'
          }} />
        )}

        {/* Badge - Condition */}
        <div className="position-absolute top-3 end-3">
          {vehicle.condition === 'new' && (
            <span className="badge bg-success">🆕 NEW</span>
          )}
          {vehicle.condition === 'certified' && (
            <span className="badge bg-primary">✓ CERTIFIED</span>
          )}
          {vehicle.condition === 'used' && (
            <span className="badge bg-warning">USED</span>
          )}
        </div>

        {/* Favorite Button */}
        {onFavorite && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onFavorite(vehicle.id);
            }}
            className={`btn position-absolute top-3 start-3 p-2 rounded-circle border-0`}
            style={{
              backgroundColor: isFavorite ? '#dc3545' : '#fff',
              color: isFavorite ? '#fff' : '#dc3545',
              transition: 'all 0.3s ease',
              zIndex: 20
            }}
          >
            ♥
          </button>
        )}

        {/* Featured Badge */}
        {vehicle.is_featured && (
          <div className="position-absolute top-3 start-50 translate-middle-x">
            <span className="badge bg-warning text-dark">⭐ FEATURED</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="card-body" style={{ cursor: 'pointer' }} onClick={() => navigate(`/vehicle/${vehicle.id}`)}>
        {/* Title */}
        <h5 className="card-title mb-1">
          {vehicle.year} {vehicle.make} {vehicle.model}
          {vehicle.trim && <small className="text-muted"> {vehicle.trim}</small>}
        </h5>

        {/* Stock Number */}
        <p className="text-muted small mb-3">Stock #{vehicle.stock_number}</p>

        {/* Details Grid */}
        <div className="row g-2 mb-3 text-muted small">
          {vehicle.mileage && (
            <div className="col-6">
              <span>📊 {formatMileage(vehicle.mileage)}</span>
            </div>
          )}
          {vehicle.color && (
            <div className="col-6">
              <span>🎨 {vehicle.color}</span>
            </div>
          )}
        </div>

        {/* Divider */}
        <hr className="my-3" />

        {/* Price and Button */}
        <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
          <div>
            <small className="text-muted fw-bold">PRICE</small>
            <p className="h5 mb-0 fw-bold text-primary">
              {formatPrice(vehicle.price)}
            </p>
          </div>
          <button
            onClick={() => navigate(`/vehicle/${vehicle.id}`)}
            className="btn btn-primary btn-sm fw-bold"
            style={{ whiteSpace: 'nowrap' }}
          >
            View Details
          </button>
        </div>
      </div>

      {/* Availability Indicator */}
      <div className="progress" style={{ height: '4px' }}>
        <div
          className={vehicle.is_available ? 'progress-bar bg-success' : 'progress-bar bg-danger'}
          style={{ width: '100%' }}
        />
      </div>
    </div>
  );
}
