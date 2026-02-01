const CART_KEY = "cart_cache";
const TTL = 1000 * 60 * 60; // 1 hora

export function saveCart(cart) {
  const data = {
    ...cart,
    expiresAt: Date.now() + TTL,
  };
  localStorage.setItem(CART_KEY, JSON.stringify(data));
}

export function loadCart() {
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) return null;

  const data = JSON.parse(raw);

  if (Date.now() > data.expiresAt) {
    localStorage.removeItem(CART_KEY);
    return null;
  }

  return data;
}
