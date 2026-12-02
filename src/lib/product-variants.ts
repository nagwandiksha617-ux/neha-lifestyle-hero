import type { Product, ProductPhoto } from "./products";
import { productPhotos } from "./product-card-photos";

// Without a colour selection, preserve the full owner-approved gallery order.
export function productVariantPhotos(product: Product, variantId: string | null): ProductPhoto[] {
  const variant = product.colourVariants?.find((item) => item.id === variantId);
  if (!variant) return productPhotos(product);
  return variant.photoIndexes.flatMap((index) => {
    const photo = product.gallery?.[index];
    return photo ? [photo] : [];
  });
}