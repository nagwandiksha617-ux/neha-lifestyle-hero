import { expect, test } from "bun:test";
import { addToCart, cartItems, cartTotal } from "./cart";
import { buildOrder, checkoutSchema, orderLeadPayload, orderMessage, orderReference, PAYMENT_METHODS } from "./order";
import { products } from "./products";

const valid = {
  name: "Asha Verma", phone: "+91 98765 43210", email: "asha@example.com", address: "12 Lake View Road, Malviya Nagar",
  city: "Jaipur", state: "Rajasthan", pin: "302017", payment: "cod",
};

test("checkout accepts complete details and keeps a 10-digit mobile number", () => {
  const result = checkoutSchema.safeParse(valid);
  expect(result.success).toBe(true);
  if (result.success) expect(result.data.phone).toBe("9876543210");
});

test("checkout rejects a bad mobile number, PIN code, email, state, short address and missing payment option", () => {
  for (const bad of [{ phone: "12345" }, { phone: "5876543210" }, { pin: "30201" }, { pin: "012345" }, { email: "asha@" }, { state: "Atlantis" }, { address: "Flat 2" }, { payment: "card" }, { name: "=SUM(A1)" }]) {
    expect(checkoutSchema.safeParse({ ...valid, ...bad }).success).toBe(false);
  }
});

test("payment options are Cash on Delivery and UPI, and UPI states no payment is taken on the website", () => {
  expect(PAYMENT_METHODS.map((m) => m.label)).toEqual(["Cash on Delivery", "UPI"]);
  expect(PAYMENT_METHODS[1].note).toContain("No payment is taken on this website");
});

test("order reference is NL-date-code", () => {
  expect(orderReference(new Date(2026, 11, 21), new Uint8Array([0, 1, 2, 3]))).toBe("NL-261221-ABCD");
});

test("order text lists every item, colour, quantity, total, address and marks UPI as unpaid", () => {
  const potli = products.find((p) => p.name === "Maroon Potli Bag")!;
  const elephant = products.find((p) => p.id === "brass-kundan-elephant-motif-beaded-necklace-set")!;
  const red = elephant.colourVariants!.find((v) => v.label === "Red")!;
  const items = cartItems(addToCart(addToCart(addToCart([], potli.id), potli.id), elephant.id, red.id));
  const details = checkoutSchema.parse({ ...valid, payment: "upi" });
  const order = buildOrder("NL-261221-ABCD", details, items, cartTotal(items), new Date(2026, 11, 21));
  const text = orderMessage(order);
  expect(text).toContain("WEBSITE ORDER NL-261221-ABCD");
  expect(text).toContain("1. Maroon Potli Bag x 2 @ ₹1,840 = ₹3,680");
  expect(text).toContain(`2. ${elephant.name} (Colour: Red) x 1 @ ₹2,940 = ₹2,940`);
  expect(text).toContain("Total: ₹6,620 (delivery charges not included)");
  expect(text).toContain("UPI (not paid yet");
  expect(text).toContain("Jaipur, Rajasthan - 302017");
  expect(orderLeadPayload(order)).toMatchObject({ name: "Asha Verma", phone: "9876543210", email: "asha@example.com", subject: "Order Enquiry", website: "" });
});
