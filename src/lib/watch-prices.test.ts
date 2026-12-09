import { expect, test } from "bun:test";
import { products } from "./products";
import { productPrice } from "./product-price";
import { watchCategorySections } from "./watches-category-page";

const confirmed: Array<[string, string, number]> = [
  ["traditional-gold-kundan-floral-bracelet-watch", "Traditional Gold Kundan Floral Bracelet Watch", 699],
  ["antique-gold-temple-design-bracelet-watch", "Antique Gold Temple Design Bracelet Watch", 750],
  ["royal-ruby-green-stone-gold-bracelet-watch", "Royal Ruby Green Stone Gold Bracelet Watch", 750],
];

test("the three bracelet watches have their confirmed prices and stay in Watches", () => {
  for (const [id, name, price] of confirmed) {
    const matches = products.filter((product) => product.id === id);
    expect(matches.length).toBe(1);
    const product = matches[0]!;
    expect(product.name).toBe(name);
    expect(product.price).toBe(price);
    expect(product.categorySlug).toBe("watches");
    expect(product.category).toBe("Watches");
    expect(product.gallery?.length).toBe(2);
  }
});

test("the Bracelet Watches cards carry the confirmed prices the template formats in INR", () => {
  const cards = watchCategorySections()[0]!.products;
  for (const [id, , price] of confirmed) {
    const card = cards.find((product) => product.id === id);
    expect(card?.price).toBe(price);
    expect(typeof card?.price === "number" ? `₹${card.price.toLocaleString("en-IN")}` : card?.price).toBe(
      productPrice({ price }),
    );
  }
});
