import React, { createContext, useState, useMemo } from "react";

// Crear el contexto
export const CartContext = createContext();

// Proveedor del contexto
export function CartProvider({ children }) {
  // Estado inicial del carrito
  const [cartCount, setCartCount] = useState(0);

  // Función para actualizar el carrito
  const updateCart = (newCount) => {
    setCartCount(newCount);
  };

  const value = useMemo(() => ({ cartCount, updateCart }), [cartCount, updateCart]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
