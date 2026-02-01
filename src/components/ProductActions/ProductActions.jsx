import React, { useState, useContext, useRef } from "react";
import { addToCart } from "../../api/cartApi";
import { CartContext } from "../../context/CartContext";
import "./ProductActions.css";

function ProductActions({ product }) {
  const { updateCart } = useContext(CartContext);
  const [isAdding, setIsAdding] = useState(false);
  const buttonRef = useRef(null);

  // Usar product.options y fallback seguro
  const colors = product.options?.colors || [];
  const storages = product.options?.storages || [];

  const [color, setColor] = useState(colors[0]?.code || 0);
  const [storage, setStorage] = useState(storages[0]?.code || 0);

  const isAvailable = Boolean(product?.price);

  const handleAddToCart = async () => {
    // No permitimos añadir si falta información o no hay precio
    if (!product || !color || !storage || !isAvailable) return;

    setIsAdding(true);

    // Animar partículas hacia el carrito
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const cartButton = document.querySelector('.cart-button');
      if (cartButton) {
        const cartRect = cartButton.getBoundingClientRect();
        createCartAnimationEnhanced(rect, cartRect);
      }
    }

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

    // Animar el botón por 1.5 segundos
    setTimeout(() => setIsAdding(false), 1500);
  };

  const createCartAnimationEnhanced = (fromRect, toRect) => {
    const particles = 8;
    const targetX = toRect.left + toRect.width / 2;
    const targetY = toRect.top + toRect.height / 2;
    const startX = fromRect.left + fromRect.width / 2;
    const startY = fromRect.top + fromRect.height / 2;

    for (let i = 0; i < particles; i++) {
      const particle = document.createElement('div');
      particle.className = 'cart-particle';
      particle.style.left = startX + 'px';
      particle.style.top = startY + 'px';
      document.body.appendChild(particle);

      const angle = (Math.PI * 2 * i) / particles;
      const initialVelocity = 4 + Math.random() * 2;
      let vx = Math.cos(angle) * initialVelocity;
      let vy = Math.sin(angle) * initialVelocity;

      let x = startX;
      let y = startY;
      const startTime = Date.now();
      const duration = 1500;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        if (progress < 0.3) {
          x += vx;
          y += vy;
          vy += 0.2;
        } else {
          const easeProgress = (progress - 0.3) / 0.7;
          const easeX = targetX + (x - targetX) * Math.pow(1 - easeProgress, 2);
          const easeY = targetY + (y - targetY) * Math.pow(1 - easeProgress, 2);
          x = easeX;
          y = easeY;
        }

        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.opacity = 1 - progress * 0.5;

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          particle.remove();
        }
      };
      animate();
    }
  };

  const createCartAnimation = (fromRect, toRect) => {
    const particles = 5;
    for (let i = 0; i < particles; i++) {
      const particle = document.createElement('div');
      particle.className = 'cart-particle';
      particle.style.left = fromRect.left + fromRect.width / 2 + 'px';
      particle.style.top = fromRect.top + fromRect.height / 2 + 'px';
      document.body.appendChild(particle);

      const angle = (Math.PI * 2 * i) / particles;
      const velocity = 3 + Math.random() * 3;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity;

      let x = fromRect.left + fromRect.width / 2;
      let y = fromRect.top + fromRect.height / 2;
      let velocityX = vx;
      let velocityY = vy;
      const gravity = 0.15;

      const animate = () => {
        velocityY += gravity;
        x += velocityX;
        y += velocityY;

        particle.style.left = x + 'px';
        particle.style.top = y + 'px';

        const distance = Math.sqrt(
          Math.pow(x - (toRect.left + toRect.width / 2), 2) +
          Math.pow(y - (toRect.top + toRect.height / 2), 2)
        );

        if (distance > 50) {
          requestAnimationFrame(animate);
        } else {
          particle.remove();
        }
      };
      animate();
    }
  };

  if (!colors.length || !storages.length) return null; // aún no hay datos

  return (
    <div className="product-actions">
      <h3 className="actions-title">Personaliza tu producto</h3>
      
      <div className="option-group">
        <span className="option-label">Color</span>
        <div className="option-buttons" role="group" aria-label="Color">
          {colors.map((c) => (
            <button
              key={c.code}
              type="button"
              className={`option-button ${color === c.code ? "is-selected" : ""}`}
              onClick={() => setColor(c.code)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="option-group">
        <span className="option-label">Almacenamiento</span>
        <div className="option-buttons" role="group" aria-label="Almacenamiento">
          {storages.map((s) => (
            <button
              key={s.code}
              type="button"
              className={`option-button ${storage === s.code ? "is-selected" : ""}`}
              onClick={() => setStorage(s.code)}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <button 
        ref={buttonRef}
        className={`add-to-cart-btn ${isAdding ? 'is-adding' : ''}`}
        onClick={handleAddToCart} 
        disabled={!isAvailable || isAdding}
      >
        {isAdding ? '✓ Añadido!' : (isAvailable ? 'Añadir al carrito' : 'No disponible')}
      </button>
    </div>
  );
}

export default ProductActions;
