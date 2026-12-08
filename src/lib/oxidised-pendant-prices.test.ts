import { expect, test } from "bun:test";
import { products, productsForCategoryPage } from "./products";
import { productPrice } from "./product-price";
import { jewelleryCategorySections } from "./jewellery-category-page";

const confirmed = [
  ["antique-silver-elephant-motif-necklace-set", "Antique Silver Elephant Motif Necklace Set", 480],
  ["antique-silver-gold-coin-pendant-necklace-set", "Antique Silver Gold Coin Pendant Necklace Set", 480],
  ["green-stone-butterfly-pendant-necklace-set", "Green Stone Butterfly Pendant Necklace Set", 580],
] as const;

for (const [id, name, price] of confirmed) {
  test(`${name} has its exact confirmed price and stays in Oxidised`, () => {
    const matches = products.filter((product) => product.id === id);
    expect(matches).toHaveLength(1);
    expect(products.filter((product) => product.name === name)).toHaveLength(1);
    const product = matches[0];
    if (!product) throw new Error(`Missing product ${id}`);
    expect(product.name).toBe(name);
    expect(product.price).toBe(price);
    expect(product.categorySlug).toBe("ethnic-jewellery");
    expect(productsForCategoryPage("ethnic-jewellery").map((item) => item.id)).toContain(id);
    const card = jewelleryCategorySections().flatMap((section) => section.products).find((item) => item.id === id);
    expect(card?.name).toBe(name);
    expect(card?.price).toBe(productPrice({ price }));
  });
}
