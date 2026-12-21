import { breadcrumbJsonLd, pageSeo } from "@/lib/seo";
import { productBreadcrumb } from "@/lib/product-breadcrumb";
import { productJsonLd } from "@/lib/product-jsonld";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { productPhotos } from "@/lib/product-card-photos";
import { ProductGallery } from "@/components/ProductGallery";
import { CollectionBreadcrumb } from "@/components/CollectionBreadcrumb";
import { EnquiryButton } from "@/components/EnquiryButton";
import { productPrice } from "@/lib/product-price";
import { useState } from "react";
import { ProductColourOptions } from "@/components/ProductColourOptions";
import { productVariantPhotos } from "@/lib/product-variants";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAddToCart } from "@/hooks/use-add-to-cart";
import { needsColourChoice } from "@/lib/cart";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.product.name ?? "Product";
    const desc = loaderData?.product.description ?? `${name} from NEHA Lifestyle.`;
    const product = loaderData?.product;
    if (!product) return { meta: [{ title: "Product — NEHA Lifestyle" }, { name: "robots", content: "noindex" }] };
    return {
      ...pageSeo({ path: `/product/${encodeURIComponent(product.id)}`, title: `${name} — NEHA Lifestyle`, description: desc, type: "product", image: productPhotos(product)[0]?.src }),
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd(productBreadcrumb(product))) },
        { type: "application/ld+json", children: JSON.stringify(productJsonLd(product)) },
      ],
    };
  },
  notFoundComponent: () => (
    <main className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div>
        <h1 className="font-display text-4xl text-foreground">Product not found</h1>
        <Link to="/" className="mt-6 inline-block text-xs uppercase tracking-[0.2em] text-wine">← Back to home</Link>
      </div>
    </main>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  return <ProductDetails key={p.id} product={p} />;
}

function ProductDetails({ product: p }: { product: (typeof products)[number] }) {
  const [variantId, setVariantId] = useState<string | null>(null);
  const [colourMissing, setColourMissing] = useState(false);
  const addToCart = useAddToCart();
  const add = () => {
    if (needsColourChoice(p) && !variantId) { setColourMissing(true); return; }
    addToCart(p.id, variantId ?? undefined);
  };
  const title = p.colour ? `${p.name} — ${p.colour}` : p.name;
  return (
    <main className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-16">
        <div className="rounded-sm bg-card ring-1 ring-gold/20">
          <ProductGallery key={variantId ?? "all"} title={title} photos={productVariantPhotos(p, variantId)} />
        </div>
        <div className="text-center lg:text-left">
          <CollectionBreadcrumb current={p.name} />
          <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-deep">{p.category}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl">{p.name}</h1>
          {p.colour && <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/70">{p.colour}</p>}
          <p className="mt-4 text-lg font-semibold text-wine">{productPrice(p)}</p>
          {p.description && <p className="mt-5 text-sm leading-relaxed text-foreground/75">{p.description}</p>}
          {p.colourVariants && <ProductColourOptions variants={p.colourVariants} selectedId={variantId} onSelect={(id) => { setVariantId(id); setColourMissing(false); }} />}
          {colourMissing && <p role="alert" className="mt-3 text-sm text-destructive">Please choose a colour before adding to cart.</p>}
          <Button type="button" onClick={add} className="mt-6 min-h-12 w-full rounded-sm bg-wine text-xs font-semibold uppercase tracking-[0.2em] text-wine-foreground hover:bg-rose">
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> Add to Cart
          </Button>
          <EnquiryButton productName={p.name} />
        </div>
      </div>
    </main>
  );
}
