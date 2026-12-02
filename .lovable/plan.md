# Brass Earrings — image matching and approval review

## Review result

The nine uploaded photos show **four design groups**, not nine separate products:

- **Three genuinely new designs**, suitable for three new Earrings listings.
- **One turquoise colour of a design already listed** as Blue Stone Oxidised Silver Brass Jhumka Earrings. This needs your decision before proceeding: a separate listing would duplicate the design, but adding a variant would change an existing product, which you have prohibited.

Owner approved only the three new listings and explicitly excluded H. The three listings are now implemented with eight original photos; H was not uploaded or referenced.

## Photo reference key

All files begin `ChatGPT_Image_Dec_2_2026_` and end `.webp`. The time below identifies the exact uploaded file, not a publication date.

| Ref | Filename time | Image content |
|---|---|---|
| A | `12_44_45_PM` | Product-only: round patterned top, hanging chains, green-fringed jhumka |
| B | `12_45_00_PM` | Model wearing A's matching green-fringed chain jhumka |
| C | `12_45_10_PM` | Product-only: lotus and bird motifs above a circular floral drop, yellow and red accents |
| D | `12_45_22_PM` | Model wearing C's matching lotus/circular floral drop |
| E | `12_45_36_PM` | Model wearing the black hoop-and-jhumka design |
| F | `12_45_50_PM` | Product-only: red hoop-and-jhumka design |
| G | `12_46_00_PM` | Product-only: black hoop-and-jhumka design |
| H | `12_46_35_PM` | Product-only: turquoise rectangular floral top, diamond-shaped connector and jhumka dome |
| I | `12_47_02_PM` | Product-only: turquoise-blue hoop-and-jhumka design |

## Product-wise proposal

### 1. Brass Floral Hoop Jhumka Earrings

**One new listing with three selectable colours:** Black, Red and Turquoise Blue.

These photos share the same floral top, open hoop, suspended jhumka dome and white bead fringe. The colour changes do not make them separate products.

**Gallery order:**
1. G — Black product-only photo (**default/main photo**).
2. E — matching Black model-wearing photo.
3. F — Red product-only photo.
4. I — Turquoise Blue product-only photo.

**Colour connections:**
- Black → G and E.
- Red → F only.
- Turquoise Blue → I only.

Selecting Red or Turquoise Blue will show its own product photo; the Black model photo will not be presented as a matching model photo for those colours. No Red or Turquoise Blue model photo was uploaded.

**Category:** existing Earrings. **Material:** Brass, confirmed by you. **Price:** unset; display “Price to be updated”, never ₹0.

### 2. Brass Lotus Floral Drop Earrings

**One new listing. Colour option:** Yellow & Red.

The matching features are the lotus top, small bird motifs, circular openwork floral drop, yellow petals and red centre/accent details.

**Gallery order:**
1. C — product-only photo (**main photo**).
2. D — matching model-wearing photo.

**Category:** existing Earrings. **Material:** Brass, confirmed by you. **Price:** unset.

### 3. Brass Round Motif Chain Jhumka Earrings

**One new listing. Colour option:** Green & Multicolour.

The matching features are the patterned round top with multicolour centre, hanging chains, jhumka dome, green bead fringe and white drops. The existing chain jhumka has a different top and fringe, so this is a distinct design.

**Gallery order:**
1. A — product-only photo (**main photo**).
2. B — matching model-wearing photo.

**Category:** existing Earrings. **Material:** Brass, confirmed by you. **Price:** unset.

### 4. Turquoise rectangular floral jhumka — decision required

**Uploaded image:** H, product-only. **Visible colour:** Turquoise.

Comparison with the existing product-only image for **Blue Stone Oxidised Silver Brass Jhumka Earrings** shows the same rectangular floral top, diamond connector, engraved dome and white bead fringe, in a different colour.

**Recommendation:** do not create another product listing. Hold H until you explicitly authorize adding Turquoise to the existing listing or ask to leave this photo unused.

**If authorized later:** Turquoise would connect only to H; the existing blue model photo would stay associated with Blue. No matching Turquoise model photo was uploaded. The existing name, ID, ₹480 price and original photos would remain intact; this review does not assume that ₹480 applies to Turquoise.

## Counts and preservation

- Proposed new listings: **3**.
- Existing Earrings listings retained: **7**, unchanged.
- Earrings listing total after the three approved additions: **10**.
- Photos mapped to the three new listings: **8**.
- Photo awaiting an existing-product decision: **1 (H)**.
- No new category, duplicate product, invented stone type, plating/finish claim, price, or unrelated model match.
- Bags, clutches, watches, current product facts, header, footer and page styling remain unchanged.

## Implementation after approval — technical details

- Add the three approved entries to the shared catalogue and upload the eight original files unchanged through the existing asset flow.
- Add optional colour-variant data and accessible colour selection only for products that have it; selecting a colour switches to that colour's linked photos.
- Apply a product-only-first display-order exception only to these new products. Existing products retain their current model-first display order and unchanged gallery data.
- Keep new prices omitted, using the existing pending-price formatter.
- Include new product URLs in the existing sitemap/prerender setup and use existing product-page metadata conventions.
- Add focused tests for listing count, colour/photo mappings, first-photo order, pending prices and existing-product preservation; verify colour selection and galleries on desktop and mobile.

## Approved scope and completion

The owner approved the three new listings exactly as reviewed and instructed that H remain completely unused. Added only those three listings, with no assigned prices; all 58 existing products compare identically to the pre-change catalogue. All 130 tests pass; desktop/mobile checks confirm colour selection, product-first full galleries, matched model photos and ten Earrings listings.
