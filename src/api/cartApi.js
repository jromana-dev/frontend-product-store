import { API_BASE } from "../config";

export const addToCart = async ({ id, colorCode, storageCode }) => {
  const response = await fetch(`${API_BASE}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, colorCode, storageCode }),
  });

  if (!response.ok) {
    throw new Error("Error añadiendo al carrito");
  }

  const data = await response.json(); // <-- esto devuelve { count: 1 }
  return data; // <-- MUY IMPORTANTE: devolverlo
};

export async function getCart() {
  const response = await fetch(`${API_BASE}/cart`);
  return response.json();
}