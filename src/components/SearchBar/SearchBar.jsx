import React, { useState } from "react";
import "./SearchBar.css";

function SearchBar({ value, onChange, brands = [], filters, onFiltersChange, priceMin = 0, priceMax = 0 }) {
  const [open, setOpen] = useState(false);

  const hasActiveFilters = Boolean(
    filters.brand || filters.minPrice || filters.maxPrice
  );

  const handleFilterChange = (field, nextValue) => {
    onFiltersChange({
      ...filters,
      [field]: nextValue,
    });
  };

  const effectiveMin = filters.minPrice === "" ? priceMin : Number(filters.minPrice);
  const effectiveMax = filters.maxPrice === "" ? priceMax : Number(filters.maxPrice);

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          className={`filter-button ${open ? "is-open" : ""}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Filtrar"
          aria-expanded={open}
        >
          <span className="filter-lines"></span>
        </button>
      </div>

      {open && (
        <div className="filters-panel" role="group" aria-label="Filtros">
          <div className="filters-header">
            <span>Filtros avanzados</span>
            <button
              type="button"
              className="filters-reset"
              onClick={() => onFiltersChange({ brand: "", minPrice: "", maxPrice: "" })}
              disabled={!hasActiveFilters}
            >
              Restablecer
            </button>
          </div>
          <div className="filter-field">
            <label>Marca</label>
            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange("brand", e.target.value)}
            >
              <option value="">Todas</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label>Precio</label>
            <div className="price-range-sliders">
              <div className="range-row">
                <span className="range-label">Mín</span>
                <input
                  type="range"
                  min={priceMin}
                  max={priceMax}
                  step="1"
                  value={effectiveMin}
                  onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                />
                <span className="range-value">{effectiveMin} €</span>
              </div>
              <div className="range-row">
                <span className="range-label">Máx</span>
                <input
                  type="range"
                  min={priceMin}
                  max={priceMax}
                  step="1"
                  value={effectiveMax}
                  onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                />
                <span className="range-value">{effectiveMax} €</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
