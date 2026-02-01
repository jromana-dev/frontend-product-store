export function formatCamera(camera) {
  if (!camera) return "No disponible";

  if (Array.isArray(camera)) {
    return camera.join(", ");
  }

  if (typeof camera === "string") {
    return camera;
  }

  return "No disponible";
}

/**
 * Formats a price number as EUR currency string
 * @param {number} price - The price to format
 * @returns {string} Formatted price (e.g., "29,99 €")
 */
export const formatPrice = (price) => {
  if (typeof price !== 'number' || isNaN(price)) {
    return '0,00 €';
  }
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

/**
 * Formats a product name by capitalizing the first letter
 * @param {string} name - The product name to format
 * @returns {string} Formatted product name
 */
export const formatProductName = (name) => {
  if (!name || typeof name !== 'string') {
    return '';
  }
  // Remove extra spaces and capitalize first letter
  return name.trim().charAt(0).toUpperCase() + name.trim().slice(1);
};