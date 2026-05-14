import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { VehicleCard } from '@/components/VehicleCard';
import { vehicleService } from '@/services/api';
import { Vehicle } from '@/types';

export function HomePage() {
  const [featuredVehicles, setFeaturedVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedVehicles = async () => {
      try {
        const response = await vehicleService.getFeaturedVehicles();
        // API returns array directly
        const vehicles = Array.isArray(response.data) ? response.data : [];
        setFeaturedVehicles(vehicles);
      } catch (error) {
        console.error('Failed to fetch featured vehicles:', error);
        setFeaturedVehicles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedVehicles();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5" style={{ paddingTop: '96px', paddingBottom: '96px' }}>
        <div className="container-lg">
          <div className="text-center">
            <h1 className="display-4 fw-bold mb-4">
              Find Your <span className="text-warning">Dream Car Today</span>
            </h1>
            <p className="lead mb-5" style={{ maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
              Browse hundreds of quality vehicles at Cars4everybody. Trusted by thousands of satisfied customers nationwide.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <Link
                to="/inventory"
                className="btn btn-light btn-lg fw-bold"
              >
                Browse Inventory
              </Link>
              <Link
                to="/contact"
                className="btn btn-outline-light btn-lg fw-bold"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-5">
        <div className="container-lg">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">✨ Featured Vehicles</h2>
            <p className="lead text-muted" style={{ maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
              Check out our hand-picked selection of premium vehicles. Limited inventory, so don't miss out!
            </p>
          </div>
          {loading ? (
            <div className="text-center py-5">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚗</div>
              <p className="text-muted">Loading premium vehicles...</p>
            </div>
          ) : (
            <div className="row g-4">
              {featuredVehicles.length > 0 ? (
                featuredVehicles.map((vehicle) => (
                  <div key={vehicle.id} className="col-12 col-md-6 col-lg-3">
                    <VehicleCard vehicle={vehicle} />
                  </div>
                ))
              ) : (
                <p className="col-12 text-center text-muted py-5">
                  No featured vehicles available. Check back soon!
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-light border-top border-bottom">
        <div className="container-lg">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Why Choose Cars4everybody?</h2>
            <p className="lead text-muted">Industry-leading service and quality</p>
          </div>
          <div className="row g-4">
            <FeatureCard
              icon="✅"
              title="Quality Vehicles"
              description="All vehicles are inspected, certified, and fully documented with complete service history."
            />
            <FeatureCard
              icon="💰"
              title="Great Prices"
              description="Competitive pricing and flexible financing options to fit your budget and needs."
            />
            <FeatureCard
              icon="🎯"
              title="Wide Selection"
              description="Hundreds of vehicles to choose from across all makes, models, and price ranges."
            />
            <FeatureCard
              icon="⏱️"
              title="Fast Process"
              description="Quick and easy purchasing process with online application and same-day approval."
            />
            <FeatureCard
              icon="🛡️"
              title="Warranty & Support"
              description="Comprehensive warranties and 24/7 customer support for peace of mind."
            />
            <FeatureCard
              icon="🚚"
              title="Delivery Options"
              description="Free delivery available or pickup options at our convenient locations."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-5">
        <div className="container-lg text-center">
          <h2 className="display-5 fw-bold mb-4">Ready to Find Your Vehicle?</h2>
          <p className="lead mb-4">
            Join thousands of satisfied customers who found their perfect car at Cars4everybody.
          </p>
          <Link
            to="/inventory"
            className="btn btn-light btn-lg fw-bold"
          >
            Start Shopping Now
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm border-0 p-4" style={{ transition: 'all 0.3s ease' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>{icon}</div>
        <h5 className="card-title fw-bold">{title}</h5>
        <p className="card-text text-muted">{description}</p>
      </div>
    </div>
  );
}
