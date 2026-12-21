import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CatalogueImage } from "@/components/CatalogueImage";
import { cartCount, cartItems, cartTotal, formatInr, MAX_QUANTITY, removeFromCart, setQuantity } from "@/lib/cart";
import { updateCart, useCart } from "@/lib/cart-store";
import { DELIVERY_NOTE } from "@/lib/order";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — NEHA Lifestyle" },
      { name: "description", content: "Review the bags and jewellery in your NEHA Lifestyle cart." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const hydrated = useHydrated();
  const lines = useCart();
  const items = cartItems(lines);
  const total = cartTotal(items);
  const count = cartCount(lines);

  return (
    <main className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 lg:py-16">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold-deep">NEHA Lifestyle · Cart</p>
        <h1 className="mt-3 font-display text-4xl font-normal text-wine sm:text-5xl">Your Cart</h1>

        {!hydrated ? (
          <p className="mt-10 text-sm text-foreground/70">Loading your cart…</p>
        ) : items.length === 0 ? (
          <div className="mt-10 rounded-sm bg-card p-8 text-center ring-1 ring-gold/20">
            <p className="font-display text-2xl text-foreground">Your cart is empty</p>
            <p className="mt-2 text-sm text-foreground/70">Add a bag or a piece of jewellery to see it here.</p>
            <Button asChild className="mt-6 min-h-11 rounded-sm bg-wine px-8 text-xs font-semibold uppercase tracking-[0.2em] text-wine-foreground hover:bg-rose">
              <a href="/#shop-by-category">Continue shopping</a>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <ul aria-label="Cart items" className="divide-y divide-gold/20 border-y border-gold/20">
              {items.map((item) => {
                const name = item.colour ? `${item.product.name} (${item.colour})` : item.product.name;
                return (
                  <li key={item.key} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6">
                    <Link to="/product/$id" params={{ id: item.product.id }} aria-label={`View ${item.product.name}`} className="block aspect-[4/5] overflow-hidden rounded-sm bg-card ring-1 ring-gold/20">
                      {item.photo && <CatalogueImage src={item.photo.src} alt={item.photo.alt} className="h-full w-full object-cover" />}
                    </Link>
                    <div className="flex min-w-0 flex-col">
                      <h2 className="font-display text-lg leading-snug text-foreground sm:text-xl">
                        <Link to="/product/$id" params={{ id: item.product.id }} className="hover:text-wine">{item.product.name}</Link>
                      </h2>
                      {item.colour && <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-foreground/70">Colour: {item.colour}</p>}
                      <p className="mt-1 text-sm text-foreground/75">{item.unitPrice !== undefined ? `${formatInr(item.unitPrice)} each` : "Price to be updated"}</p>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                        <div className="flex items-center gap-2">
                          <div role="group" aria-label={`Quantity of ${name}`} className="inline-flex items-center rounded-sm border border-gold/40">
                            <button type="button" aria-label={`Decrease quantity of ${name}`} disabled={item.quantity <= 1}
                              onClick={() => updateCart((l) => setQuantity(l, item.key, item.quantity - 1))}
                              className="grid h-10 w-10 place-items-center text-wine hover:bg-wine/5 disabled:opacity-40"><Minus className="h-4 w-4" aria-hidden="true" /></button>
                            <span aria-live="polite" className="w-9 text-center text-sm font-semibold text-foreground">{item.quantity}</span>
                            <button type="button" aria-label={`Increase quantity of ${name}`} disabled={item.quantity >= MAX_QUANTITY}
                              onClick={() => updateCart((l) => setQuantity(l, item.key, item.quantity + 1))}
                              className="grid h-10 w-10 place-items-center text-wine hover:bg-wine/5 disabled:opacity-40"><Plus className="h-4 w-4" aria-hidden="true" /></button>
                          </div>
                          <button type="button" aria-label={`Remove ${name} from cart`} onClick={() => updateCart((l) => removeFromCart(l, item.key))}
                            className="grid h-10 w-10 place-items-center rounded-sm text-foreground/60 hover:bg-wine/5 hover:text-wine"><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                        </div>
                        <p className="text-sm font-semibold text-wine" data-testid="line-subtotal">{item.subtotal !== undefined ? formatInr(item.subtotal) : "—"}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside aria-label="Order summary" className="h-fit rounded-sm bg-card p-6 ring-1 ring-gold/20">
              <h2 className="font-display text-2xl text-foreground">Order Summary</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-foreground/75">Items</dt><dd className="font-medium text-foreground">{count}</dd></div>
                <div className="flex justify-between gap-4 border-t border-gold/20 pt-3 text-base"><dt className="font-semibold text-foreground">Total</dt><dd className="font-semibold text-wine" data-testid="cart-total">{formatInr(total)}</dd></div>
              </dl>
              <p className="mt-3 text-xs leading-5 text-foreground/65">{DELIVERY_NOTE}</p>
              <Button asChild className="mt-6 min-h-12 w-full rounded-sm bg-wine text-xs font-semibold uppercase tracking-[0.2em] text-wine-foreground hover:bg-rose">
                <Link to="/checkout">Checkout</Link>
              </Button>
              <a href="/#shop-by-category" className="mt-4 block text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-wine hover:text-rose">Continue shopping</a>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
