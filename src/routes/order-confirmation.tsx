import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatInr } from "@/lib/cart";
import { DELIVERY_NOTE, lastOrder, paymentLabel, type Order } from "@/lib/order";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/order-confirmation")({
  head: () => ({
    meta: [
      { title: "Order Received — NEHA Lifestyle" },
      { name: "description", content: "Your NEHA Lifestyle order details." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderConfirmationPage,
});

function OrderConfirmationPage() {
  // undefined = not read yet, null = no order was placed in this visit.
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => { setOrder(lastOrder()); }, []);

  const shop = (
    <Button asChild className="mt-6 min-h-11 rounded-sm bg-wine px-8 text-xs font-semibold uppercase tracking-[0.2em] text-wine-foreground hover:bg-rose">
      <a href="/#shop-by-category">Continue shopping</a>
    </Button>
  );

  return (
    <main className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-8 lg:py-16">
        {order === undefined ? (
          <p className="text-sm text-foreground/70">Loading…</p>
        ) : order === null ? (
          <div className="rounded-sm bg-card p-8 text-center ring-1 ring-gold/20">
            <h1 className="font-display text-3xl text-foreground">No recent order</h1>
            <p className="mt-2 text-sm text-foreground/70">There is no order to show here. Orders appear on this page right after they are placed.</p>
            {shop}
          </div>
        ) : (
          <>
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-gold-deep" strokeWidth={1.25} aria-hidden="true" />
              <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold-deep">Thank you, {order.details.name}</p>
              <h1 className="mt-3 font-display text-4xl font-normal text-wine sm:text-5xl">Order Received</h1>
              <p className="mt-4 text-sm text-foreground/75">Order reference</p>
              <p className="mt-1 text-xl font-semibold tracking-[0.12em] text-foreground" data-testid="order-reference">{order.reference}</p>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-foreground/75">
                Your order has been sent to NEHA Lifestyle. No payment has been taken on this website.{" "}
                {order.details.payment === "upi"
                  ? "NEHA Lifestyle will share UPI payment details with you on your mobile number after confirming your order."
                  : "You pay in cash when your order is delivered."}
              </p>
            </div>

            <div className="mt-10 rounded-sm bg-card p-6 ring-1 ring-gold/20">
              <h2 className="font-display text-2xl text-foreground">Order Details</h2>
              <ul className="mt-4 divide-y divide-gold/20">
                {order.lines.map((line, index) => (
                  <li key={index} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3 text-sm">
                    <span className="min-w-0 text-foreground">
                      {line.name}
                      <span className="block text-xs text-foreground/65">{line.colour ? `Colour: ${line.colour} · ` : ""}Qty {line.quantity}</span>
                    </span>
                    <span className="font-medium text-foreground">{line.subtotal !== undefined ? formatInr(line.subtotal) : "—"}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between gap-4 border-t border-gold/20 pt-4 text-base font-semibold"><span className="text-foreground">Total</span><span className="text-wine">{formatInr(order.total)}</span></div>
              <p className="mt-2 text-xs leading-5 text-foreground/65">{DELIVERY_NOTE}</p>
              <dl className="mt-6 grid gap-4 border-t border-gold/20 pt-5 text-sm sm:grid-cols-2">
                <div><dt className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground/65">Payment option</dt><dd className="mt-1 text-foreground">{paymentLabel(order.details.payment)}</dd></div>
                <div><dt className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground/65">Mobile</dt><dd className="mt-1 text-foreground">{order.details.phone}</dd></div>
                <div className="sm:col-span-2"><dt className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground/65">Deliver to</dt><dd className="mt-1 text-foreground">{order.details.address}, {order.details.city}, {order.details.state} – {order.details.pin}</dd></div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col items-center gap-2 text-center">
              <Button asChild variant="outline" className="min-h-11 rounded-sm border-rose/30 px-6 text-xs font-semibold uppercase tracking-[0.18em] text-wine">
                <a href={whatsappUrl(`Hi, I placed order ${order.reference} on the NEHA Lifestyle website.`)} target="_blank" rel="noopener noreferrer">Message us about this order on WhatsApp</a>
              </Button>
              {shop}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
