import { API_BASE, CACHE_EXPIRATION } from "../config";

let productCache = {
  timestamp: 0,
  data: [],
};

export async function getProducts() {
  const now = Date.now();
  if (productCache.data.length > 0 && now - productCache.timestamp < CACHE_EXPIRATION) {
    return productCache.data;
  }

  try {
    const res = await fetch(`${API_BASE}/product`);
    const data = await res.json();

    productCache = {
      timestamp: now,
      data,
    };

    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductById(id) {
  const cachedProduct = productCache.data.find((p) => p.id === Number(id));
  if (cachedProduct) return cachedProduct;

  try {
    const res = await fetch(`${API_BASE}/product/${id}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching product detail:", error);
    return null;
  }
}
