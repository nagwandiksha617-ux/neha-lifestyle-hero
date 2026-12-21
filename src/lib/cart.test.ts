import { expect, test } from "bun:test";
import { addToCart, cartCount, cartItems, cartTotal, lineKey, MAX_QUANTITY, removeFromCart, sanitizeCart, setQuantity } from "./cart";
import { products } from "./products";

const potli = products.find((p) => p.name === "Maroon Potli Bag")!;
const elephant = products.find((p) => p.id === "brass-kundan-elephant-motif-beaded-necklace-set")!;
const red = elephant.colourVariants!.find((v) => v.label === "Red")!;
const green = elephant.colourVariants!.find((v) => v.label === "Green")!;

test("adding the same product twice raises its quantity instead of adding a second row", () => {
  const lines = addToCart(addToCart([], potli.id), potli.id);
  expect(lines).toEqual([{ productId: potli.id, quantity: 2 }]);
  expect(cartCount(lines)).toBe(2);
});

test("cart icon count is the total number of pieces", () => {
  const lines = addToCart(addToCart(addToCart([], potli.id), potli.id), elephant.id, red.id);
  expect(cartCount(lines)).toBe(3);
});

test("subtotal is price times quantity and the total sums every row", () => {
  let lines = addToCart(addToCart([], potli.id), elephant.id, red.id);
  lines = setQuantity(lines, lineKey({ productId: potli.id }), 3);
  const items = cartItems(lines);
  expect(items[0]?.subtotal).toBe(1840 * 3);
  expect(items[1]?.subtotal).toBe(2940);
  expect(cartTotal(items)).toBe(1840 * 3 + 2940);
});

test("quantity cannot exceed the limit and zero removes the row", () => {
  let lines = addToCart([], potli.id);
  const key = lineKey({ productId: potli.id });
  expect(setQuantity(lines, key, 99)[0]?.quantity).toBe(MAX_QUANTITY);
  lines = setQuantity(lines, key, 0);
  expect(lines).toEqual([]);
});

test("removing a product leaves the others", () => {
  const lines = addToCart(addToCart([], potli.id), elephant.id, red.id);
  expect(removeFromCart(lines, lineKey({ productId: potli.id })).map((l) => l.productId)).toEqual([elephant.id]);
});

test("a product with colours needs a valid colour and each colour is its own row with its own photo", () => {
  expect(addToCart([], elephant.id)).toEqual([]);
  expect(addToCart([], elephant.id, "not-a-colour")).toEqual([]);
  const items = cartItems(addToCart(addToCart([], elephant.id, red.id), elephant.id, green.id));
  expect(items.map((i) => i.colour)).toEqual(["Red", "Green"]);
  expect(items[1]?.photo?.src).toBe(elephant.gallery![green.photoIndexes[0]!]!.src);
  expect(items[0]?.photo?.src).not.toBe(items[1]?.photo?.src);
});

test("saved carts drop unknown products and never carry their own prices", () => {
  const lines = sanitizeCart([{ productId: "gone", quantity: 1 }, { productId: potli.id, quantity: 2, price: 1 }, "junk", { productId: potli.id, quantity: -4 }]);
  expect(lines).toEqual([{ productId: potli.id, quantity: 2 }]);
  expect(cartItems(lines)[0]?.unitPrice).toBe(1840);
});
