import React from "react";
import "./ProductDescription.css";
import { formatCamera } from "../../utils/formatters";

function ProductDescription({ product }) {
  return (
    <div className="product-description">
      <h2>{product.brand} {product.model}</h2>
      
      <div className="price-highlight">
        {product.price ? (
          <span className="price">{product.price} €</span>
        ) : (
          <span className="out-of-stock">Agotado temporalmente</span>
        )}
      </div>

      <div className="spec-section">
        <h3>Rendimiento</h3>
        <div className="spec-grid">
          <div className="spec-item">
            <span className="spec-label">CPU</span>
            <span className="spec-value">{product.cpu}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Chipset</span>
            <span className="spec-value">{product.chipset}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">RAM</span>
            <span className="spec-value">{product.ram}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Sistema Operativo</span>
            <span className="spec-value">{product.os}</span>
          </div>
        </div>
      </div>

      <div className="spec-section">
        <h3>Pantalla</h3>
        <div className="spec-grid">
          <div className="spec-item">
            <span className="spec-label">Resolución</span>
            <span className="spec-value">{product.displayResolution}</span>
          </div>
        </div>
      </div>

      <div className="spec-section">
        <h3>Batería</h3>
        <div className="spec-grid">
          <div className="spec-item">
            <span className="spec-value">{product.battery}</span>
          </div>
        </div>
      </div>

      <div className="spec-section">
        <h3>Cámaras</h3>
        <div className="spec-grid">
          <div className="spec-item">
            <span className="spec-label">Principal</span>
            <span className="spec-value">{formatCamera(product.primaryCamera)}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Secundaria</span>
            <span className="spec-value">{formatCamera(product.secondaryCmera)}</span>
          </div>
        </div>
      </div>

      <div className="spec-section">
        <h3>Dimensiones</h3>
        <div className="spec-grid">
          <div className="spec-item">
            <span className="spec-label">Medidas</span>
            <span className="spec-value">{product.dimentions}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Peso</span>
            <span className="spec-value">{product.weight ? `${product.weight} gr` : "No disponible"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDescription;