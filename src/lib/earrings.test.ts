import { expect, test } from "bun:test";
import { products, productsForCategoryPage } from "./products";

const earrings: Array<[string, string, number | undefined]> = [
  ["Blue Stone Oxidised Silver Brass Jhumka Earrings", "blue-stone-jhumka", 480],
  ["Antique Silver Gold-Tone Chain Brass Jhumka Earrings", "gold-chain-jhumka", 780],
  ["Ruby Red Oxidised Silver Brass Long Jhumka Earrings", "ruby-red-jhumka", 650],
  ["Emerald Green Oxidised Silver Brass Long Jhumka Earrings", "emerald-green-jhumka", 650],
  ["Emerald Green Stone Gold Pearl Jhumka Earrings", "emerald-green-pearl-jhumka", undefined],
  ["Traditional Green Red Stone Gold Pearl Long Earrings", "green-red-long-pearl-earrings", undefined],
  ["Peacock Design Pink Green Gold Jhumka Earrings", "peacock-pink-green-jhumka", undefined],
];

test("Earrings retains the original seven listings and appends only three approved designs", () => {
  const listed = productsForCategoryPage("earrings");
  expect(listed.slice(0, 7).map((p) => p.name)).toEqual(earrings.map(([name]) => name));
  expect(listed.slice(7).map((p) => p.name)).toEqual(["Brass Floral Hoop Jhumka Earrings", "Brass Lotus Floral Drop Earrings", "Brass Round Motif Chain Jhumka Earrings"]);
  expect(new Set(listed.map((p) => p.id)).size).toBe(10);
});

for (const [name, prefix, price] of earrings) {
  test(`${name} keeps its own display photo first and model photo second, with its confirmed or pending price`, () => {
    const product = products.find((p) => p.name === name);
    expect(product?.gallery?.map((photo) => photo.src.split("/").pop())).toEqual([`${prefix}-display.jpg`, `${prefix}-model.png`]);
    expect(product?.image).toBe(product?.gallery?.[0]?.src);
    expect(product?.categorySlug).toBe("earrings");
    expect(product?.description).toBeUndefined();
    expect(product?.price).toBe(price);
    expect(product).not.toHaveProperty("materials");
    expect(product).not.toHaveProperty("discount");
  });
}

test("Earrings listings are not added to New Arrivals", () => {
  expect(products.filter((p) => p.newArrival).map((p) => p.name)).not.toContain("Blue Stone Oxidised Silver Brass Jhumka Earrings");
});
