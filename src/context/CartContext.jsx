import React, { createContext, useEffect, useState } from "react";
import { saveCart, loadCart } from "../utils/cache";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], count: 0 });

  // cargar cache al iniciar
  useEffect(() => {
    const cachedCart = loadCart();
    if (cachedCart) {
      setCart(cachedCart);
    }
  }, []);

  const updateCart = (apiResponse, payload) => {
    setCart((prevCart) => {
      // buscamos si ya existe este item con mismo id, color y storage
      const existingIndex = prevCart.items.findIndex(
        (item) =>
          item.id === payload.id &&
          item.colorCode === payload.colorCode &&
          item.storageCode === payload.storageCode
      );

      let updatedItems;

      if (existingIndex >= 0) {
        // si existe, incrementamos cantidad
        updatedItems = [...prevCart.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + 1,
        };
      } else {
        // si no existe, añadimos nuevo
        updatedItems = [...prevCart.items, { ...payload, quantity: 1 }];
      }

      const updatedCart = {
        items: updatedItems,
        // preferimos usar el count del servidor si viene, sino sumamos localmente
        count: apiResponse?.count ?? updatedItems.reduce((s, it) => s + it.quantity, 0),
      };

      saveCart(updatedCart); // guarda en localStorage con TTL
      return updatedCart;
    });
  };

  // Cambia la cantidad de un item identificado por id + color + storage
  const changeItemQuantity = (identifier, delta) => {
    setCart((prevCart) => {
      const updatedItems = prevCart.items
        .map((item) => {
          if (
            item.id === identifier.id &&
            item.colorCode === identifier.colorCode &&
            item.storageCode === identifier.storageCode
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((it) => it.quantity > 0); // eliminamos los que quedan en 0

      const updatedCart = {
        items: updatedItems,
        count: updatedItems.reduce((s, it) => s + it.quantity, 0),
      };

      saveCart(updatedCart);
      return updatedCart;
    });
  };

  const removeItem = (identifier) => {
    setCart((prevCart) => {
      const updatedItems = prevCart.items.filter(
        (item) =>
          !(
            item.id === identifier.id &&
            item.colorCode === identifier.colorCode &&
            item.storageCode === identifier.storageCode
          )
      );

      const updatedCart = {
        items: updatedItems,
        count: updatedItems.reduce((s, it) => s + it.quantity, 0),
      };

      saveCart(updatedCart);
      return updatedCart;
    });
  };

  const clearCart = () => {
    const updatedCart = { items: [], count: 0 };
    saveCart(updatedCart);
    setCart(updatedCart);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount: cart.count,
        updateCart,
        changeItemQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
