import { describe, expect, test } from "bun:test";
import { jewelleryCategorySections } from "./jewellery-category-page";
import { products } from "./products";
import { productPhotos } from "./product-card-photos";

const confirmedCardPrices: Record<string, string> = {
  "brass-peacock-motif-stone-cuff-bracelet": "₹640",
  "brass-multicolor-kundan-style-cuff-bracelet": "₹750",
  "pink-gold-statement-necklace-set": "₹3,590",
  "gold-ruby-red-necklace-set": "₹2,750",
  "pearl-pink-green-ethnic-necklace-set": "₹3,450",
  "gold-white-pink-kundan-necklace-set": "₹2,750",
  "multicolor-kundan-stone-pearl-necklace-set": "₹3,750",
  "royal-purple-beaded-statement-necklace-set": "₹3,550",
  "multicolor-gemstone-necklace-set": "₹3,150",
  "blue-stone-oxidised-silver-jhumka-earrings": "₹480",
  "antique-silver-gold-tone-chain-jhumka-earrings": "₹780",
  "ruby-red-oxidised-silver-long-jhumka-earrings": "₹650",
  "emerald-green-oxidised-silver-long-jhumka-earrings": "₹650",
  "emerald-green-stone-gold-pearl-jhumka-earrings": "₹770",
  "traditional-green-red-stone-gold-pearl-long-earrings": "₹980",
  "peacock-design-pink-green-gold-jhumka-earrings": "₹980",
  "brass-floral-hoop-jhumka-earrings": "₹550",
  "brass-lotus-floral-drop-earrings": "₹349",
  "brass-round-motif-chain-jhumka-earrings": "₹985",
  "navy-blue-silver-crystal-necklace-set": "₹1,150",
  "gold-multi-layer-ruby-necklace-set": "₹2,840",
  "green-pink-peacock-designer-necklace-set": "₹2,840",
  "maroon-deer-pendant-statement-necklace-set": "₹3,140",
  "antique-gold-temple-elephant-necklace-set": "₹1,299",
  "gold-black-pink-beaded-statement-necklace-set": "₹1,150",
  "green-white-pearl-long-necklace-set": "₹1,480",
  "green-gold-traditional-long-necklace-set": "₹1,699",
  "golden-green-medallion-necklace-set": "₹550",
  "black-krishna-face-pendant-necklace-set": "₹645",
  "traditional-green-meenakari-gold-necklace-set": "₹980",
  "multicolor-geometric-pendant-necklace-set": "₹2,650",
  "navy-blue-floral-statement-necklace-set": "₹2,850",
  "green-deer-motif-necklace-set": "₹3,140",
  "multicolor-stone-statement-necklace-set": "₹1,580",
  "antique-silver-oxidised-floral-necklace-set": "₹550",
  "maroon-thread-green-stone-oxidised-necklace-set": "₹960",
  "antique-silver-oxidised-cascade-necklace-set": "₹480",
  "silver-floral-pearl-pendant-necklace-set": "₹480",
  "antique-silver-elephant-motif-necklace-set": "₹480",
  "brass-kundan-elephant-motif-beaded-necklace-set": "₹2,940",
  "multicolour-elephant-pendant-pearl-necklace-set": "₹2,460",
  "antique-silver-gold-coin-pendant-necklace-set": "₹480",
  "green-stone-butterfly-pendant-necklace-set": "₹580",
};

describe("Jewellery CategoryPage data", () => {
  test("keeps existing sections in order with the separate Brass category", () => {
    const sections = jewelleryCategorySections();
    expect(sections.map((section) => section.id)).toEqual(["earrings", "necklace-sets", "brass-bracelets-kadas", "ethnic", "wedding"]);
    expect(sections.find((section) => section.id === "bracelets")).toBeUndefined();
  });

  test("renames the Ethnic section to Oxidised with the owner-confirmed copy", () => {
    const section = jewelleryCategorySections().find((item) => item.id === "ethnic");
    if (!section) throw new Error("Missing the Oxidised section");
    expect(section.title).toBe("Oxidised");
    expect(section.description).toBe("Discover oxidised jewellery for traditional, festive and everyday looks.");
    expect(section.viewAllHref).toBe("/category/ethnic-jewellery");
    expect(jewelleryCategorySections().find((item) => item.id === "wedding")?.title).toBe("Wedding & Occasion");
  });

  test("uses existing sub-category assignments without reassigning other products", () => {
    const sections = jewelleryCategorySections();
    const slugs = ["earrings", "jewellery-sets", "brass-bracelets-kadas", "ethnic-jewellery", "wedding-occasion-jewellery"];
    sections.forEach((section, index) => {
      const sourceIds = products.filter((product) => product.categorySlug === slugs[index]).map((product) => product.id);
      const cardIds = section.products.map((product) => product.id);
      expect(section.id === "earrings" ? [...cardIds].sort() : cardIds).toEqual(section.id === "earrings" ? [...sourceIds].sort() : sourceIds);
      expect(section.viewAllHref).toBe(`/category/${slugs[index]}`);
    });
  });

  test("passes every original photo, model-first, and existing product detail URLs", () => {
    const cards = jewelleryCategorySections().flatMap((section) => section.products);
    expect(cards.length).toBe(43);
    for (const card of cards) {
      const product = products.find((item) => item.id === card.id);
      if (!product) throw new Error(`Missing original product ${card.id}`);
      expect(card.name).toBe(product.name);
      expect(card.href).toBe(`/product/${encodeURIComponent(product.id)}`);
      expect(card.images).toEqual(productPhotos(product).map((photo) => photo.src));
      expect(card.image).toBe(card.images[0] ?? null);
      expect(card.image2).toBe(card.images[1] ?? null);
      expect(card.price).toBe(confirmedCardPrices[card.id] ?? "Price to be updated");
    }
  });

  test("the three new necklace sets keep approved categories and matched display/model photo pairs", () => {
    const expected = [
      ["multicolor-gemstone-necklace-set", "Multicolor Gemstone Necklace Set", "multicolor-gemstone-display.webp", "multicolor-gemstone-model.webp"],
      ["green-deer-motif-necklace-set", "Green Deer Motif Necklace Set", "green-deer-display.webp", "green-deer-model.webp"],
      ["multicolor-stone-statement-necklace-set", "Multicolor Stone Statement Necklace Set", "multicolor-statement-display.webp", "multicolor-statement-model.webp"],
    ] as const;
    for (const [id, name, displayFile, modelFile] of expected) {
      const product = products.find((item) => item.id === id);
      if (!product) throw new Error(`Missing product ${id}`);
      expect(product.name).toBe(name);
      expect(product.categorySlug).toBe(id === "multicolor-gemstone-necklace-set" ? "wedding-occasion-jewellery" : "jewellery-sets");
      expect(product.price).toBe(id === "green-deer-motif-necklace-set" ? 3140 : id === "multicolor-stone-statement-necklace-set" ? 1580 : 3150);
      const files = product.gallery?.map((photo) => photo.src.split("/").pop());
      expect(files).toEqual([displayFile, modelFile]);
      expect(product.image).toBe(product.gallery?.[0]?.src ?? null);
    }
  });
});