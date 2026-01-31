import React, { useState, useContext } from "react";
import { addToCart } from "../../api/cartApi";
import { CartContext } from "../../context/CartContext";
import "./ProductActions.css";

function ProductActions({ product }) {
  const { updateCart } = useContext(CartContext);

  const [color, setColor] = useState(product.colors[0]?.code || 1);
  const [storage, setStorage] = useState(product.storages[0]?.code || 1);

  const handleAddToCart = async () => {
    const count = await addToCart({
      id: product.id,
      colorCode: color,
      storageCode: storage,
    });
    updateCart(count);
  };

  return (
    <div className="product-actions">
      <div>
        <label>Color: </label>
        <select value={color} onChange={(e) => setColor(Number(e.target.value))}>
          {product.colors.map((c) => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label>Almacenamiento: </label>
        <select value={storage} onChange={(e) => setStorage(Number(e.target.value))}>
          {product.storages.map((s) => (
            <option key={s.code} value={s.code}>{s.size}</option>
          ))}
        </select>
      </div>

      <button onClick={handleAddToCart}>Añadir al carrito</button>
    </div>
  );
}

export default ProductActions;
