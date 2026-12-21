import type { Product } from "./products";
import { productPhotos } from "./product-card-photos";
import { absoluteUrl, shareImageUrl } from "./seo";

/** schema.org Product data for one product page. Only owner-confirmed fields are included. */
export function productJsonLd(product: Product) {
  const url = absoluteUrl(`/product/${encodeURIComponent(product.id)}`);
  const images = productPhotos(product)
    .map((photo) => photo.src)
    .filter((src) => !src.startsWith("data:"))
    .map(shareImageUrl);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.colour ? `${product.name} — ${product.colour}` : product.name,
    url,
    sku: product.id,
    ...(images.length ? { image: images } : {}),
    ...(product.description ? { description: product.description } : {}),
    brand: { "@type": "Brand", name: "NEHA Lifestyle" },
    category: product.category,
    ...(product.material ? { material: product.material } : {}),
    ...(product.colour ? { color: product.colour } : {}),
    // Price is only published for products whose selling price is confirmed.
    ...(product.price !== undefined
      ? { offers: { "@type": "Offer", url, priceCurrency: "INR", price: product.price } }
      : {}),
  };
}
