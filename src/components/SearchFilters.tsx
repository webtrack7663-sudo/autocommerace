import React, { useState } from 'react';

interface SearchFiltersProps {
  onFiltersChange: (filters: Record<string, any>) => void;
}

export function SearchFilters({ onFiltersChange }: SearchFiltersProps) {
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    minPrice: '',
    maxPrice: '',
    yearFrom: '',
    yearTo: '',
    condition: '',
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== '');

  return (
    <div className="card border-0 shadow-sm">
      {/* Header */}
      <div 
        className="card-header bg-primary text-white cursor-pointer d-flex justify-content-between align-items-center"
        onClick={() => setIsExpanded(!isExpanded)}
        style={{ cursor: 'pointer' }}
      >
        <div className="d-flex align-items-center gap-3">
          <span style={{ fontSize: '24px' }}>🔍</span>
          <div>
            <h5 className="mb-0">Advanced Search</h5>
            {hasActiveFilters && (
              <small className="text-white-50">
                {Object.values(filters).filter(v => v !== '').length} filter{Object.values(filters).filter(v => v !== '').length !== 1 ? 's' : ''} active
              </small>
            )}
          </div>
        </div>
        <span style={{ fontSize: '18px', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>▼</span>
      </div>

      {/* Filters Grid - Expandable */}
      {isExpanded && (
        <div className="card-body">
          <div className="row g-3 mb-3">
            {/* Make Filter */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label fw-bold">
                <span>🏢</span> Make
              </label>
              <input
                type="text"
                name="make"
                value={filters.make}
                onChange={handleChange}
                placeholder="Toyota, Ford..."
                className="form-control"
              />
            </div>

            {/* Model Filter */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label fw-bold">
                <span>🚗</span> Model
              </label>
              <input
                type="text"
                name="model"
                value={filters.model}
                onChange={handleChange}
                placeholder="Camry, Civic..."
                className="form-control"
              />
            </div>

            {/* Min Price Filter */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label fw-bold">
                <span>💰</span> Min Price
              </label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleChange}
                  placeholder="10,000"
                  className="form-control"
                />
              </div>
            </div>

            {/* Max Price Filter */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label fw-bold">
                <span>💸</span> Max Price
              </label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleChange}
                  placeholder="50,000"
                  className="form-control"
                />
              </div>
            </div>

            {/* Year From Filter */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label fw-bold">
                <span>📅</span> Year From
              </label>
              <input
                type="number"
                name="yearFrom"
                value={filters.yearFrom}
                onChange={handleChange}
                placeholder="2015"
                className="form-control"
              />
            </div>

            {/* Year To Filter */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label fw-bold">
                <span>📆</span> Year To
              </label>
              <input
                type="number"
                name="yearTo"
                value={filters.yearTo}
                onChange={handleChange}
                placeholder="2024"
                className="form-control"
              />
            </div>

            {/* Condition Filter */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label fw-bold">
                <span>✨</span> Condition
              </label>
              <select
                name="condition"
                value={filters.condition}
                onChange={handleChange}
                className="form-select"
              >
                <option value="">All Conditions</option>
                <option value="new">New</option>
                <option value="used">Used</option>
                <option value="certified">Certified Pre-Owned</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="col-12 col-sm-6 col-lg-3">
              <label className="form-label d-block">&nbsp;</label>
              <button
                onClick={() => {
                  setFilters({
                    make: '',
                    model: '',
                    minPrice: '',
                    maxPrice: '',
                    yearFrom: '',
                    yearTo: '',
                    condition: '',
                  });
                  onFiltersChange({});
                }}
                className="btn btn-secondary w-100"
              >
                <span>🔄</span> Reset
              </button>
            </div>
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-top">
              <p className="text-muted mb-2 fw-semibold">Active Filters:</p>
              <div className="d-flex flex-wrap gap-2">
                {Object.entries(filters).map(([key, value]) => 
                  value && (
                    <span key={key} className="badge bg-primary">
                      {key}: <span className="fw-bold">{value}</span>
                    </span>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
