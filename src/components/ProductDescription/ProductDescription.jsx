import React from "react";
import "./ProductDescription.css";
import { formatCamera } from "../../utils/formatters";

function ProductDescription({ product }) {
  return (
    <div className="product-description">
      <h2>{product.brand} {product.model}</h2>
      <p><strong>Precio:</strong> {product.price ? `${product.price} €` : "Agotado temporalmente"}</p>
      <p><strong>CPU:</strong> {product.cpu}</p>
      <p><strong>Chipset:</strong> {product.chipset}</p>
      <p><strong>RAM:</strong> {product.ram}</p>
      <p><strong>Sistema Operativo:</strong> {product.os}</p>
      <p><strong>Pantalla:</strong> {product.displayResolution}</p>
      <p><strong>Batería:</strong> {product.battery}</p>
      <p>
        <strong>Cámara principal:</strong>{" "}
        {formatCamera(product.primaryCamera)}
      </p>

      <p>
        <strong>Cámara secundaria:</strong>{" "}
        {formatCamera(product.secondaryCmera)}
      </p>
      <p><strong>Dimensiones:</strong> {product.dimentions}</p>
      <p><strong>Peso:</strong> {product.weight ? `${product.weight} gr` : "No disponible"}</p>
    </div>
  );
}

export default ProductDescription;


// o Marca
// o Modelo
// o Precio
// o CPU
// o RAM
// o Sistema Operativo
// o Resolución de pantalla
// o Batería
// o Cámaras
// o Dimensiones
// o Peso