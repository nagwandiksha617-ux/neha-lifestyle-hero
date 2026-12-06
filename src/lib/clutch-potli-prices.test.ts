/// <reference types="bun" />
import { expect, test } from "bun:test";
import { products, productsForCategoryPage } from "./products";
import { productPrice } from "./product-price";
import { partyClutchCategorySections } from "./party-clutch-category-page";

const confirmed = [
  ["na-4", "Silver Finish Brass Shell Embellished Clutch", 1550, "clutch-bags", "₹1,550", "shell-1-model.png"],
  ["elegant-waist-clutch-silver", "Silver Finish Brass Elegant Waist Clutch", 1550, "clutch-bags", "₹1,550", "silver-4-worn.png"],
  ["elegant-waist-clutch-gold", "Golden Brass Elegant Waist Clutch", 1550, "clutch-bags", "₹1,550", "gold-3-worn.png"],
  ["gold-embellished-round-handle-clutch", "Golden Brass Round Handle Clutch", 1750, "clutch-bags", "₹1,750", "grc-1-model.png"],
  ["golden-traditional-potli-bag", "Golden Brass Traditional Potli Bag", 1530, "potli-bags", "₹1,530", "gtp-1-model.png"],
  ["silver-potli-bag", "Silver Finish Brass Potli Bag", 1350, "potli-bags", "₹1,350", "silver-potli-1-model-pink.png"],
  ["golden-traditional-designer-potli-bag", "Golden Brass Traditional Designer Potli Bag", 1450, "potli-bags", "₹1,450", "golden-potli-1-hand.png"],
  ["na-5", "Red & Green Velvet Potli Bag", 1840, "potli-bags", "₹1,840", "velvet-potli-1-model.png"],
  ["maroon-potli-bag", "Maroon Potli Bag", 1840, "potli-bags", "₹1,840", "maroon-potli-1-model.png"],
] as const;

for (const [id, name, price, category, formatted, photo] of confirmed) {
  test(`${id} retains its matching photo and category with confirmed name and INR ${price}`, () => {
    const matches = products.filter((product) => product.id === id);
    expect(matches).toHaveLength(1);
    const product = matches[0];
    if (!product) throw new Error(`Missing product ${id}`);
    expect(product.name).toBe(name);
    expect(product.price).toBe(price);
    expect(productPrice(product)).toBe(formatted);
    expect(product.bagCategorySlug).toBe(category);
    expect(product.categorySlug).toBe("party-clutch-bags");
    expect(product.image?.split("/").pop()).toBe(photo);
    const firstPhoto = product.gallery?.[0];
    if (!firstPhoto) throw new Error(`Missing gallery ${id}`);
    expect(product.image).toBe(firstPhoto.src);
    expect(productsForCategoryPage(category).some((item) => item.id === id)).toBe(true);
    const card = partyClutchCategorySections().flatMap((section) => section.products).find((item) => item.id === id);
    expect(card?.name).toBe(name);
    expect(card?.price).toBe(price);
  });
}