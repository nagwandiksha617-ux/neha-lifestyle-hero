import { expect, test } from "bun:test";
import { products } from "./products";
import { productPhotos } from "./product-card-photos";
import { productVariantPhotos } from "./product-variants";
import { productPrice } from "./product-price";

const name = "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings";

test("one listing in Necklace Sets at ₹2,940 with six colours, red model photo first", () => {
  const matches = products.filter((p) => p.name === name);
  expect(matches).toHaveLength(1);
  const p = matches[0]!;
  expect(p.categorySlug).toBe("jewellery-sets");
  expect(productPrice(p)).toBe("₹2,940");
  expect(p.colourVariants?.map((c) => c.label)).toEqual(["Red", "Green", "Royal Blue", "Pink", "Yellow", "Light Pink"]);
  expect(productPhotos(p)[0]?.src.split("/").pop()).toBe("red-model.webp");
  for (const c of p.colourVariants ?? []) {
    const files = productVariantPhotos(p, c.id).map((g) => g.src.split("/").pop());
    expect(files).toContain(`${c.id}-display.webp`);
    expect(files.filter((f) => f?.endsWith("-display.webp"))).toEqual([`${c.id}-display.webp`]);
  }
});
