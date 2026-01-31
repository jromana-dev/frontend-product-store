import React from "react";
import "./ProductImage.css";

function ProductImage({ image, model, imgUrl }) {
  const src = image || imgUrl;
  return (
    <div className="product-image">
      <img src={src} alt={model} />
    </div>
  );
}

export default ProductImage; 
