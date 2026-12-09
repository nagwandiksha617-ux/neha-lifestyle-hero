import { expect, test } from "bun:test";
import { orderEarringsForDisplay } from "./earrings-display-order";
import { jewelleryCategorySections } from "./jewellery-category-page";
import { products, productsForCategoryPage } from "./products";

const oxidised = [
  "blue-stone-oxidised-silver-jhumka-earrings",
  "ruby-red-oxidised-silver-long-jhumka-earrings",
  "emerald-green-oxidised-silver-long-jhumka-earrings",
  "antique-silver-gold-tone-chain-jhumka-earrings",
  "brass-round-motif-chain-jhumka-earrings",
  "brass-lotus-floral-drop-earrings",
];
const pearl = [
  "emerald-green-stone-gold-pearl-jhumka-earrings",
  "peacock-design-pink-green-gold-jhumka-earrings",
  "traditional-green-red-stone-gold-pearl-long-earrings",
];

test("keeps all six oxidised-style earrings together with matching long and chain pairs adjacent", () => {
  expect(orderEarringsForDisplay(productsForCategoryPage("earrings")).slice(0, 6).map((p) => p.id)).toEqual(oxidised);
});

test("keeps three gold pearl designs together, followed by the floral hoop design", () => {
  expect(orderEarringsForDisplay(productsForCategoryPage("earrings")).slice(6).map((p) => p.id)).toEqual([...pearl, "brass-floral-hoop-jhumka-earrings"]);
});

test("both Earrings displays use the same order without duplicates or any product mutation", () => {
  const before = JSON.stringify(products);
  const source = productsForCategoryPage("earrings");
  const originalOrder = source.map((p) => p.id);
  const ordered = orderEarringsForDisplay(source);
  expect(ordered.map((p) => p.id)).toEqual([...oxidised, ...pearl, "brass-floral-hoop-jhumka-earrings"]);
  expect(jewelleryCategorySections().find((s) => s.id === "earrings")?.products.map((p) => p.id)).toEqual(ordered.map((p) => p.id));
  expect(ordered).toHaveLength(10);
  expect(new Set(ordered.map((p) => p.id)).size).toBe(10);
  for (const product of ordered) {
    expect(product.categorySlug).toBe("earrings");
    const original = source.find((p) => p.id === product.id);
    if (!original) throw new Error(`Missing original product ${product.id}`);
    expect(product).toBe(original);
  }
  expect(source.map((p) => p.id)).toEqual(originalOrder);
  expect(JSON.stringify(products)).toBe(before);
});

test("leaves every other jewellery section in its original order", () => {
  const slugs: Record<string, string> = { "necklace-sets": "jewellery-sets", "brass-bracelets-kadas": "brass-bracelets-kadas", ethnic: "ethnic-jewellery", wedding: "wedding-occasion-jewellery" };
  for (const section of jewelleryCategorySections().filter((s) => s.id !== "earrings")) {
    expect(section.products.map((p) => p.id)).toEqual(products.filter((p) => p.categorySlug === slugs[section.id]).map((p) => p.id));
  }
});