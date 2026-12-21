// Search-result title and description for each category page (not shown on the page itself).
const categorySeo: Record<string, { title: string; description: string }> = {
  bags: {
    title: "Bags for Women – Tote, Clutch & Potli | NEHA Lifestyle",
    description: "Shop elegant bags for women from NEHA Lifestyle, Jaipur: tote bags, handbags, clutch bags and potli bags for everyday style and special occasions.",
  },
  "tote-bags": {
    title: "Tote Bags for Women Online | NEHA Lifestyle",
    description: "Shop stylish tote bags for women from NEHA Lifestyle, Jaipur. Elegant everyday totes to carry with work, college and casual outfits.",
  },
  handbags: {
    title: "Handbags for Women Online | NEHA Lifestyle",
    description: "Browse elegant handbags for women from NEHA Lifestyle, Jaipur. Chic designs for everyday style, outings and festive looks.",
  },
  "clutch-bags": {
    title: "Party & Wedding Clutch Bags for Women | NEHA Lifestyle",
    description: "Shop embellished clutch bags from NEHA Lifestyle, Jaipur. Elegant party and wedding clutches to complete your festive and occasion outfits.",
  },
  "potli-bags": {
    title: "Potli Bags for Women – Wedding & Festive | NEHA Lifestyle",
    description: "Shop beautiful potli bags from NEHA Lifestyle, Jaipur. Embellished potlis for weddings, sangeets, festive evenings and traditional outfits.",
  },
  "party-clutch-bags": {
    title: "Party Clutch & Potli Bags Online | NEHA Lifestyle",
    description: "Potlis, clutches and waist clutches for weddings, sangeets and festive evenings. Shop party bags online from NEHA Lifestyle, Jaipur.",
  },
  jewellery: {
    title: "Artificial Jewellery for Women Online | NEHA Lifestyle",
    description: "Shop handcrafted artificial jewellery from NEHA Lifestyle, Jaipur: earrings, jewellery sets, bracelets, and ethnic and wedding jewellery.",
  },
  earrings: {
    title: "Earrings for Women – Jhumka & Statement | NEHA Lifestyle",
    description: "Shop artificial earrings from NEHA Lifestyle, Jaipur, including jhumkas and statement earrings for weddings, festivals and everyday wear.",
  },
  "jewellery-sets": {
    title: "Jewellery Sets – Necklace & Earring Sets | NEHA Lifestyle",
    description: "Shop necklace and earring sets from NEHA Lifestyle, Jaipur. Elegant artificial jewellery sets for weddings, festivals and special occasions.",
  },
  bracelets: {
    title: "Bracelets for Women Online | NEHA Lifestyle",
    description: "Shop elegant bracelets for women from NEHA Lifestyle, Jaipur. Handcrafted designs for everyday wear and festive occasions.",
  },
  "brass-bracelets-kadas": {
    title: "Brass Bracelets & Kadas for Women | NEHA Lifestyle",
    description: "Shop brass bracelets and kadas from NEHA Lifestyle, Jaipur. Traditional brass cuff designs to style with ethnic and festive outfits.",
  },
  "ethnic-jewellery": {
    title: "Ethnic Jewellery for Women Online | NEHA Lifestyle",
    description: "Shop ethnic jewellery from NEHA Lifestyle, Jaipur. Traditional designs inspired by the Pink City to pair with sarees, suits and lehengas.",
  },
  "wedding-occasion-jewellery": {
    title: "Wedding & Occasion Jewellery Online | NEHA Lifestyle",
    description: "Shop wedding and occasion jewellery from NEHA Lifestyle, Jaipur. Elegant artificial jewellery for bridal, sangeet and festive looks.",
  },
  watches: {
    title: "Bracelet Watches for Women – Kundan Style | NEHA Lifestyle",
    description: "Shop traditional bracelet watches with kundan and stone work from NEHA Lifestyle, Jaipur. Timeless designs for festive and everyday wear.",
  },
};

/** Title and description for a category page's search result, with a fallback if the slug has no custom text. */
export function categorySeoFor(slug: string | undefined, fallbackTitle: string, fallbackDescription: string) {
  const custom = slug ? categorySeo[slug] : undefined;
  return { title: custom?.title ?? fallbackTitle, description: custom?.description ?? fallbackDescription };
}
