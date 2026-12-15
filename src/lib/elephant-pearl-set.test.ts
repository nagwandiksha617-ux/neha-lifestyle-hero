import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { products, productsForCategoryPage } from "./products";
import { productPhotos } from "./product-card-photos";
import { productVariantPhotos } from "./product-variants";
import { productPrice } from "./product-price";
import { jewelleryCategorySections } from "./jewellery-category-page";

const id = "multicolour-elephant-pendant-pearl-necklace-set";
const name = "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings";
const product = products.find((p) => p.id === id)!;
const colours = ["Pink", "Light Pink", "White / Gold", "Green", "Red / Pink"];
const files = ["pink", "light-pink", "white-gold", "green", "red-pink"];

test("one pearl elephant listing in Necklace Sets at the confirmed ₹2,460", () => {
  expect(products.filter((p) => p.name === name)).toHaveLength(1);
  expect(product.categorySlug).toBe("jewellery-sets");
  expect(productPrice(product)).toBe("₹2,460");
  expect(product.material).toBe("Brass");
  expect(productsForCategoryPage("jewellery-sets").filter((p) => p.id === id)).toHaveLength(1);
  const cards = jewelleryCategorySections().flatMap((s) => s.products).filter((p) => p.id === id);
  expect(cards).toHaveLength(1);
  expect(cards[0]?.price).toBe("₹2,460");
});

test("model first followed by five unchanged product photos, with no duplicates", () => {
  const photos = productPhotos(product);
  expect(photos.map((p) => p.src.split("/").pop())).toEqual(["model.webp", ...files.map((f) => `${f}.webp`)]);
  expect(product.image).toBe(photos[0]?.src ?? null);
  expect(new Set(photos.map((p) => p.src)).size).toBe(6);
});

for (const [index, label] of colours.entries()) {
  test(`${label} selects only its matching original image at ₹2,460`, () => {
    const variant = product.colourVariants?.[index];
    expect(variant?.label).toBe(label);
    expect(productVariantPhotos(product, variant?.id ?? null).map((p) => p.src.split("/").pop())).toEqual([`${files[index]}.webp`]);
    expect(productPrice(product)).toBe("₹2,460");
  });
}

test("new product URL is included once in sitemap and picked up by prerender ID scanning", () => {
  expect(readFileSync("public/sitemap.xml", "utf8").split(`/product/${id}</loc>`).length - 1).toBe(1);
  const ids = [...readFileSync("src/lib/products.ts", "utf8").matchAll(/(?:^\s+|\{ )id: "([^"]+)"/gm)].map((m) => m[1]);
  expect(ids.filter((value) => value === id)).toHaveLength(1);
});