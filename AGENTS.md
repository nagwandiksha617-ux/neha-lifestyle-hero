<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the homepage as a single full-viewport editorial hero using imported photographic assets and semantic design tokens, because NEHA Lifestyle's first impression depends on a consistent luxury composition.
- Render shared header and footer around Outlet in the root layout; keep homepage sections and product data independent so site navigation stays consistent without altering merchandise.
- Header action artwork uses original-image asset pointers inside existing controls, so artwork changes preserve accessible labels, spacing and click behavior.
- Link collection navigation to existing category routes and homepage section anchors; show unavailable service details explicitly rather than invent policies, contact information, social URLs, or checkout behavior.
- Keep confirmed product facts (prices, specs, descriptions) in plain data modules under src/lib with bun tests beside them, because merchandise rules must be checkable without rendering the UI.
- Store optional INR prices on shared products and format them through productPrice(), because category cards and detail pages must agree without inventing unconfirmed prices.
- Keep every shop product in one shared product list tagged with its category slug, and render category pages and New Arrivals from it, so newly added products appear on their category page without page edits.
- Keep homepage-only arrivals selections and uploaded photo overrides separate from catalogue galleries, deriving names and details from the shared product list, so section-specific photo changes cannot alter category merchandise.
- Bag-type pages (Tote, Handbags, Clutch, Potli) live in `bagCategories` and products join them via `bagCategorySlug`, separate from homepage `categories`, so bag-type pages can grow without changing the homepage category cards or a product's existing category.
- Keep jewellery collection presentation isolated and jewellery subcategories separate from homepage categories; do not infer product assignments or best-seller status, so catalogue facts remain unchanged.
- Use the shared CatalogueImage for category and main product photos with fixed-ratio wrappers, skeleton loading and a branded unavailable-photo fallback, so failed images never leave empty cards or substitute merchandise.
- Use CollectionBreadcrumb on collection pages and the homepage collection heading, because a shared presentation keeps navigation consistent.
- Keep single-photo card selections separate from catalogue galleries, because removing collage presentation must not delete or reorder original photos.
- Build every product enquiry link through enquiryUrl() in src/lib/whatsapp.ts, because the business number and message wording must stay in one place.
- Bags, party-clutch-bags and watches render shared CategoryCollection; Jewellery alone uses the unchanged CategoryPage template with a catalogue adapter, so its requested integration cannot affect other collections.
- Adapt Jewellery section IDs to existing catalogue slugs without reassigning merchandise, and retain all model-first photo URLs alongside the template's image/image2 fields, because the unchanged template does not consume an images array.
- Apply uploaded Jewellery sub-category artwork only within its route wrapper, independently of catalogue photos, because the CategoryPage template must stay unchanged.
- Product photo order for cards and product pages comes from productPhotos() with model-first default and an explicit per-product product-first exception, so approved additions cannot reorder existing galleries.
- Optional colour variants reference their own catalogue gallery indexes; selection filters through productVariantPhotos(), so model photos cannot be borrowed between colours or products.
- Keep Earrings display ordering in a presentation-only helper shared by the Jewellery adapter and Earrings route, because grouping must not mutate catalogue data or other collections.
- Contact form leads and website orders post to the owner's Leads Google Sheet through the one Apps Script endpoint in src/lib/leads-endpoint.ts, because the static-hosted site has no server runtime.
- Build canonical, og:url and Twitter tags through pageSeo() in src/lib/seo.ts with SITE_URL as the single domain constant, because every page must self-reference one production domain.
- Product sitemap/prerender ids come from a regex over src/lib/products.ts matching both multi-line and inline `{ id: ... }` entries; seo-structured.test.ts guards that every product is in public/sitemap.xml.
- Blog articles live in src/lib/blog.ts (`blogPosts`, owner-supplied only) at /blog/<slug> with Article + Breadcrumb JSON-LD; categories filter via /blog?category=<slug>, because one data module keeps listing, schema and URLs in sync. Blog is linked from the footer only. Add each new article's URL to PRERENDER_PATHS and public/sitemap.xml.

- Pass confirmed numeric prices through the Party & Clutch and Watches adapters, retaining the pending string only for unpriced products, so the unchanged template formats INR and sorts real values correctly.

- Keep Brass cuff bracelets in their own jewellery subcategory and reuse the existing model-first gallery and category adapters, so Watches and existing merchandise remain independent.

- Cart rows hold only product id, colour id and quantity in browser storage (src/lib/cart*.ts) and every Add to Cart goes through useAddToCart(); names, photos and prices are always resolved from the catalogue, and src/lib/order.ts confirms an order only after the Leads sheet endpoint reports ok, because totals and confirmations must never come from untrusted or unsaved data.
