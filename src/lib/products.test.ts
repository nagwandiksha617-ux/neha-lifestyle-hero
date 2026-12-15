/// <reference types="bun" />
import { describe, expect, test } from "bun:test";

import { newArrivals, products, productsForCategoryPage } from "./products";
import { productPrice } from "./product-price";

describe("Confirmed Tote and Handbag prices", () => {
  const confirmed = [
    ["Beige & Black Monogram Tote Bag", "tote-bags", 599],
    ["Beige & Black Printed Tote Bag", "tote-bags", 599],
    ["Cream Beige Tote Bag with Gold Chain Handles", "tote-bags", 599],
    ["Brown Checkered Crossbody Bag with Mini Pouch", "handbags", 749],
    ["Blue Printed Crossbody Bag with Mini Pouch", "handbags", 749],
    ["White Checkered Crossbody Bag with Mini Pouch", "handbags", 749],
    ["Olive Green Beige Printed Shoulder Bag", "handbags", 1150],
    ["Brown Beige Printed Shoulder Bag", "handbags", 1150],
    ["Sky Blue Crossbody Bag with Mini Pouch", "handbags", 749],
  ] as const;

  for (const [name, category, price] of confirmed) {
    test(`${name} is uniquely matched in ${category} at INR ${price}`, () => {
      const matches = products.filter((p) => p.name === name);
      expect(matches).toHaveLength(1);
      const product = matches[0];
      if (!product) throw new Error(`Missing confirmed product: ${name}`);
      expect(product?.bagCategorySlug).toBe(category);
      expect(product?.price).toBe(price);
      expect(productsForCategoryPage(category).map((p) => p.id)).toContain(product.id);
    });
  }

  test("unrelated products retain unconfirmed prices", () => {
    const names = new Set<string>([
      ...confirmed.map(([name]) => name),
      "Silver Finish Brass Shell Embellished Clutch",
      "Silver Finish Brass Elegant Waist Clutch",
      "Golden Brass Elegant Waist Clutch",
      "Golden Brass Round Handle Clutch",
      "Golden Brass Traditional Potli Bag",
      "Silver Finish Brass Potli Bag",
      "Golden Brass Traditional Designer Potli Bag",
      "Red & Green Velvet Potli Bag",
      "Maroon Potli Bag",
      "Blue Stone Oxidised Silver Brass Jhumka Earrings",
      "Antique Silver Gold-Tone Chain Brass Jhumka Earrings",
      "Ruby Red Oxidised Silver Brass Long Jhumka Earrings",
      "Emerald Green Oxidised Silver Brass Long Jhumka Earrings",
      "Emerald Green Stone Gold Pearl Jhumka Earrings",
      "Traditional Green Red Stone Gold Pearl Long Earrings",
      "Peacock Design Pink Green Gold Jhumka Earrings",
      "Brass Floral Hoop Jhumka Earrings",
      "Brass Lotus Floral Drop Earrings",
      "Brass Round Motif Chain Jhumka Earrings",
      "Navy Blue & Silver AD Crystal Necklace Set",
      "Gold Multi-Layer Ruby Brass Necklace Set",
      "Green & Pink Peacock Designer Necklace Set",
      "Maroon Deer Pendant Statement Necklace Set",
      "Antique Gold Temple Elephant Necklace Set",
      "Gold, Black & Pink Beaded Statement Necklace Set",
      "Green & White Pearl Long Necklace Set",
      "Green & Gold Traditional Long Necklace Set",
      "Golden Green Medallion Necklace Set",
      "Black Krishna Face Pendant Necklace Set",
      "Traditional Green Meenakari Gold Necklace Set",
      "Turquoise Stone Multicolor Geometric Pendant Necklace Set",
      "Turquoise Stone Navy Blue Floral Statement Necklace Set",
      "Green Deer Motif Necklace Set",
      "Multicolor Stone Statement Necklace Set",
      "Antique Silver Oxidised Floral Necklace Set",
      "Maroon Thread & Green Stone Oxidised Necklace Set",
      "Antique Silver Oxidised Cascade Necklace Set",
      "Silver Floral Pearl Pendant Necklace Set",
      "Antique Silver Elephant Motif Necklace Set",
      "Antique Silver Gold Coin Pendant Necklace Set",
      "Green Stone Butterfly Pendant Necklace Set",
      "Pink & Gold Statement Necklace Set",
      "Gold & Ruby Red Necklace Set",
      "Pearl, Pink & Green Ethnic Necklace Set",
      "Gold, White & Pink Kundan Necklace Set",
      "Multicolor Kundan Stone Pearl Necklace Set",
      "Royal Purple Beaded Statement Necklace Set",
      "Multicolor Gemstone Necklace Set",
      "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings",
      "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings",
      "Brass Peacock Motif Stone Cuff Bracelet",
      "Brass Multicolor Kundan-Style Cuff Bracelet",
      "Traditional Gold Kundan Floral Bracelet Watch",
      "Antique Gold Temple Design Bracelet Watch",
      "Royal Ruby Green Stone Gold Bracelet Watch",
    ]);
    expect(products.filter((p) => !names.has(p.name)).every((p) => p.price === undefined)).toBe(true);
  });

  test("formats confirmed INR prices and leaves missing prices pending", () => {
    expect(productPrice({ price: 599 })).toBe("₹599");
    expect(productPrice({ price: 749 })).toBe("₹749");
    expect(productPrice({ price: 1150 })).toBe("₹1,150");
    expect(productPrice({})).toBe("Price to be updated");
  });
});

describe("Party & Clutch Bags listing", () => {
  test("lists every product assigned to the Party & Clutch Bags category", () => {
    expect(productsForCategoryPage("party-clutch-bags").map((p) => [p.name, p.colour])).toEqual([
      ["Silver Finish Brass Shell Embellished Clutch", undefined],
      ["Silver Finish Brass Elegant Waist Clutch", "Silver"],
      ["Golden Brass Elegant Waist Clutch", "Gold"],
      ["Golden Brass Traditional Potli Bag", undefined],
      ["Silver Finish Brass Potli Bag", undefined],
      ["Golden Brass Traditional Designer Potli Bag", undefined],
      ["Maroon Potli Bag", undefined],
      ["Golden Brass Round Handle Clutch", undefined],
      ["Red & Green Velvet Potli Bag", undefined],
    ]);
  });

  test("Golden Brass Traditional Potli Bag has its 4 photos, model photo first", () => {
    const bag = products.find((p) => p.id === "golden-traditional-potli-bag");
    expect(bag?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["gtp-1-model.png", "gtp-2-front.jpg", "gtp-3-open.jpg", "gtp-4-front.jpg"]);
    expect(bag?.image).toBe(bag?.gallery?.[0]?.src);
    expect(bag?.newArrival).toBeUndefined();
  });

  test("Golden Crescent Handbag is removed from the catalogue", () => {
    expect(products.some((p) => p.id === "golden-crescent-handbag")).toBe(false);
    expect(products.some((p) => p.name === "Golden Crescent Handbag")).toBe(false);
  });

  test("Golden Potli Bag has its 3 golden photos, hand-held photo first", () => {
    const potli = products.find((p) => p.id === "golden-traditional-designer-potli-bag");
    const files = potli?.gallery?.map((g) => g.src.split("/").pop());
    expect(files).toEqual(["golden-potli-1-hand.png", "golden-potli-2-standalone.png", "golden-potli-3-jewellery.png"]);
    expect(potli?.image).toBe(potli?.gallery?.[0]?.src);
  });

  test("Silver Finish Brass Potli Bag is separate with its 3 silver photos, model photo first", () => {
    const potli = products.find((p) => p.id === "silver-potli-bag");
    const files = potli?.gallery?.map((g) => g.src.split("/").pop());
    expect(files).toEqual(["silver-potli-1-model-pink.png", "silver-potli-2-front.jpg", "silver-potli-3-handle.jpg"]);
    expect(potli?.image).toBe(potli?.gallery?.[0]?.src);
  });

  test("Silver Finish Brass Shell Embellished Clutch has its 4 photos in order, model photo first", () => {
    const shell = products.find((p) => p.id === "na-4");
    expect(shell?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["shell-1-model.png", "shell-2-open.jpg", "shell-3-angled.jpg", "shell-4-chain.jpg"]);
    expect(shell?.image).toBe(shell?.gallery?.[0]?.src);
    expect(shell?.categorySlug).toBe("party-clutch-bags");
  });

  test("Silver Elegant Waist Clutch has only its 4 silver photos, model photo first", () => {
    const silver = products.find((p) => p.id === "elegant-waist-clutch-silver");
    const files = silver?.gallery?.map((g) => g.src.split("/").pop());
    expect(files).toEqual(["silver-4-worn.png", "silver-1-front.jpg", "silver-2-side.jpg", "silver-3-open.jpg"]);
    expect(silver?.image).toBe(silver?.gallery?.[0]?.src);
  });

  test("Gold Elegant Waist Clutch has only its 3 gold photos, model photo first", () => {
    const gold = products.find((p) => p.id === "elegant-waist-clutch-gold");
    const files = gold?.gallery?.map((g) => g.src.split("/").pop());
    expect(files).toEqual(["gold-3-worn.png", "gold-1-front.jpg", "gold-2-open.jpg"]);
    expect(gold?.image).toBe(gold?.gallery?.[0]?.src);
  });

  test("Elegant Waist Clutch listings are not added to New Arrivals", () => {
    expect(newArrivals().map((p) => p.name)).not.toContain("Elegant Waist Clutch");
  });

  test("a newly added clutch appears automatically", () => {
    products.push({ id: "test-clutch", name: "Test Clutch", category: "Party & Clutch Bags", categorySlug: "party-clutch-bags", image: null });
    try {
      expect(productsForCategoryPage("party-clutch-bags").map((p) => p.id)).toContain("test-clutch");
    } finally {
      products.pop();
    }
  });

  test("Jewellery and Bags pages are not given a product listing", () => {
    expect(productsForCategoryPage("jewellery")).toEqual([]);
    expect(productsForCategoryPage("bags")).toEqual([]);
  });

  test("Red & Green Velvet Potli Bag has its 3 photos, model photo first", () => {
    const bag = products.find((p) => p.id === "na-5");
    expect(bag?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["velvet-potli-1-model.png", "velvet-potli-2-green.png", "velvet-potli-3-green-maroon.jpg"]);
    expect(bag?.image).toBe(bag?.gallery?.[0]?.src);
  });

  test("Maroon Potli Bag has its 2 photos, model photo first, not in New Arrivals", () => {
    const bag = products.find((p) => p.id === "maroon-potli-bag");
    expect(bag?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["maroon-potli-1-model.png", "maroon-potli-2-white.png"]);
    expect(bag?.image).toBe(bag?.gallery?.[0]?.src);
    expect(bag?.newArrival).toBeUndefined();
  });

  test("Green Pearl Embroidered Potli Bag is removed from the website", () => {
    expect(products.find((p) => p.id === "na-6")).toBeUndefined();
    expect(products.some((p) => p.name === "Green Pearl Embroidered Potli Bag")).toBe(false);
  });

  test("New Arrivals is empty until new products are provided", () => {
    expect(newArrivals()).toEqual([]);
  });

  test("the two owned former New Arrivals products remain listed on the website", () => {
    const ids = ["na-4", "na-5"];
    for (const id of ids) {
      expect(products.find((p) => p.id === id)).toBeDefined();
    }
  });

  test("the four jewellery and watch products stay listed but out of New Arrivals", () => {
    const ids = ["emerald-green-stone-gold-pearl-jhumka-earrings", "royal-ruby-green-stone-gold-bracelet-watch", "navy-blue-floral-statement-necklace-set", "royal-purple-beaded-statement-necklace-set"];
    for (const id of ids) {
      expect(products.find((p) => p.id === id)).toBeDefined();
      expect(newArrivals().map((p) => p.id)).not.toContain(id);
    }
  });
});

describe("Bags menu categories", () => {
  const names = (slug: string) => productsForCategoryPage(slug).map((p) => [p.name, p.colour]);

  test("Clutch Bags lists only the clutch products", () => {
    expect(names("clutch-bags")).toEqual([
      ["Silver Finish Brass Shell Embellished Clutch", undefined],
      ["Silver Finish Brass Elegant Waist Clutch", "Silver"],
      ["Golden Brass Elegant Waist Clutch", "Gold"],
      ["Golden Brass Round Handle Clutch", undefined],
    ]);
  });

  test("Golden Brass Round Handle Clutch keeps only its model photo and golden paisley product photo", () => {
    const matches = products.filter((p) => p.name === "Golden Brass Round Handle Clutch");
    expect(matches).toHaveLength(1);
    const clutch = matches[0];
    if (!clutch) throw new Error("Missing product: Golden Brass Round Handle Clutch");
    expect(clutch.id).toBe("gold-embellished-round-handle-clutch");
    expect(clutch.bagCategorySlug).toBe("clutch-bags");
    expect(clutch.categorySlug).toBe("party-clutch-bags");
    const photo = clutch.gallery?.[0];
    if (!photo) throw new Error("Golden Brass Round Handle Clutch has no photo");
    expect(clutch.gallery?.map((g) => g.src.split("/").pop())).toEqual(["grc-1-model.png", "grc-2-paisley.png"]);
    expect(new Set(clutch.gallery?.map((g) => g.src)).size).toBe(2);
    expect(clutch.image).toBe(photo.src);
    expect(clutch.price).toBe(1750);
    expect(clutch.material).toBeUndefined();
    expect(clutch.description).toBeUndefined();
    expect(productPrice(clutch)).toBe("₹1,750");
    expect(clutch.newArrival).toBeUndefined();
  });

  test("Potli Bags lists only the potli products", () => {
    expect(names("potli-bags")).toEqual([
      ["Golden Brass Traditional Potli Bag", undefined],
      ["Silver Finish Brass Potli Bag", undefined],
      ["Golden Brass Traditional Designer Potli Bag", undefined],
      ["Maroon Potli Bag", undefined],
      ["Red & Green Velvet Potli Bag", undefined],
    ]);
  });

  test("Tote Bags lists the tote products with their own photos", () => {
    expect(names("tote-bags")).toEqual([["Cream Beige Tote Bag with Gold Chain Handles", undefined], ["Beige & Black Printed Tote Bag", undefined], ["Beige & Black Monogram Tote Bag", undefined]]);
    expect(products.find((p) => p.id === "cream-beige-tote-bag-gold-chain")?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["cbt-1-lifestyle.png", "cbt-2-back.png", "cbt-3-side.png"]);
    expect(products.find((p) => p.id === "beige-black-printed-tote-bag")?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["bbt-d1-front.png", "bbt-d2-side.png", "bbt-d4-model.png", "bbt-d5-model.png"]);
    expect(names("handbags")).toEqual([
      ["Brown Checkered Crossbody Bag with Mini Pouch", undefined],
      ["Blue Printed Crossbody Bag with Mini Pouch", undefined],
      ["White Checkered Crossbody Bag with Mini Pouch", undefined],
      ["Olive Green Beige Printed Shoulder Bag", undefined],
      ["Brown Beige Printed Shoulder Bag", undefined],
      ["Sky Blue Crossbody Bag with Mini Pouch", undefined],
    ]);
  });

  test("Monogram Tote uses its model photo as main image, followed by front and bottom", () => {
    const bag = products.find((p) => p.id === "beige-black-monogram-tote-bag");
    expect(bag?.image?.split("/").pop()).toBe("bbm-3-model.png");
    expect(bag?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["bbm-3-model.png", "bbm-1-front.png", "bbm-2-bottom.png"]);
    expect(bag?.image).toBe(bag?.gallery?.[0]?.src);
  });

  test("Blue and White crossbody bags keep only their own photos", () => {
    const files = (id: string) => products.find((p) => p.id === id)?.gallery?.map((g) => g.src.split("/").pop());
    expect(files("blue-printed-crossbody-bag")).toEqual(["bpc-1-model.png", "bpc-2-front.png", "bpc-3-back.png", "bpc-4-side.png"]);
    expect(files("white-checkered-crossbody-bag")).toEqual(["wcc-1-model.png", "wcc-2-front.png", "wcc-3-back.png"]);
    expect(files("olive-green-beige-printed-shoulder-bag")).toEqual(["obs-1-model.png", "obs-2-front.png", "obs-3-back.png", "obs-4-bottom.png"]);
    expect(files("brown-beige-printed-shoulder-bag")).toEqual(["bbs-1-model.png", "bbs-2-front.png", "bbs-3-back.png"]);
    expect(files("sky-blue-crossbody-bag")).toEqual(["sbc-1-model.png", "sbc-2-front.png", "sbc-3-back.png"]);
  });

  test("Brown Checkered Crossbody has its 3 photos, model collage first, price pending", () => {
    const bag = products.find((p) => p.id === "brown-checkered-crossbody-bag");
    expect(bag?.gallery?.map((g) => g.src.split("/").pop())).toEqual(["bcc-1-model.png", "bcc-2-front.png", "bcc-3-back.png"]);
    expect(bag?.image).toBe(bag?.gallery?.[0]?.src);
    expect(bag?.newArrival).toBeUndefined();
  });

  test("no product is duplicated", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

for (const [id, name] of [
  ["na-1", "Peacock Pearl Jhumka Earrings"],
  ["na-2", "Green Stone Jhumka Earrings"],
] as const) {
  test(`${name} is removed because the owner does not own it`, () => {
    expect(products.filter((product) => product.id === id || product.name === name)).toEqual([]);
  });
}

test("owned jewellery products follow the approved category totals including the two single-listing elephant sets", () => {
  expect(products.filter((product) => product.categorySlug === "jewellery-sets")).toHaveLength(17);
  expect(products.filter((product) => product.categorySlug === "earrings")).toHaveLength(10);
  expect(products.filter((product) => product.categorySlug === "ethnic-jewellery")).toHaveLength(7);
  expect(products.filter((product) => product.categorySlug === "wedding-occasion-jewellery")).toHaveLength(7);
});
