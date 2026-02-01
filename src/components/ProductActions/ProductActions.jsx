import React, { useState, useContext } from "react";
import { addToCart } from "../../api/cartApi";
import { CartContext } from "../../context/CartContext";
import "./ProductActions.css";

function ProductActions({ product }) {
  const { updateCart } = useContext(CartContext);

  // Usar product.options y fallback seguro
  const colors = product.options?.colors || [];
  const storages = product.options?.storages || [];

  const [color, setColor] = useState(colors[0]?.code || 0);
  const [storage, setStorage] = useState(storages[0]?.code || 0);

  const handleAddToCart = async () => {
    if (!product || !color || !storage) return;

    const response = await addToCart({
      id: product.id,
      colorCode: color,
      storageCode: storage,
    });

    updateCart(response.count);
  };

  if (!colors.length || !storages.length) return null; // aún no hay datos

  return (
    <div className="product-actions">
      <div>
        <label>Color: </label>
        <select value={color} onChange={(e) => setColor(Number(e.target.value))}>
          {colors.map((c) => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label>Almacenamiento: </label>
        <select value={storage} onChange={(e) => setStorage(Number(e.target.value))}>
          {storages.map((s) => (
            <option key={s.code} value={s.code}>{s.name}</option>
          ))}
        </select>
      </div>

      <button onClick={handleAddToCart}>Añadir al carrito</button>
    </div>
  );
}

export default ProductActions;
