import { pageSeo } from "@/lib/seo";
import { categorySeoFor } from "@/lib/category-seo";
import { useState, type MouseEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/components/CategoryPage";
import { useAddToCart } from "@/hooks/use-add-to-cart";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { partyClutchCategorySections, partyClutchHeroImage, partyClutchHeroAlt } from "@/lib/party-clutch-category-page";

const description = "Potlis, clutches and waist clutches for weddings, sangeets and festive evenings.";

export const Route = createFileRoute("/category/party-clutch-bags")({
  head: () => pageSeo({ path: "/category/party-clutch-bags", ...categorySeoFor("party-clutch-bags", "Party & Clutch Bags — NEHA Lifestyle", description) }),
  component: PartyClutchBagsPage,
});

function PartyClutchBagsPage() {
  const addToCart = useAddToCart();
  const sections = partyClutchCategorySections();

  // Delegate photo clicks on this page only; the original template stays untouched.
  function openProductPhoto(event: MouseEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLImageElement)) return;
    const link = event.target.closest("article")?.querySelector<HTMLAnchorElement>("h3 a");
    if (link) window.location.assign(link.href);
  }

  return (
    <div onClick={openProductPhoto}>
      <CategoryPage
        whatsappNumber={WHATSAPP_NUMBER}
        breadcrumb={["Home", "Shop", "Party & Clutch Bags"]}
        label="NEHA LIFESTYLE · PARTY & CLUTCH BAGS"
        headingStart="Made for"
        headingAccent="Celebrations"
        tagline={description}
        ctaLabel="SHOP CLUTCHES"
        heroImage={partyClutchHeroImage ?? null}
        heroAlt={partyClutchHeroAlt ?? ""}
        sections={sections}
        hideEmpty={false}
        onAddToCart={(product) => addToCart(product.id)}
      />
    </div>
  );
}
