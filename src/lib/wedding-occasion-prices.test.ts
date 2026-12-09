import { expect, test } from "bun:test";
import { products, productsForCategoryPage } from "./products";
import { productPrice } from "./product-price";
import { jewelleryCategorySections } from "./jewellery-category-page";

const confirmed = [
  ["pink-gold-statement-necklace-set", "Pink & Gold Statement Necklace Set", 3590],
  ["gold-ruby-red-necklace-set", "Gold & Ruby Red Necklace Set", 2750],
  ["pearl-pink-green-ethnic-necklace-set", "Pearl, Pink & Green Ethnic Necklace Set", 3450],
  ["gold-white-pink-kundan-necklace-set", "Gold, White & Pink Kundan Necklace Set", 2750],
  ["multicolor-kundan-stone-pearl-necklace-set", "Multicolor Kundan Stone Pearl Necklace Set", 3750],
  ["royal-purple-beaded-statement-necklace-set", "Royal Purple Beaded Statement Necklace Set", 3550],
  ["multicolor-gemstone-necklace-set", "Multicolor Gemstone Necklace Set", 3150],
] as const;

for (const [id, name, price] of confirmed) {
  test(`${name} has its confirmed price and stays in Wedding & Occasion`, () => {
    const matches = products.filter((product) => product.id === id || product.name === name);
    expect(matches).toHaveLength(1);
    const product = matches[0];
    if (!product) throw new Error(`Missing product ${id}`);
    expect(product.id).toBe(id);
    expect(product.name).toBe(name);
    expect(product.price).toBe(price);
    expect(product.categorySlug).toBe("wedding-occasion-jewellery");
    expect(productsForCategoryPage("wedding-occasion-jewellery").map((item) => item.id)).toContain(id);
    const card = jewelleryCategorySections().find((section) => section.id === "wedding")?.products.find((item) => item.id === id);
    expect(card?.price).toBe(productPrice({ price }));
  });
}
