import { expect, test } from "bun:test";
import { categories, findCategory } from "./categories";
import { products, productsForCategoryPage } from "./products";
import { watchCategories } from "./watches";

const watches: Array<[string, string, string, number]> = [
  ["Traditional Gold Kundan Floral Bracelet Watch", "kundan-floral-watch", "jpg", 699],
  ["Antique Gold Temple Design Bracelet Watch", "temple-watch", "jpg", 750],
  ["Royal Ruby Green Stone Gold Bracelet Watch", "ruby-green-watch", "png", 750],
];

test("Watches is a distinct category page", () => {
  expect(watchCategories.map((c) => c.slug)).toEqual(["watches"]);
  expect(findCategory("watches")?.name).toBe("Watches");
});

test("Watches appears in Shop by Category after the existing cards, which keep their order", () => {
  expect(categories.map((c) => c.slug)).toEqual(["bags", "jewellery", "party-clutch-bags", "watches"]);
  expect(categories.find((c) => c.slug === "watches")?.image).toContain("kundan-floral-watch-model.png");
});

test("Watches lists exactly the three bracelet watches in requested order", () => {
  const listed = productsForCategoryPage("watches");
  expect(listed.map((p) => p.name)).toEqual(watches.map(([name]) => name));
  expect(new Set(listed.map((p) => p.id)).size).toBe(3);
});

for (const [name, prefix, displayExt, price] of watches) {
  test(`${name} keeps its own display photo first and worn photo second, with its confirmed price`, () => {
    const product = products.find((p) => p.name === name);
    expect(product?.gallery?.map((photo) => photo.src.split("/").pop())).toEqual([`${prefix}-display.${displayExt}`, `${prefix}-model.png`]);
    expect(product?.image).toBe(product?.gallery?.[0]?.src);
    expect(product?.categorySlug).toBe("watches");
    expect(product?.description).toBeUndefined();
    expect(product?.price).toBe(price);
    expect(product).not.toHaveProperty("materials");
    expect(product).not.toHaveProperty("discount");
  });
}
