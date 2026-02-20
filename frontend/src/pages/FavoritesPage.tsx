import React, { useEffect, useState } from 'react';
import { VehicleCard } from '@/components/VehicleCard';
import { userService } from '@/services/api';
import { useAuthStore } from '@/store';
import { Vehicle } from '@/types';
import { useNavigate } from 'react-router-dom';

export function FavoritesPage() {
  const [favorites, setFavorites] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchFavorites = async () => {
      try {
        setLoading(true);
        const response = await userService.getFavorites();
        // API returns array of objects with vehicle property
        const favoritesData = Array.isArray(response.data) ? response.data : [];
        // Extract vehicle from each favorite object
        const vehicles = favoritesData
          .map((fav: any) => {
            // If fav has a vehicle property, use it; otherwise use fav itself if it's a vehicle
            if (fav.vehicle) {
              return fav.vehicle;
            } else if (fav.id && fav.make && fav.model) {
              // It's already a vehicle object
              return fav;
            }
            return null;
          })
          .filter((v: any) => v !== null);
        setFavorites(vehicles);
      } catch (error: any) {
        console.error('Failed to fetch favorites:', error);
        if (error.response?.status === 401) {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [token, navigate]);

  const handleRemoveFavorite = async (vehicleId: number) => {
    try {
      await userService.removeFavorite(vehicleId);
      setFavorites(favorites.filter((v) => v.id !== vehicleId));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
      alert('Failed to remove favorite. Please try again.');
    }
  };

  return (
    <div>
      {/* Header Section */}
      <section className="bg-primary text-white py-5">
        <div className="container-lg">
          <h1 className="display-5 fw-bold mb-2">❤️ My Favorites</h1>
          <p className="lead">Vehicles you've saved for later</p>
        </div>
      </section>

      {/* Content Section */}
      <div className="container-lg py-5">
        {loading ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>❤️</div>
            <p className="text-muted">Loading your favorite vehicles...</p>
          </div>
        ) : favorites.length > 0 ? (
          <>
            {/* Summary */}
            <div className="mb-4 bg-light rounded border-start border-5 border-danger p-4">
              <p className="mb-0">
                You have <span className="text-danger fw-bold">{favorites.length}</span> favorite vehicle{favorites.length !== 1 ? 's' : ''}
              </p>
              <p className="text-muted small mt-2">Browse or purchase your saved vehicles below</p>
            </div>

            {/* Grid Layout */}
            <div className="row g-4">
              {favorites.map((vehicle) => (
                <div key={vehicle.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
                  <VehicleCard
                    vehicle={vehicle}
                    onFavorite={() => handleRemoveFavorite(vehicle.id)}
                    isFavorite={true}
                  />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-5 bg-light rounded shadow-sm">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>💔</div>
            <p className="text-muted h5 fw-semibold">No favorites yet</p>
            <p className="text-muted small mb-4">Start adding vehicles to your favorites to see them here</p>
            <a href="/inventory" className="btn btn-primary">
              Browse Vehicles
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
