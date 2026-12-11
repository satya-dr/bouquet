import React from 'react';
import Button from '../common/Button';
import './Shop.css';

const categoriesList = [
  { label: 'All Crafts', value: 'all' },
  { label: 'Wool Bouquets', value: 'bouquets' },
  { label: 'Flower Keychains', value: 'keychains' },
  { label: 'Single Wool Stems', value: 'single-stems' },
  { label: 'Car & Bag Charms', value: 'charms' },
];

const FilterSidebar = ({
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  onlyCustomizable,
  onCustomizableChange,
  onResetFilters,
}) => {
  return (
    <div className="card border-0 shadow-sm rounded-4 p-4 filter-sidebar">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Filters</h5>
        <button
          type="button"
          className="btn btn-link btn-sm text-decoration-none p-0 floral-text fw-semibold"
          onClick={onResetFilters}
        >
          Reset
        </button>
      </div>

      <div className="mb-4">
        <h6 className="fw-semibold mb-2 small text-uppercase text-muted">Category</h6>
        <div className="d-flex flex-column gap-2">
          {categoriesList.map((cat) => (
            <div className="form-check" key={cat.value}>
              <input
                className="form-check-input floral-check"
                type="radio"
                name="craftCategory"
                id={`cat-${cat.value}`}
                checked={selectedCategory === cat.value}
                onChange={() => onCategoryChange(cat.value)}
              />
              <label className="form-check-label small" htmlFor={`cat-${cat.value}`}>
                {cat.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="fw-semibold mb-0 small text-uppercase text-muted">Max Price</h6>
          <span className="fw-bold floral-text small">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          className="form-range floral-range"
          min="100"
          max="1500"
          step="50"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
        />
        <div className="d-flex justify-content-between text-muted small">
          <span>₹100</span>
          <span>₹1500</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="form-check form-switch">
          <input
            className="form-check-input floral-check"
            type="checkbox"
            id="customizableSwitch"
            checked={onlyCustomizable}
            onChange={(e) => onCustomizableChange(e.target.checked)}
          />
          <label className="form-check-label small fw-medium" htmlFor="customizableSwitch">
            Custom Yarn Color Available
          </label>
        </div>
      </div>

      <Button variant="outline" size="sm" className="w-100" onClick={onResetFilters}>
        Clear All Filters
      </Button>
    </div>
  );
};

export default FilterSidebar;