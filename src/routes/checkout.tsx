import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useHydrated, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cartItems, cartTotal, formatInr } from "@/lib/cart";
import { updateCart, useCart } from "@/lib/cart-store";
import { buildOrder, checkoutSchema, DELIVERY_NOTE, INDIAN_STATES, orderMessage, orderReference, PAYMENT_METHODS, rememberOrder, submitOrder, type Order } from "@/lib/order";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — NEHA Lifestyle" },
      { name: "description", content: "Enter your delivery details to place your NEHA Lifestyle order." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const fields = ["name", "phone", "email", "address", "city", "state", "pin", "payment"] as const;
type Field = (typeof fields)[number];
type FormState = Record<Field, string>;
const emptyForm: FormState = { name: "", phone: "", email: "", address: "", city: "", state: "", pin: "", payment: "" };

const inputClass =
  "h-11 w-full border border-gold/30 bg-card px-3 text-sm text-foreground outline-none transition-colors focus:border-wine focus:ring-1 focus:ring-wine placeholder:text-foreground/40";
const labelClass = "mb-1.5 block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-foreground/80";

function CheckoutPage() {
  const hydrated = useHydrated();
  const navigate = useNavigate();
  const items = cartItems(useCart());
  const total = cartTotal(items);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState<Order | null>(null);

  function update(field: Field, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => { const next = { ...current }; delete next[field]; return next; });
    setFailed(null);
  }

  async function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || items.length === 0) return;
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const next: Partial<FormState> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as Field | undefined;
        if (field && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      const first = fields.find((f) => next[f]);
      if (first) document.getElementById(first === "payment" ? "payment-cod" : first)?.focus();
      return;
    }
    setSubmitting(true);
    setFailed(null);
    const now = new Date();
    const order = buildOrder(orderReference(now, crypto.getRandomValues(new Uint8Array(4))), result.data, items, total, now);
    const saved = await submitOrder(order);
    setSubmitting(false);
    // The order is confirmed only after NEHA Lifestyle's order sheet reports that it was saved.
    if (!saved) { setFailed(order); return; }
    rememberOrder(order);
    updateCart(() => []);
    void navigate({ to: "/order-confirmation" });
  }

  const error = (field: Field) => errors[field] && <p id={`${field}-error`} role="alert" className="mt-1 text-xs text-destructive">{errors[field]}</p>;
  const described = (field: Field) => (errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {});

  return (
    <main className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 lg:py-16">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold-deep">NEHA Lifestyle · Checkout</p>
        <h1 className="mt-3 font-display text-4xl font-normal text-wine sm:text-5xl">Checkout</h1>

        {!hydrated ? (
          <p className="mt-10 text-sm text-foreground/70">Loading your cart…</p>
        ) : items.length === 0 ? (
          <div className="mt-10 rounded-sm bg-card p-8 text-center ring-1 ring-gold/20">
            <p className="font-display text-2xl text-foreground">Your cart is empty</p>
            <p className="mt-2 text-sm text-foreground/70">Add a product to your cart before checking out.</p>
            <Button asChild className="mt-6 min-h-11 rounded-sm bg-wine px-8 text-xs font-semibold uppercase tracking-[0.2em] text-wine-foreground hover:bg-rose">
              <a href="/#shop-by-category">Continue shopping</a>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <form onSubmit={placeOrder} noValidate aria-label="Delivery details" className="space-y-8">
              <fieldset className="space-y-5">
                <legend className="font-display text-2xl text-foreground">Delivery Details</legend>
                <div>
                  <label htmlFor="name" className={labelClass}>Full name</label>
                  <input id="name" name="name" autoComplete="name" maxLength={100} value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass} {...described("name")} />
                  {error("name")}
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={labelClass}>Mobile number</label>
                    <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit mobile number" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass} {...described("phone")} />
                    {error("phone")}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email</label>
                    <input id="email" name="email" type="email" autoComplete="email" maxLength={255} value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass} {...described("email")} />
                    {error("email")}
                  </div>
                </div>
                <div>
                  <label htmlFor="address" className={labelClass}>Full delivery address</label>
                  <textarea id="address" name="address" autoComplete="street-address" rows={3} maxLength={300} placeholder="House / flat number, street, area, landmark" value={form.address} onChange={(e) => update("address", e.target.value)} className={`${inputClass} h-auto py-2.5`} {...described("address")} />
                  {error("address")}
                </div>
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="city" className={labelClass}>City</label>
                    <input id="city" name="city" autoComplete="address-level2" maxLength={60} value={form.city} onChange={(e) => update("city", e.target.value)} className={inputClass} {...described("city")} />
                    {error("city")}
                  </div>
                  <div>
                    <label htmlFor="state" className={labelClass}>State</label>
                    <select id="state" name="state" autoComplete="address-level1" value={form.state} onChange={(e) => update("state", e.target.value)} className={inputClass} {...described("state")}>
                      <option value="">Select state</option>
                      {INDIAN_STATES.map((state) => <option key={state} value={state}>{state}</option>)}
                    </select>
                    {error("state")}
                  </div>
                  <div>
                    <label htmlFor="pin" className={labelClass}>PIN code</label>
                    <input id="pin" name="pin" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={form.pin} onChange={(e) => update("pin", e.target.value.replace(/\D/g, ""))} className={inputClass} {...described("pin")} />
                    {error("pin")}
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="font-display text-2xl text-foreground">Payment Option</legend>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {PAYMENT_METHODS.map((method) => (
                    <label key={method.id} htmlFor={`payment-${method.id}`} className={`flex cursor-pointer gap-3 rounded-sm border p-4 transition-colors ${form.payment === method.id ? "border-wine bg-wine/5" : "border-gold/30 bg-card hover:border-wine/50"}`}>
                      <input id={`payment-${method.id}`} type="radio" name="payment" value={method.id} checked={form.payment === method.id} onChange={() => update("payment", method.id)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-wine)]" />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-foreground">{method.label}</span>
                        <span className="mt-1 block text-xs leading-5 text-foreground/70">{method.note}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {error("payment")}
              </fieldset>

              {failed && (
                <div role="alert" className="rounded-sm border border-destructive/40 bg-destructive/5 p-4 text-sm leading-6 text-foreground">
                  <p className="font-semibold">Your order could not be placed. Nothing has been ordered or charged.</p>
                  <p className="mt-1">Please try again, or send the same order to NEHA Lifestyle on WhatsApp.</p>
                  <a href={whatsappUrl(orderMessage(failed))} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-wine underline underline-offset-4">Send order on WhatsApp</a>
                </div>
              )}

              <Button type="submit" disabled={submitting} className="min-h-12 w-full rounded-sm bg-wine text-xs font-semibold uppercase tracking-[0.2em] text-wine-foreground hover:bg-rose sm:w-auto sm:px-12">
                {submitting ? "Placing order…" : "Place Order"}
              </Button>
            </form>

            <aside aria-label="Order summary" className="h-fit rounded-sm bg-card p-6 ring-1 ring-gold/20">
              <h2 className="font-display text-2xl text-foreground">Order Summary</h2>
              <ul className="mt-5 divide-y divide-gold/20">
                {items.map((item) => (
                  <li key={item.key} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3 text-sm">
                    <span className="min-w-0 text-foreground">
                      {item.product.name}
                      <span className="block text-xs text-foreground/65">{item.colour ? `Colour: ${item.colour} · ` : ""}Qty {item.quantity}</span>
                    </span>
                    <span className="font-medium text-foreground">{item.subtotal !== undefined ? formatInr(item.subtotal) : "—"}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between gap-4 border-t border-gold/20 pt-4 text-base font-semibold"><span className="text-foreground">Total</span><span className="text-wine" data-testid="checkout-total">{formatInr(total)}</span></div>
              <p className="mt-3 text-xs leading-5 text-foreground/65">{DELIVERY_NOTE}</p>
              <Link to="/cart" className="mt-4 block text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-wine hover:text-rose">Edit cart</Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
