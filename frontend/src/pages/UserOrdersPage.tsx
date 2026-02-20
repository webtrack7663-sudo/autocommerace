import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { purchaseService, vehicleService } from '@/services/api';
import { useAuthStore } from '@/store';
import { formatPrice } from '@/utils/formatters';

interface Purchase {
  id: number;
  vehicle_id: number;
  customer_name: string;
  customer_email: string;
  purchase_price: number;
  order_status: string;
  payment_status: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  created_at: string;
  updated_at: string;
}

interface Vehicle {
  id: number;
  year: number;
  make: string;
  model: string;
  trim?: string;
}

export function UserOrdersPage() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [vehicles, setVehicles] = useState<Record<number, Vehicle>>({});
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await purchaseService.getPurchases();
        const allPurchases = Array.isArray(response.data) ? response.data : [];
        
        // Filter purchases for current user
        const userPurchases = allPurchases.filter(
          (p: Purchase) => p.customer_email === user?.email
        );
        setPurchases(userPurchases);

        // Fetch vehicle details for each purchase
        const vehicleIds = [...new Set(userPurchases.map((p: Purchase) => p.vehicle_id))];
        const vehiclePromises = vehicleIds.map(async (id: number) => {
          try {
            const vehicleRes = await vehicleService.getVehicleById(id);
            return { id, vehicle: vehicleRes.data };
          } catch {
            return null;
          }
        });
        const vehicleResults = await Promise.all(vehiclePromises);
        const vehicleMap: Record<number, Vehicle> = {};
        vehicleResults.forEach((result) => {
          if (result) {
            vehicleMap[result.id] = result.vehicle;
          }
        });
        setVehicles(vehicleMap);
      } catch (error: any) {
        console.error('Failed to fetch orders:', error);
        if (error.response?.status === 401) {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, user, navigate]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'processing':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'shipped':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'delivered':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div>
      {/* Header Section */}
      <section className="bg-primary text-white py-5">
        <div className="container-lg">
          <h1 className="display-5 fw-bold mb-2">📦 My Orders</h1>
          <p className="lead">Track the status of your vehicle purchases</p>
        </div>
      </section>

      {/* Content Section */}
      <div className="container-lg py-5">
        {loading ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
            <p className="text-muted">Loading your orders...</p>
          </div>
        ) : purchases.length > 0 ? (
          <div className="row g-4">
            {purchases.map((purchase) => {
              const vehicle = vehicles[purchase.vehicle_id];
              return (
                <div key={purchase.id} className="col-12">
                  <div className="card shadow-sm border-0 h-100">
                    <div className="card-body p-4">
                      <div className="row align-items-center">
                        {/* Order Info */}
                        <div className="col-12 col-md-6 mb-3 mb-md-0">
                          <div className="d-flex align-items-center gap-3 mb-3">
                            <h5 className="card-title mb-0 fw-bold">
                              Order #{purchase.id}
                            </h5>
                            <span
                              className={`badge px-3 py-2 ${getStatusColor(purchase.order_status)}`}
                            >
                              {purchase.order_status.charAt(0).toUpperCase() + purchase.order_status.slice(1)}
                            </span>
                          </div>
                          {vehicle && (
                            <p className="mb-2">
                              <strong>Vehicle:</strong> {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim || ''}
                            </p>
                          )}
                          <p className="mb-2 text-muted small">
                            <strong>Order Date:</strong> {formatDate(purchase.created_at)}
                          </p>
                          {purchase.address && (
                            <p className="mb-0 text-muted small">
                              <strong>Delivery:</strong> {purchase.address}, {purchase.city}, {purchase.state} {purchase.zip_code}
                            </p>
                          )}
                        </div>

                        {/* Price and Actions */}
                        <div className="col-12 col-md-6 text-md-end">
                          <div className="mb-3">
                            <p className="h4 mb-0 fw-bold text-primary">
                              {formatPrice(purchase.purchase_price)}
                            </p>
                            <p className="text-muted small mb-0">
                              Payment: <span className="text-success">{purchase.payment_status}</span>
                            </p>
                          </div>
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => navigate(`/checkout/${purchase.vehicle_id}`)}
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-5 bg-light rounded shadow-sm">
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
            <p className="text-muted h5 fw-semibold">No orders yet</p>
            <p className="text-muted small mb-4">Start shopping to see your orders here</p>
            <a href="/inventory" className="btn btn-primary">
              Browse Vehicles
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

