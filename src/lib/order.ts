import { z } from "zod";
import { formatInr, type CartItem } from "./cart";
import { LEADS_ENDPOINT } from "./leads-endpoint";

// No payment gateway is connected: both options only record how the customer wishes to pay.
export const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery", note: "Pay in cash when your order is delivered." },
  { id: "upi", label: "UPI", note: "No payment is taken on this website. NEHA Lifestyle will share UPI payment details with you after confirming your order." },
] as const;
export type PaymentId = (typeof PAYMENT_METHODS)[number]["id"];
export const paymentLabel = (id: PaymentId) => PAYMENT_METHODS.find((m) => m.id === id)?.label ?? id;

export const DELIVERY_NOTE = "Delivery charges, if any, are not included and will be confirmed by NEHA Lifestyle.";

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir",
  "Ladakh", "Lakshadweep", "Puducherry",
] as const;

// Accepts 98765 43210, +91 9876543210 or 09876543210 and keeps the 10-digit mobile number.
const mobile = z.string().trim()
  .transform((value) => value.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=[6-9]\d{9}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, { message: "Please enter a valid 10-digit mobile number." }));

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, { message: "Please enter your full name." }).max(100, { message: "Name must be under 100 characters." })
    .regex(/^[\p{L}][\p{L}\p{M} .'-]*$/u, { message: "Name can contain letters and spaces only." }),
  phone: mobile,
  email: z.string().trim().email({ message: "Please enter a valid email address." }).max(255, { message: "Email must be under 255 characters." }),
  address: z.string().trim().min(10, { message: "Please enter your full delivery address." }).max(300, { message: "Address must be under 300 characters." }),
  city: z.string().trim().min(2, { message: "Please enter your city." }).max(60, { message: "City must be under 60 characters." })
    .regex(/^[\p{L}][\p{L}\p{M} .'-]*$/u, { message: "City can contain letters and spaces only." }),
  state: z.enum(INDIAN_STATES, { errorMap: () => ({ message: "Please select your state." }) }),
  pin: z.string().trim().regex(/^[1-9]\d{5}$/, { message: "Please enter a valid 6-digit PIN code." }),
  payment: z.enum(["cod", "upi"], { errorMap: () => ({ message: "Please choose a payment option." }) }),
});
export type CheckoutDetails = z.infer<typeof checkoutSchema>;

const REF_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
// e.g. NL-261221-K7QM — call from an event handler, never during render.
export function orderReference(now: Date, randomBytes: Uint8Array): string {
  const date = [now.getFullYear() % 100, now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("");
  const code = Array.from(randomBytes.slice(0, 4), (byte) => REF_CHARS[byte % REF_CHARS.length]).join("");
  return `NL-${date}-${code}`;
}

export type OrderLine = { name: string; colour?: string; quantity: number; unitPrice?: number; subtotal?: number };
export type Order = { reference: string; details: CheckoutDetails; lines: OrderLine[]; total: number; placedAt: string };

export function buildOrder(reference: string, details: CheckoutDetails, items: CartItem[], total: number, now: Date): Order {
  return {
    reference,
    details,
    total,
    placedAt: now.toISOString(),
    lines: items.map((item) => ({
      name: item.product.name,
      quantity: item.quantity,
      ...(item.colour ? { colour: item.colour } : {}),
      ...(item.unitPrice !== undefined && item.subtotal !== undefined ? { unitPrice: item.unitPrice, subtotal: item.subtotal } : {}),
    })),
  };
}

// The order as plain text, as the owner reads it in the sheet or on WhatsApp.
export function orderMessage(order: Order): string {
  const d = order.details;
  const lines = order.lines.map((line, index) => {
    const price = line.unitPrice !== undefined && line.subtotal !== undefined
      ? `@ ${formatInr(line.unitPrice)} = ${formatInr(line.subtotal)}`
      : "(price to be confirmed)";
    return `${index + 1}. ${line.name}${line.colour ? ` (Colour: ${line.colour})` : ""} x ${line.quantity} ${price}`;
  });
  const payment = d.payment === "upi" ? "UPI (not paid yet - customer awaits payment details)" : "Cash on Delivery";
  return [
    `WEBSITE ORDER ${order.reference}`,
    `Payment: ${payment}`,
    "Items:",
    ...lines,
    `Total: ${formatInr(order.total)} (delivery charges not included)`,
    `Deliver to: ${d.name}, ${d.address}, ${d.city}, ${d.state} - ${d.pin}`,
    `Mobile: ${d.phone}`,
  ].join("\n");
}

// Same fields the Contact form sends, so orders land in the owner's existing Leads sheet.
export const orderLeadPayload = (order: Order) => ({
  name: order.details.name,
  email: order.details.email,
  phone: order.details.phone,
  subject: "Order Enquiry",
  message: orderMessage(order),
  website: "",
});

// True only when the owner's sheet confirms it saved the order.
export async function submitOrder(order: Order): Promise<boolean> {
  try {
    const res = await fetch(LEADS_ENDPOINT, {
      method: "POST",
      // text/plain keeps this a "simple" request, so the browser sends no CORS preflight to Google.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(orderLeadPayload(order)),
    });
    const data = (await res.json()) as { ok?: boolean };
    return data.ok === true;
  } catch {
    return false;
  }
}

const LAST_ORDER_KEY = "neha-lifestyle-last-order";
export function rememberOrder(order: Order) {
  try { window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order)); } catch { /* confirmation then shows without details */ }
}
export function lastOrder(): Order | null {
  try {
    const raw = window.sessionStorage.getItem(LAST_ORDER_KEY);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
}
