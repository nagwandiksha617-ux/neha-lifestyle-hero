# Static shared-hosting migration (FTP, no Node at runtime)

- [x] Updated only the eleven confirmed Necklace Set and Oxidised names/prices; all photos, gallery order, categories and prior prices preserved; 156 tests and desktop/mobile card, detail-gallery and burgundy weight-600 price checks passed.

- [x] Updated eight confirmed Necklace Set names/prices and made all existing prices darker and semi-bold; 145 tests and desktop/mobile card, detail, gallery and priced-collection checks passed.

- [x] Update only seven confirmed Brass clutch/potli names and prices; matching collection cards and detail pages verified on desktop/mobile, galleries and categories unchanged.

- [x] Gold Embellished Round Handle Clutch added as a separate Clutch Bags listing from the uploaded photo only; price/material/size left unset, existing products untouched, sitemap entry added; 135 tests and desktop/mobile card, detail and collection checks passed.

- [x] Added the three approved Brass Earrings listings with reviewed colour variants and product-first galleries; image H unused, prices unset, all 58 existing products unchanged; 130 tests and desktop/mobile colour/gallery checks passed.

- [x] Remove only the two unowned jhumka listings; update the category review to 36 products; all other product data and proposed assignments preserved.
- [x] Apply the 14 approved jewellery category moves; 36 products retained across Earrings (7), Necklace Sets (15), Oxidised (7), Wedding & Occasion (7), using existing category pages and unchanged galleries.

- [x] Blog article page — `/blog/artificial-jewellery-for-women` added to the listing, prerender and sitemap with premium responsive layout, contents, image slots, internal links and SEO.
- [x] Blog article content — complete owner-supplied copy, four tables and eight FAQs integrated; six requested visual positions retain supplied alt text for future images.

- [x] Current product update — all nine Tote/Handbag prices matched; standalone branding retouched in twelve Handbag photos, printed patterns and original gallery order preserved; 91 tests and desktop/mobile category-to-product gallery checks passed; no unrelated changes.

- [x] Jewellery category photos only — confirmed original photos applied to Earrings, Ethnic and Wedding & Occasion; unchanged template/catalogue, 32 tests and desktop/mobile photo/link checks passed.

- [x] Jewellery page only — unchanged CategoryPage integrated with five existing sub-category groups, full model-first photo data, product links, and existing cart information action; 34 checks and desktop/mobile flows passed.

- [x] Product pages with full model-first photo galleries, linked from every product card.

- [x] Card refinements — separate category captions, lifestyle watch photo, shared breadcrumbs, 100px scroll offset, image fallbacks/loaders and gallery thumbnail visibility; hero preserved.

- [x] Category/product presentation — four desktop/two mobile overlay category cards, larger product names, photo skeletons and branded fallback.
- [ ] Activate WhatsApp enquiry buttons — awaiting owner's confirmed number including country code.

- [x] New Arrivals — twelve confirmed uploaded photos, preserving the first ten and appending two existing clutch products; five desktop/two mobile columns; catalogue preserved.

- [x] Jewellery redesign — isolated collection page, five category destinations, existing arrivals only; no product reassignment or invented best sellers.

- [ ] Phase 1 — Static export: prerender all routes, self-host catalogue images (Option B), .htaccess, sitemap.xml, local static-server verification
- [ ] Phase 2 — External Supabase integration: products table + RLS, admin roles, email/password admin login, /admin panel (product CRUD, category management, gallery management, admin-only image uploads to private bucket via Option A Edge Function)
- [ ] Phase 3 — GitHub Actions build + FTP deploy to nehalifestyle.com, automatic rebuild when the catalogue changes
- [ ] Cutover checklist and post-deploy verification

Standing constraints: preserve existing design, product data and galleries exactly; no cart, checkout, payments, COD, or ordering; never make the storage bucket public; never expose the service role key in frontend code; user connects their own external Supabase project (Settings → External Supabase) — do not enable Lovable Cloud.

- [x] Updated only the three confirmed Oxidised necklace prices (Elephant Motif 480, Gold Coin Pendant 480, Green Stone Butterfly 580); names, photos, galleries and categories preserved; 159 tests and desktop/mobile card, Jewellery-page and detail checks passed.

- [x] Updated only seven Wedding & Occasion prices; 166 tests passed; desktop/mobile matching cards, detail pages and both original gallery photos verified; existing weight-600 burgundy price styling and all other catalogue facts preserved.

- [x] Updated only the three confirmed Bracelet Watch prices (Kundan Floral 699, Temple Design 750, Royal Ruby Green 750); names, photos, galleries and the Watches category preserved; 168 tests and desktop/mobile card and detail checks passed.

- [x] Added the two Brass cuff bracelets at ₹640 and ₹750 with matched model-first uploaded galleries and the Brass Bracelets & Kadas Jewellery subcategory; 171 tests and desktop/mobile navigation, gallery and loaded card-photo checks passed; existing products preserved.
