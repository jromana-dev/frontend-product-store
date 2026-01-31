import React from "react";
import "./ProductDescription.css";

function ProductDescription({ product }) {
  return (
    <div className="product-description">
      <h2>{product.brand} {product.model}</h2>
      <p>Precio: {product.price} €</p>
      <p>CPU: {product.cpu}</p>
      <p>RAM: {product.ram}</p>
      <p>Sistema Operativo: {product.os}</p>
      <p>Pantalla: {product.screen}</p>
      <p>Batería: {product.battery}</p>
      <p>Cámaras: {product.cameras}</p>
      <p>Dimensiones: {product.dimensions}</p>
      <p>Peso: {product.weight}</p>
    </div>
  );
}

export default ProductDescription;
