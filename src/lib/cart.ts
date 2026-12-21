import { products, type Product, type ProductPhoto } from "./products";
import { productCardPhoto } from "./product-card-photos";
import { productVariantPhotos } from "./product-variants";

// One cart row: a product, its chosen colour (when the product has colours) and a quantity.
export type CartLine = { productId: string; variantId?: string; quantity: number };

export const MAX_QUANTITY = 10;

export const lineKey = (line: Pick<CartLine, "productId" | "variantId">) => `${line.productId}::${line.variantId ?? ""}`;
export const needsColourChoice = (product: Product) => Boolean(product.colourVariants?.length);
export const formatInr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));

function validLine(productId: string, variantId: string | undefined): CartLine | null {
  const product = products.find((p) => p.id === productId);
  if (!product) return null;
  if (needsColourChoice(product)) {
    if (!product.colourVariants?.some((v) => v.id === variantId)) return null;
    return { productId, variantId: variantId as string, quantity: 1 };
  }
  return { productId, quantity: 1 };
}

// Adding a product already in the cart raises its quantity instead of duplicating the row.
export function addToCart(lines: CartLine[], productId: string, variantId?: string, quantity = 1): CartLine[] {
  const line = validLine(productId, variantId);
  if (!line) return lines;
  const key = lineKey(line);
  if (lines.some((l) => lineKey(l) === key)) {
    return lines.map((l) => (lineKey(l) === key ? { ...l, quantity: clamp(l.quantity + quantity) } : l));
  }
  return [...lines, { ...line, quantity: clamp(quantity) }];
}

// Quantity 0 or less removes the row.
export function setQuantity(lines: CartLine[], key: string, quantity: number): CartLine[] {
  if (quantity <= 0) return removeFromCart(lines, key);
  return lines.map((l) => (lineKey(l) === key ? { ...l, quantity: clamp(quantity) } : l));
}

export function removeFromCart(lines: CartLine[], key: string): CartLine[] {
  return lines.filter((l) => lineKey(l) !== key);
}

// Saved carts are untrusted: drop rows for products or colours that no longer exist.
export function sanitizeCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  let lines: CartLine[] = [];
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null) continue;
    const { productId, variantId, quantity } = entry as Record<string, unknown>;
    if (typeof productId !== "string" || typeof quantity !== "number" || !Number.isFinite(quantity) || quantity < 1) continue;
    lines = addToCart(lines, productId, typeof variantId === "string" ? variantId : undefined, quantity);
  }
  return lines;
}

export type CartItem = {
  key: string;
  product: Product;
  colour?: string;
  photo?: ProductPhoto;
  quantity: number;
  unitPrice?: number; // catalogue price; absent only when the owner has not confirmed one
  subtotal?: number;
};

// Names, photos and prices always come from the catalogue, never from saved cart data.
export function cartItems(lines: CartLine[]): CartItem[] {
  return lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) return [];
    const variant = product.colourVariants?.find((v) => v.id === line.variantId);
    const photo = variant ? productVariantPhotos(product, variant.id)[0] : productCardPhoto(product);
    const colour = variant?.label ?? product.colour;
    return [{
      key: lineKey(line),
      product,
      quantity: line.quantity,
      ...(colour ? { colour } : {}),
      ...(photo ? { photo } : {}),
      ...(product.price !== undefined ? { unitPrice: product.price, subtotal: product.price * line.quantity } : {}),
    }];
  });
}

export const cartCount = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.quantity, 0);
export const cartTotal = (items: CartItem[]) => items.reduce((sum, item) => sum + (item.subtotal ?? 0), 0);
