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

  const isAvailable = Boolean(product?.price);

  const handleAddToCart = async () => {
    // No permitimos añadir si falta información o no hay precio
    if (!product || !color || !storage || !isAvailable) return;

    const response = await addToCart({
      id: product.id,
      colorCode: color,
      storageCode: storage,
    });

    // Guardamos items completos para MiniCart (incluye nombres de color/almacenamiento)
    const selectedColor = colors.find((c) => c.code === color);
    const selectedStorage = storages.find((s) => s.code === storage);

    const newCartItem = {
      id: product.id,
      brand: product.brand,
      model: product.model,
      name: `${product.brand} ${product.model}`,
      colorCode: color,
      colorName: selectedColor?.name || null,
      storageCode: storage,
      storageName: selectedStorage?.name || selectedStorage?.size || null,
      price: product.price,
      image: product.imgUrl,
      quantity: 1,
    };

    updateCart(response.count, newCartItem);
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

      <button 
        onClick={handleAddToCart} 
        disabled={!isAvailable}
      >
        Añadir al carrito
      </button>
    </div>
  );
}

export default ProductActions;
