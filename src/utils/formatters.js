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