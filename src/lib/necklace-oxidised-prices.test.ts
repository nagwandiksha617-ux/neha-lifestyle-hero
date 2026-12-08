import { expect, test } from "bun:test";
import { products, productsForCategoryPage } from "./products";
import { productPrice } from "./product-price";
import { jewelleryCategorySections } from "./jewellery-category-page";

const confirmed = [
  [
    "golden-green-medallion-necklace-set",
    "Golden Green Medallion Necklace Set",
    550,
    "jewellery-sets"
  ],
  [
    "black-krishna-face-pendant-necklace-set",
    "Black Krishna Face Pendant Necklace Set",
    645,
    "jewellery-sets"
  ],
  [
    "traditional-green-meenakari-gold-necklace-set",
    "Traditional Green Meenakari Gold Necklace Set",
    980,
    "jewellery-sets"
  ],
  [
    "multicolor-geometric-pendant-necklace-set",
    "Turquoise Stone Multicolor Geometric Pendant Necklace Set",
    2650,
    "jewellery-sets"
  ],
  [
    "navy-blue-floral-statement-necklace-set",
    "Turquoise Stone Navy Blue Floral Statement Necklace Set",
    2850,
    "jewellery-sets"
  ],
  [
    "green-deer-motif-necklace-set",
    "Green Deer Motif Necklace Set",
    3140,
    "jewellery-sets"
  ],
  [
    "multicolor-stone-statement-necklace-set",
    "Multicolor Stone Statement Necklace Set",
    1580,
    "jewellery-sets"
  ],
  [
    "antique-silver-oxidised-floral-necklace-set",
    "Antique Silver Oxidised Floral Necklace Set",
    550,
    "ethnic-jewellery"
  ],
  [
    "maroon-thread-green-stone-oxidised-necklace-set",
    "Maroon Thread & Green Stone Oxidised Necklace Set",
    960,
    "ethnic-jewellery"
  ],
  [
    "antique-silver-oxidised-cascade-necklace-set",
    "Antique Silver Oxidised Cascade Necklace Set",
    480,
    "ethnic-jewellery"
  ],
  [
    "silver-floral-pearl-pendant-necklace-set",
    "Silver Floral Pearl Pendant Necklace Set",
    480,
    "ethnic-jewellery"
  ]
] as const;

for (const [id, name, price, categorySlug] of confirmed) {
  test(`${name} has its exact confirmed price and existing category`, () => {
    const matches = products.filter((product) => product.id === id);
    expect(matches).toHaveLength(1);
    expect(products.filter((product) => product.name === name)).toHaveLength(1);
    const product = matches[0];
    if (!product) throw new Error(`Missing product ${id}`);
    expect(product.name).toBe(name);
    expect(product.price).toBe(price);
    expect(product.categorySlug).toBe(categorySlug);
    expect(productsForCategoryPage(categorySlug).map((item) => item.id)).toContain(id);
    const card = jewelleryCategorySections().flatMap((section) => section.products).find((item) => item.id === id);
    expect(card?.name).toBe(name);
    expect(card?.price).toBe(productPrice({ price }));
  });
}
