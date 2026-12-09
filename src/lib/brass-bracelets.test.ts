import { expect, test } from "bun:test";
import { products, productsForCategoryPage } from "./products";
import { findCategory } from "./categories";
import { jewelleryCategorySections } from "./jewellery-category-page";
import { productPhotos } from "./product-card-photos";

const confirmed = [
  ["brass-peacock-motif-stone-cuff-bracelet", "Brass Peacock Motif Stone Cuff Bracelet", 640, "peacock"],
  ["brass-multicolor-kundan-style-cuff-bracelet", "Brass Multicolor Kundan-Style Cuff Bracelet", 750, "multicolor"],
] as const;
for (const [id, name, price, photo] of confirmed) {
  test(`${name} has its confirmed price, Brass material and correctly matched model-first gallery`, () => {
    const matches = products.filter((p) => p.id === id || p.name === name);
    expect(matches).toHaveLength(1);
    const product = matches[0];
    if (!product) throw new Error(`Missing ${id}`);
    expect(product.name).toBe(name);
    expect(product.price).toBe(price);
    expect(product.material).toBe("Brass");
    expect(product.categorySlug).toBe("brass-bracelets-kadas");
    expect(productPhotos(product).map((p) => p.src.split("/").pop())).toEqual([`${photo}-model.png`, `${photo}-display.webp`]);
    expect(product.image).toBe(product.gallery?.[0]?.src ?? null);
    expect(productsForCategoryPage("watches").some((p) => p.id === id)).toBe(false);
  });
}
test("the separate Brass Bracelets & Kadas category contains exactly the two approved products", () => {
  expect(findCategory("brass-bracelets-kadas")?.name).toBe("Brass Bracelets & Kadas");
  expect(productsForCategoryPage("brass-bracelets-kadas").map((p) => p.id)).toEqual(confirmed.map(([id]) => id));
  const section = jewelleryCategorySections().find((s) => s.id === "brass-bracelets-kadas");
  expect(section?.viewAllHref).toBe("/category/brass-bracelets-kadas");
  expect(section?.products.map((p) => p.price)).toEqual(["₹640", "₹750"]);
});
