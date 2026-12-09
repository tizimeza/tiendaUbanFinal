export const FALLBACK_PRODUCT_IMAGE =
  "https://placehold.co/800x600/f2eee6/35443b?text=Producto";

export function getProductImage(product) {
  const images = product?.images ?? product?.image;
  let image = Array.isArray(images) ? images[0] : images;

  if (typeof image === "string" && image.startsWith("[")) {
    try {
      [image] = JSON.parse(image);
    } catch {
      return FALLBACK_PRODUCT_IMAGE;
    }
  }

  return typeof image === "string" && image.startsWith("http")
    ? image
    : FALLBACK_PRODUCT_IMAGE;
}

export function formatPrice(price) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);
}
