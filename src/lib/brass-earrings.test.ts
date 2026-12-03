import { expect, test } from "bun:test";
import { products, productsForCategoryPage } from "./products";
import { productCardPhoto, productPhotos } from "./product-card-photos";
import { productVariantPhotos } from "./product-variants";
import { productPrice } from "./product-price";
import { jewelleryCategorySections } from "./jewellery-category-page";

const approved = [
  { id: "brass-floral-hoop-jhumka-earrings", name: "Brass Floral Hoop Jhumka Earrings", files: ["floral-hoop-black-model.webp", "floral-hoop-black-display.webp", "floral-hoop-red-display.webp", "floral-hoop-turquoise-blue-display.webp"], colours: ["Black", "Red", "Turquoise Blue"], price: 550, display: "₹550" },
  { id: "brass-lotus-floral-drop-earrings", name: "Brass Lotus Floral Drop Earrings", files: ["lotus-floral-model.webp", "lotus-floral-display.webp"], colours: ["Yellow & Red"], price: 349, display: "₹349" },
  { id: "brass-round-motif-chain-jhumka-earrings", name: "Brass Round Motif Chain Jhumka Earrings", files: ["round-chain-green-display.webp", "round-chain-green-model.webp"], colours: ["Green & Multicolour"], price: 985, display: "₹985" },
];

for (const entry of approved) {
  test(`${entry.name} is one Brass Earrings listing with its owner-confirmed price`, () => {
    const matches = products.filter((product) => product.id === entry.id);
    expect(matches).toHaveLength(1);
    const product = matches[0];
    if (!product) throw new Error(`Missing ${entry.id}`);
    expect(product.name).toBe(entry.name);
    expect(product.categorySlug).toBe("earrings");
    expect(product.material).toBe("Brass");
    expect(product.price).toBe(entry.price);
    expect(productPrice(product)).toBe(entry.display);
    expect(product.description).toBeUndefined();
    expect(product.newArrival).toBeUndefined();
    expect(product.colourVariants?.map((variant) => variant.label)).toEqual(entry.colours);
  });

  test(`${entry.name} keeps the owner-approved gallery order on cards, collections and details`, () => {
    const product = products.find((item) => item.id === entry.id);
    if (!product) throw new Error(`Missing ${entry.id}`);
    expect(product.gallery?.map((photo) => photo.src.split("/").pop())).toEqual(entry.files);
    expect(productPhotos(product).map((photo) => photo.src.split("/").pop())).toEqual(entry.files);
    expect(product.image).toBe(productPhotos(product)[0]?.src ?? null);
    expect(productCardPhoto(product)?.src.split("/").pop()).toBe(entry.files[0]);
    const card = jewelleryCategorySections().find((section) => section.id === "earrings")?.products.find((item) => item.id === entry.id);
    expect(card?.images.map((src) => src.split("/").pop())).toEqual(entry.files);
    expect(card?.image?.split("/").pop()).toBe(entry.files[0]);
    expect(card?.image2?.split("/").pop()).toBe(entry.files[1]);
    const variant = product.colourVariants?.[0];
    if (!variant) throw new Error(`Missing colour for ${entry.id}`);
    expect(productVariantPhotos(product, variant.id).map((photo) => photo.src.split("/").pop())).toEqual(entry.files.slice(0, 2));
  });
}

for (const [colour, files] of [
  ["black", ["floral-hoop-black-model.webp", "floral-hoop-black-display.webp"]],
  ["red", ["floral-hoop-red-display.webp"]],
  ["turquoise-blue", ["floral-hoop-turquoise-blue-display.webp"]],
] as const) {
  test(`Hoop ${colour} selects only its own photos without borrowing a model`, () => {
    const product = products.find((item) => item.id === "brass-floral-hoop-jhumka-earrings");
    if (!product) throw new Error("Missing hoop earrings");
    expect(productVariantPhotos(product, colour).map((photo) => photo.src.split("/").pop())).toEqual([...files]);
    expect(productVariantPhotos(product, null)).toEqual(product.gallery ?? []);
  });
}

test("Earrings has ten listings and only eight new photo URLs; H is not used", () => {
  expect(productsForCategoryPage("earrings")).toHaveLength(10);
  const added = products.filter((product) => approved.some((entry) => entry.id === product.id));
  const photos = added.flatMap((product) => product.gallery ?? []);
  expect(photos).toHaveLength(8);
  expect(new Set(photos.map((photo) => photo.src)).size).toBe(8);
  expect(photos.every((photo) => !photo.alt.includes("rectangular"))).toBe(true);
  expect(products.find((product) => product.id === "blue-stone-oxidised-silver-jhumka-earrings")?.colourVariants).toBeUndefined();
});