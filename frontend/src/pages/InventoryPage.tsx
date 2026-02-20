import React, { useEffect, useState } from 'react';
import { SearchFilters } from '@/components/SearchFilters';
import { VehicleCard } from '@/components/VehicleCard';
import { vehicleService, userService } from '@/services/api';
import { Vehicle } from '@/types';
import { useVehicleStore, useAuthStore } from '@/store';

export function InventoryPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const { favorites, addFavorite, removeFavorite } = useVehicleStore();

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        const response = await vehicleService.getVehicles(filters);
        const vehiclesList = Array.isArray(response.data) ? response.data : [];
        setVehicles(vehiclesList);
      } catch (error) {
        console.error('Failed to fetch vehicles:', error);
        setVehicles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, [filters]);

  const handleFiltersChange = (newFilters: Record<string, any>) => {
    // Map frontend filter names to backend API parameter names
    const apiFilters: Record<string, any> = {};
    
    if (newFilters.make) apiFilters.make = newFilters.make;
    if (newFilters.model) apiFilters.model = newFilters.model;
    if (newFilters.minPrice) apiFilters.min_price = parseFloat(newFilters.minPrice);
    if (newFilters.maxPrice) apiFilters.max_price = parseFloat(newFilters.maxPrice);
    if (newFilters.yearFrom) apiFilters.year_from = parseInt(newFilters.yearFrom);
    if (newFilters.yearTo) apiFilters.year_to = parseInt(newFilters.yearTo);
    if (newFilters.condition) apiFilters.condition = newFilters.condition;
    
    setFilters(apiFilters);
  };

  const handleFavorite = async (vehicleId: number) => {
    const { user, token } = useAuthStore.getState();
    if (!token) {
      // If not logged in, just update local state
      if (favorites.includes(vehicleId)) {
        removeFavorite(vehicleId);
      } else {
        addFavorite(vehicleId);
      }
      return;
    }

    try {
      if (favorites.includes(vehicleId)) {
        await userService.removeFavorite(vehicleId);
        removeFavorite(vehicleId);
      } else {
        await userService.addFavorite(vehicleId);
        addFavorite(vehicleId);
      }
    } catch (error) {
      console.error('Failed to update favorite:', error);
      alert('Please login to save favorites');
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-primary text-white py-5">
        <div className="container-lg">
          <h1 className="display-5 fw-bold mb-2">🚗 Complete Inventory</h1>
          <p className="lead">Find your perfect vehicle from our selection</p>
        </div>
      </section>

      <div className="container-lg py-5">
        {/* Filters */}
        <div className="mb-5">
          <SearchFilters onFiltersChange={handleFiltersChange} />
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <p className="text-muted">Searching for your perfect vehicle...</p>
          </div>
        ) : (
          <>
            {/* Results Summary */}
            <div className="mb-4">
              <p className="h5">
                {vehicles.length > 0 ? (
                  <>Found <span className="text-primary fw-bold">{vehicles.length}</span> vehicle{vehicles.length !== 1 ? 's' : ''}</>
                ) : (
                  <>No vehicles match your search</>
                )}
              </p>
            </div>

            {/* Vehicles Grid */}
            {vehicles.length > 0 ? (
              <div className="row g-4">
                {vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
                    <VehicleCard
                      vehicle={vehicle}
                      onFavorite={handleFavorite}
                      isFavorite={favorites.includes(vehicle.id)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5 bg-light rounded shadow-sm">
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔎</div>
                <p className="text-muted h5 fw-semibold">No vehicles found</p>
                <p className="text-muted">Try adjusting your search filters</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
