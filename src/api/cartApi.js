import { API_BASE } from "../config";

export async function addToCart({ id, colorCode, storageCode }) {
  try {
    const res = await fetch(`${API_BASE}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, colorCode, storageCode }),
    });

    const data = await res.json();
    return data.count;
  } catch (error) {
    console.error("Error adding to cart:", error);
    return 0;
  }
}
