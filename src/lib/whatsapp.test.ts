import { expect, test } from "bun:test";
import { enquiryMessage, enquiryUrl, WHATSAPP_NUMBER } from "./whatsapp";
import { products } from "./products";

test("enquiries go to the confirmed business WhatsApp number", () => {
  expect(WHATSAPP_NUMBER).toBe("919664366547");
});

test("enquiry message names the product in the owner's wording", () => {
  expect(enquiryMessage("Maroon Potli Bag")).toBe(
    "Hi, I am interested in Maroon Potli Bag. Please share more details, availability and ordering information.",
  );
});

test("every product gets a valid click-to-chat link carrying its own name", () => {
  for (const p of products) {
    const url = new URL(enquiryUrl(p.name));
    expect(url.origin + url.pathname).toBe("https://wa.me/919664366547");
    expect(url.searchParams.get("text")).toBe(enquiryMessage(p.name));
    expect(enquiryUrl(p.name)).not.toMatch(/[ &]/);
  }
});
