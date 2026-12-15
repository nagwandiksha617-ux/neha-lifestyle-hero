// Shop products. Only real product names, photos and prices belong here.
// To add a product: append an entry with its `categorySlug` (see src/lib/categories.ts)
// and its uploaded photo. It then appears automatically on that category's page
// when the category's listing is enabled below. Leave `image` null until a real photo exists.
import peacockCuffModel from "@/assets/brass-bracelets/peacock-model.png.asset.json";
import peacockCuffDisplay from "@/assets/brass-bracelets/peacock-display.webp.asset.json";
import multicolorCuffModel from "@/assets/brass-bracelets/multicolor-model.png.asset.json";
import multicolorCuffDisplay from "@/assets/brass-bracelets/multicolor-display.webp.asset.json";
import gold1 from "@/assets/elegant-waist-clutch/gold-1-front.jpg";
import gold2 from "@/assets/elegant-waist-clutch/gold-2-open.jpg";
import gold3 from "@/assets/elegant-waist-clutch/gold-3-worn.png";
import silver1 from "@/assets/elegant-waist-clutch/silver-1-front.jpg";
import silver2 from "@/assets/elegant-waist-clutch/silver-2-side.jpg";
import silver3 from "@/assets/elegant-waist-clutch/silver-3-open.jpg";
import silver4 from "@/assets/elegant-waist-clutch/silver-4-worn.png";
import shell1 from "@/assets/silver-shell-clutch/shell-1-model.png";
import shell2 from "@/assets/silver-shell-clutch/shell-2-open.jpg";
import shell3 from "@/assets/silver-shell-clutch/shell-3-angled.jpg";
import shell4 from "@/assets/silver-shell-clutch/shell-4-chain.jpg";
import potli1 from "@/assets/silver-potli/silver-potli-1-model-pink.png";
import potli2 from "@/assets/silver-potli/silver-potli-2-front.jpg";
import potli3 from "@/assets/silver-potli/silver-potli-3-handle.jpg";
import goldPotli1 from "@/assets/golden-potli/golden-potli-1-hand.png";
import goldPotli2 from "@/assets/golden-potli/golden-potli-2-standalone.png";
import goldPotli3 from "@/assets/golden-potli/golden-potli-3-jewellery.png";
import vp1 from "@/assets/velvet-potli/velvet-potli-1-model.png";
import vp2 from "@/assets/velvet-potli/velvet-potli-2-green.png";
import vp3 from "@/assets/velvet-potli/velvet-potli-3-green-maroon.jpg";
import mp1 from "@/assets/maroon-potli/maroon-potli-1-model.png";
import mp2 from "@/assets/maroon-potli/maroon-potli-2-white.png";
import gtp1 from "@/assets/golden-traditional-potli/gtp-1-model.png";
import gtp2 from "@/assets/golden-traditional-potli/gtp-2-front.jpg";
import gtp3 from "@/assets/golden-traditional-potli/gtp-3-open.jpg";
import gtp4 from "@/assets/golden-traditional-potli/gtp-4-front.jpg";
import bcc1Asset from "@/assets/brown-checkered-crossbody/bcc-1-model.png.asset.json";
import bcc2Asset from "@/assets/brown-checkered-crossbody/bcc-2-front.png.asset.json";
import bcc3Asset from "@/assets/brown-checkered-crossbody/bcc-3-back.png.asset.json";
import bpc1 from "@/assets/blue-printed-crossbody/bpc-1-model.png";
import bpc2 from "@/assets/blue-printed-crossbody/bpc-2-front.png";
import bpc3Asset from "@/assets/blue-printed-crossbody/bpc-3-back.png.asset.json";
import bpc4Asset from "@/assets/blue-printed-crossbody/bpc-4-side.png.asset.json";
import wcc1 from "@/assets/white-checkered-crossbody/wcc-1-model.png";
import wcc2Asset from "@/assets/white-checkered-crossbody/wcc-2-front.png.asset.json";
import wcc3 from "@/assets/white-checkered-crossbody/wcc-3-back.png";
import obs1Asset from "@/assets/olive-beige-shoulder/obs-1-model.png.asset.json";
import obs2Asset from "@/assets/olive-beige-shoulder/obs-2-front.png.asset.json";
import obs3 from "@/assets/olive-beige-shoulder/obs-3-back.png";
import obs4 from "@/assets/olive-beige-shoulder/obs-4-bottom.png";
import bbs1Asset from "@/assets/brown-beige-shoulder/bbs-1-model.png.asset.json";
import bbs2Asset from "@/assets/brown-beige-shoulder/bbs-2-front.png.asset.json";
import bbs3 from "@/assets/brown-beige-shoulder/bbs-3-back.png";
import sbc1Asset from "@/assets/sky-blue-crossbody/sbc-1-model.png.asset.json";
import sbc2Asset from "@/assets/sky-blue-crossbody/sbc-2-front.png.asset.json";
import sbc3 from "@/assets/sky-blue-crossbody/sbc-3-back.png";
import cbt1 from "@/assets/cream-beige-tote/cbt-1-lifestyle.png";
import cbt2 from "@/assets/cream-beige-tote/cbt-2-back.png";
import cbt3 from "@/assets/cream-beige-tote/cbt-3-side.png";
import bbt1 from "@/assets/beige-black-tote/bbt-d1-front.png";
import bbt2 from "@/assets/beige-black-tote/bbt-d2-side.png";
import bbt4 from "@/assets/beige-black-tote/bbt-d4-model.png";
import bbt5 from "@/assets/beige-black-tote/bbt-d5-model.png";
import bbm1 from "@/assets/beige-black-monogram-tote/bbm-1-front.png";
import bbm2 from "@/assets/beige-black-monogram-tote/bbm-2-bottom.png";
import bbm3 from "@/assets/beige-black-monogram-tote/bbm-3-model.png";
import navyDisplay from "@/assets/jewellery-sets/navy-silver-display.png.asset.json";
import navyModel from "@/assets/jewellery-sets/navy-silver-model.png.asset.json";
import pinkDisplay from "@/assets/jewellery-sets/pink-gold-display.png.asset.json";
import pinkModel from "@/assets/jewellery-sets/pink-gold-model.png.asset.json";
import rubyDisplay from "@/assets/jewellery-sets/gold-ruby-display.png.asset.json";
import rubyModel from "@/assets/jewellery-sets/gold-ruby-model.png.asset.json";
import pearlDisplay from "@/assets/jewellery-sets/pearl-pink-green-display.png.asset.json";
import pearlModel from "@/assets/jewellery-sets/pearl-pink-green-model.png.asset.json";
import rubyMultilayerDisplay from "@/assets/jewellery-sets/ruby-multilayer-display.png.asset.json";
import rubyMultilayerModel from "@/assets/jewellery-sets/ruby-multilayer-model.png.asset.json";
import peacockDisplay from "@/assets/jewellery-sets/peacock-green-pink-display.png.asset.json";
import peacockModel from "@/assets/jewellery-sets/peacock-green-pink-model.png.asset.json";
import kundanDisplay from "@/assets/jewellery-sets/kundan-white-pink-display.png.asset.json";
import kundanModel from "@/assets/jewellery-sets/kundan-white-pink-model.png.asset.json";
import maroonDeerDisplay from "@/assets/jewellery-sets/maroon-deer-display.png.asset.json";
import maroonDeerModel from "@/assets/jewellery-sets/maroon-deer-model.png.asset.json";
import templeElephantDisplay from "@/assets/jewellery-sets/temple-elephant-display.png.asset.json";
import templeElephantModel from "@/assets/jewellery-sets/temple-elephant-model.png.asset.json";
import blackPinkBeadedDisplay from "@/assets/jewellery-sets/black-pink-beaded-display.png.asset.json";
import blackPinkBeadedModel from "@/assets/jewellery-sets/black-pink-beaded-model.png.asset.json";
import greenGoldLongDisplay from "@/assets/jewellery-sets/green-gold-long-display.png.asset.json";
import greenGoldLongModel from "@/assets/jewellery-sets/green-gold-long-model.png.asset.json";
import greenWhitePearlDisplay from "@/assets/jewellery-sets/green-white-pearl-display.png.asset.json";
import greenWhitePearlModel from "@/assets/jewellery-sets/green-white-pearl-model.png.asset.json";
import oxidisedFloralDisplay from "@/assets/jewellery-sets/oxidised-floral-display.jpg.asset.json";
import oxidisedFloralModel from "@/assets/jewellery-sets/oxidised-floral-model.png.asset.json";
import maroonThreadOxidisedDisplay from "@/assets/jewellery-sets/maroon-thread-oxidised-display.jpg.asset.json";
import maroonThreadOxidisedModel from "@/assets/jewellery-sets/maroon-thread-oxidised-model.png.asset.json";
import goldenGreenMedallionDisplay from "@/assets/jewellery-sets/golden-green-medallion-display.jpg.asset.json";
import goldenGreenMedallionModel from "@/assets/jewellery-sets/golden-green-medallion-model.png.asset.json";
import blackKrishnaDisplay from "@/assets/jewellery-sets/black-krishna-display.png.asset.json";
import blackKrishnaModel from "@/assets/jewellery-sets/black-krishna-model.png.asset.json";
import oxidisedCascadeDisplay from "@/assets/jewellery-sets/oxidised-cascade-display.jpg.asset.json";
import oxidisedCascadeModel from "@/assets/jewellery-sets/oxidised-cascade-model.png.asset.json";
import silverFloralPearlDisplay from "@/assets/jewellery-sets/silver-floral-pearl-display.jpg.asset.json";
import silverFloralPearlModel from "@/assets/jewellery-sets/silver-floral-pearl-model.png.asset.json";
import elephantMotifDisplay from "@/assets/jewellery-sets/elephant-motif-display.jpg.asset.json";
import elephantMotifModel from "@/assets/jewellery-sets/elephant-motif-model.png.asset.json";
import goldCoinPendantDisplay from "@/assets/jewellery-sets/gold-coin-pendant-display.jpg.asset.json";
import goldCoinPendantModel from "@/assets/jewellery-sets/gold-coin-pendant-model.png.asset.json";
import multicolorKundanDisplay from "@/assets/jewellery-sets/multicolor-kundan-display.png.asset.json";
import multicolorKundanModel from "@/assets/jewellery-sets/multicolor-kundan-model.png.asset.json";
import greenMeenakariDisplay from "@/assets/jewellery-sets/green-meenakari-display.png.asset.json";
import greenMeenakariModel from "@/assets/jewellery-sets/green-meenakari-model.png.asset.json";
import greenButterflyDisplay from "@/assets/jewellery-sets/green-butterfly-display.jpg.asset.json";
import greenButterflyModel from "@/assets/jewellery-sets/green-butterfly-model.png.asset.json";
import royalPurpleDisplay from "@/assets/jewellery-sets/royal-purple-display.png.asset.json";
import royalPurpleModel from "@/assets/jewellery-sets/royal-purple-model.png.asset.json";
import multicolorGeometricDisplay from "@/assets/jewellery-sets/multicolor-geometric-display.png.asset.json";
import multicolorGeometricModel from "@/assets/jewellery-sets/multicolor-geometric-model.png.asset.json";
import navyFloralDisplay from "@/assets/jewellery-sets/navy-floral-display.png.asset.json";
import navyFloralModel from "@/assets/jewellery-sets/navy-floral-model.png.asset.json";
import multicolorGemstoneDisplay from "@/assets/jewellery-sets/multicolor-gemstone-display.webp.asset.json";
import multicolorGemstoneModel from "@/assets/jewellery-sets/multicolor-gemstone-model.webp.asset.json";
import greenDeerDisplay from "@/assets/jewellery-sets/green-deer-display.webp.asset.json";
import greenDeerModel from "@/assets/jewellery-sets/green-deer-model.webp.asset.json";
import multicolorStatementDisplay from "@/assets/jewellery-sets/multicolor-statement-display.webp.asset.json";
import multicolorStatementModel from "@/assets/jewellery-sets/multicolor-statement-model.webp.asset.json";
import kundanFloralWatchDisplay from "@/assets/watches/kundan-floral-watch-display.jpg.asset.json";
import kundanFloralWatchModel from "@/assets/watches/kundan-floral-watch-model.png.asset.json";
import templeWatchDisplay from "@/assets/watches/temple-watch-display.jpg.asset.json";
import templeWatchModel from "@/assets/watches/temple-watch-model.png.asset.json";
import rubyGreenWatchDisplay from "@/assets/watches/ruby-green-watch-display.png.asset.json";
import rubyGreenWatchModel from "@/assets/watches/ruby-green-watch-model.png.asset.json";
import blueStoneJhumkaDisplay from "@/assets/earrings/blue-stone-jhumka-display.jpg.asset.json";
import blueStoneJhumkaModel from "@/assets/earrings/blue-stone-jhumka-model.png.asset.json";
import goldChainJhumkaDisplay from "@/assets/earrings/gold-chain-jhumka-display.jpg.asset.json";
import goldChainJhumkaModel from "@/assets/earrings/gold-chain-jhumka-model.png.asset.json";
import rubyRedJhumkaDisplay from "@/assets/earrings/ruby-red-jhumka-display.jpg.asset.json";
import rubyRedJhumkaModel from "@/assets/earrings/ruby-red-jhumka-model.png.asset.json";
import emeraldGreenJhumkaDisplay from "@/assets/earrings/emerald-green-jhumka-display.jpg.asset.json";
import emeraldGreenJhumkaModel from "@/assets/earrings/emerald-green-jhumka-model.png.asset.json";
import emeraldGreenPearlJhumkaDisplay from "@/assets/earrings/emerald-green-pearl-jhumka-display.jpg.asset.json";
import emeraldGreenPearlJhumkaModel from "@/assets/earrings/emerald-green-pearl-jhumka-model.png.asset.json";
import greenRedLongPearlDisplay from "@/assets/earrings/green-red-long-pearl-earrings-display.jpg.asset.json";
import greenRedLongPearlModel from "@/assets/earrings/green-red-long-pearl-earrings-model.png.asset.json";
import peacockPinkGreenJhumkaDisplay from "@/assets/earrings/peacock-pink-green-jhumka-display.jpg.asset.json";
import peacockPinkGreenJhumkaModel from "@/assets/earrings/peacock-pink-green-jhumka-model.png.asset.json";

import floralHoopBlackDisplay from "@/assets/brass-earrings/floral-hoop-black-display.webp.asset.json";
import floralHoopBlackModel from "@/assets/brass-earrings/floral-hoop-black-model.webp.asset.json";
import floralHoopRedDisplay from "@/assets/brass-earrings/floral-hoop-red-display.webp.asset.json";
import floralHoopTurquoiseDisplay from "@/assets/brass-earrings/floral-hoop-turquoise-blue-display.webp.asset.json";
import lotusFloralDisplay from "@/assets/brass-earrings/lotus-floral-display.webp.asset.json";
import lotusFloralModel from "@/assets/brass-earrings/lotus-floral-model.webp.asset.json";
import roundChainDisplay from "@/assets/brass-earrings/round-chain-green-display.webp.asset.json";
import roundChainModel from "@/assets/brass-earrings/round-chain-green-model.webp.asset.json";
import goldRoundHandleModel from "@/assets/gold-round-handle-clutch/grc-1-model.png.asset.json";
import goldRoundHandlePaisley from "@/assets/gold-round-handle-clutch/grc-2-paisley.png.asset.json";

// Branding-only edits of the corresponding originals; gallery order and patterns stay intact.
const bcc1 = bcc1Asset.url;
const bcc2 = bcc2Asset.url;
const bcc3 = bcc3Asset.url;
const bpc3 = bpc3Asset.url;
const bpc4 = bpc4Asset.url;
const wcc2 = wcc2Asset.url;
const obs1 = obs1Asset.url;
const obs2 = obs2Asset.url;
const bbs1 = bbs1Asset.url;
const bbs2 = bbs2Asset.url;
const sbc1 = sbc1Asset.url;
const sbc2 = sbc2Asset.url;

import elephantBeadedRedModel from "@/assets/elephant-beaded-set/red-model.webp.asset.json";
import elephantBeadedRedDisplay from "@/assets/elephant-beaded-set/red-display.webp.asset.json";
import elephantBeadedGreenDisplay from "@/assets/elephant-beaded-set/green-display.webp.asset.json";
import elephantBeadedRoyalBlueDisplay from "@/assets/elephant-beaded-set/royal-blue-display.webp.asset.json";
import elephantBeadedPinkDisplay from "@/assets/elephant-beaded-set/pink-display.webp.asset.json";
import elephantBeadedYellowDisplay from "@/assets/elephant-beaded-set/yellow-display.webp.asset.json";
import elephantBeadedLightPinkDisplay from "@/assets/elephant-beaded-set/light-pink-display.webp.asset.json";
import elephantPearlModel from "@/assets/elephant-pearl-set/model.webp.asset.json";
import elephantPearlPink from "@/assets/elephant-pearl-set/pink.webp.asset.json";
import elephantPearlLightPink from "@/assets/elephant-pearl-set/light-pink.webp.asset.json";
import elephantPearlWhiteGold from "@/assets/elephant-pearl-set/white-gold.webp.asset.json";
import elephantPearlGreen from "@/assets/elephant-pearl-set/green.webp.asset.json";
import elephantPearlRedPink from "@/assets/elephant-pearl-set/red-pink.webp.asset.json";
export type ProductPhoto = { src: string; alt: string };

export type ProductColourVariant = { id: string; label: string; photoIndexes: number[] };

export type Product = {
  id: string;
  name: string;
  category: string; // label shown on the card
  categorySlug?: string;
  bagCategorySlug?: "tote-bags" | "handbags" | "clutch-bags" | "potli-bags"; // page under the header's Bags menu
  image: string | null;
  price?: number; // confirmed selling price in INR; omitted when not supplied
  newArrival?: boolean;
  newArrivalRank?: number; // display order within New Arrivals (defaults to catalogue position)
  colour?: string; // shown under the name when two listings share a name
  description?: string;
  material?: string; // owner-confirmed material only
  colourVariants?: ProductColourVariant[];
  photoOrder?: "product-first"; // explicit owner-approved display exception
  gallery?: ProductPhoto[]; // first photo is the main image
  showLastOnCategoryPage?: boolean; // keeps existing category rows in place
};

export const products: Product[] = [
  {
    id: "na-4",
    bagCategorySlug: "clutch-bags",
    name: "Silver Finish Brass Shell Embellished Clutch",
    price: 1550,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    image: shell1,
    gallery: [
      { src: shell1, alt: "Silver Shell Embellished Clutch held by a model" },
      { src: shell2, alt: "Silver Shell Embellished Clutch — open view" },
      { src: shell3, alt: "Silver Shell Embellished Clutch — front angled view" },
      { src: shell4, alt: "Silver Shell Embellished Clutch with chain handle" },
    ],
  },
  {
    id: "na-5",
    bagCategorySlug: "potli-bags",
    name: "Red & Green Velvet Potli Bag",
    price: 1840,
    category: "Potli Bags",
    categorySlug: "party-clutch-bags",
    showLastOnCategoryPage: true,
    image: vp1,
    gallery: [
      { src: vp1, alt: "Green velvet potli bag with gold filigree held by a model in a traditional outfit" },
      { src: vp2, alt: "Green velvet potli bag — gold filigree, beaded handle and hanging beads" },
      { src: vp3, alt: "Green and maroon velvet potli bags shown together" },
    ],
  },
  {
    id: "elegant-waist-clutch-silver",
    bagCategorySlug: "clutch-bags",
    name: "Silver Finish Brass Elegant Waist Clutch",
    price: 1550,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    colour: "Silver",
    image: silver4,
    gallery: [
      { src: silver4, alt: "Elegant Waist Clutch in silver — worn at the waist" },
      { src: silver1, alt: "Elegant Waist Clutch in silver — front view" },
      { src: silver2, alt: "Elegant Waist Clutch in silver — side view" },
      { src: silver3, alt: "Elegant Waist Clutch in silver — open flap" },
    ],
  },
  {
    id: "elegant-waist-clutch-gold",
    bagCategorySlug: "clutch-bags",
    name: "Golden Brass Elegant Waist Clutch",
    price: 1550,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    colour: "Gold",
    image: gold3,
    gallery: [
      { src: gold3, alt: "Elegant Waist Clutch in gold — worn at the waist" },
      { src: gold1, alt: "Elegant Waist Clutch in gold — front view" },
      { src: gold2, alt: "Elegant Waist Clutch in gold — open flap" },
    ],
  },
  {
    id: "golden-traditional-potli-bag",
    bagCategorySlug: "potli-bags",
    name: "Golden Brass Traditional Potli Bag",
    price: 1530,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    description:
      "An elegant golden traditional potli bag featuring intricate gold-tone detailing, decorative beads, an ornate design, and hanging chain embellishments. Perfect for weddings, festive occasions, parties, and ethnic outfits.",
    image: gtp1,
    gallery: [
      { src: gtp1, alt: "Golden Traditional Potli Bag held by a model" },
      { src: gtp2, alt: "Golden Traditional Potli Bag — front view with beaded handle" },
      { src: gtp3, alt: "Golden Traditional Potli Bag — open view" },
      { src: gtp4, alt: "Golden Traditional Potli Bag — full view with hanging chains" },
    ],
  },
  {
    id: "silver-potli-bag",
    bagCategorySlug: "potli-bags",
    name: "Silver Finish Brass Potli Bag",
    price: 1350,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    image: potli1,
    gallery: [
      { src: potli1, alt: "Silver potli bag held by a model in a pink outfit" },
      { src: potli2, alt: "Silver potli bag — front view" },
      { src: potli3, alt: "Silver potli bag — full view with beaded handle" },
    ],
  },
  {
    id: "golden-traditional-designer-potli-bag",
    bagCategorySlug: "potli-bags",
    name: "Golden Brass Traditional Designer Potli Bag",
    price: 1450,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    image: goldPotli1,
    gallery: [
      { src: goldPotli1, alt: "Golden Traditional Designer Potli Bag held in hand" },
      { src: goldPotli2, alt: "Golden Traditional Designer Potli Bag — standalone view" },
      { src: goldPotli3, alt: "Golden Traditional Designer Potli Bag shown with jewellery" },
    ],
  },
  {
    id: "maroon-potli-bag",
    bagCategorySlug: "potli-bags",
    name: "Maroon Potli Bag",
    price: 1840,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    image: mp1,
    gallery: [
      { src: mp1, alt: "Maroon velvet potli bag with gold filigree held by a model" },
      { src: mp2, alt: "Maroon velvet potli bag on a white background" },
    ],
  },
  {
    id: "brown-checkered-crossbody-bag",
    bagCategorySlug: "handbags",
    name: "Brown Checkered Crossbody Bag with Mini Pouch",
    price: 749,
    category: "Handbags",
    image: bcc1,
    gallery: [
      { src: bcc1, alt: "Brown checkered crossbody bag with mini pouch worn by a model" },
      { src: bcc2, alt: "Brown checkered crossbody bag with mini pouch — front view" },
      { src: bcc3, alt: "Brown checkered crossbody bag with mini pouch — back view" },
    ],
  },
  {
    id: "blue-printed-crossbody-bag",
    bagCategorySlug: "handbags",
    name: "Blue Printed Crossbody Bag with Mini Pouch",
    price: 749,
    category: "Handbags",
    image: bpc1,
    gallery: [
      { src: bpc1, alt: "Blue printed crossbody bag with mini pouch worn by a model" },
      { src: bpc2, alt: "Blue printed crossbody bag with mini pouch — front view" },
      { src: bpc3, alt: "Blue printed crossbody bag with mini pouch — back view" },
      { src: bpc4, alt: "Blue printed crossbody bag with mini pouch — side view" },
    ],
  },
  {
    id: "white-checkered-crossbody-bag",
    bagCategorySlug: "handbags",
    name: "White Checkered Crossbody Bag with Mini Pouch",
    price: 749,
    category: "Handbags",
    image: wcc1,
    gallery: [
      { src: wcc1, alt: "White checkered crossbody bag with mini pouch worn by a model" },
      { src: wcc2, alt: "White checkered crossbody bag with mini pouch — front view" },
      { src: wcc3, alt: "White checkered crossbody bag with mini pouch — back view" },
    ],
  },
  {
    id: "olive-green-beige-printed-shoulder-bag",
    bagCategorySlug: "handbags",
    name: "Olive Green Beige Printed Shoulder Bag",
    price: 1150,
    category: "Handbags",
    image: obs1,
    gallery: [
      { src: obs1, alt: "Olive green and beige printed shoulder bag worn by a model" },
      { src: obs2, alt: "Olive green and beige printed shoulder bag — front view" },
      { src: obs3, alt: "Olive green and beige printed shoulder bag — back view" },
      { src: obs4, alt: "Olive green and beige printed shoulder bag — bottom view" },
    ],
  },
  {
    id: "brown-beige-printed-shoulder-bag",
    bagCategorySlug: "handbags",
    name: "Brown Beige Printed Shoulder Bag",
    price: 1150,
    category: "Handbags",
    image: bbs1,
    gallery: [
      { src: bbs1, alt: "Brown and beige printed shoulder bag worn by a model" },
      { src: bbs2, alt: "Brown and beige printed shoulder bag — front view" },
      { src: bbs3, alt: "Brown and beige printed shoulder bag — back view" },
    ],
  },
  {
    id: "sky-blue-crossbody-bag",
    bagCategorySlug: "handbags",
    name: "Sky Blue Crossbody Bag with Mini Pouch",
    price: 749,
    category: "Handbags",
    image: sbc1,
    gallery: [
      { src: sbc1, alt: "Sky blue crossbody bag with mini pouch worn by a model" },
      { src: sbc2, alt: "Sky blue crossbody bag with mini pouch — front view" },
      { src: sbc3, alt: "Sky blue crossbody bag with mini pouch — back view" },
    ],
  },
  {
    id: "cream-beige-tote-bag-gold-chain",
    bagCategorySlug: "tote-bags",
    name: "Cream Beige Tote Bag with Gold Chain Handles",
    price: 599,
    category: "Tote Bags",
    image: cbt1,
    gallery: [
      { src: cbt1, alt: "Cream beige tote bag with gold chain handles styled on satin" },
      { src: cbt2, alt: "Cream beige tote bag with gold chain handles — back view" },
      { src: cbt3, alt: "Cream beige tote bag with gold chain handles — side view" },
    ],
  },
  {
    id: "beige-black-printed-tote-bag",
    bagCategorySlug: "tote-bags",
    name: "Beige & Black Printed Tote Bag",
    price: 599,
    category: "Tote Bags",
    image: bbt1,
    gallery: [
      { src: bbt1, alt: "Beige and black printed tote bag with black handles — front view" },
      { src: bbt2, alt: "Beige and black printed tote bag — side view" },
      { src: bbt4, alt: "Model in a white dress carrying the beige and black printed tote bag" },
      { src: bbt5, alt: "Beige and black printed tote bag held in hand — close-up" },
    ],
  },
  {
    id: "beige-black-monogram-tote-bag",
    bagCategorySlug: "tote-bags",
    name: "Beige & Black Monogram Tote Bag",
    price: 599,
    category: "Tote Bags",
    image: bbm3,
    gallery: [
      { src: bbm3, alt: "Model in a black blazer and white trousers carrying the beige and black monogram tote bag" },
      { src: bbm1, alt: "Beige and black monogram tote bag with black straps — front view" },
      { src: bbm2, alt: "Beige and black monogram tote bag — bottom view with gold studs" },
    ],
  },
  {
    id: "navy-blue-silver-crystal-necklace-set",
    name: "Navy Blue & Silver AD Crystal Necklace Set",
    price: 1150,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: navyDisplay.url,
    gallery: [
      { src: navyDisplay.url, alt: "Navy Blue & Silver AD Crystal Necklace Set — product display on white background" },
      { src: navyModel.url, alt: "Model wearing the Navy Blue & Silver AD Crystal Necklace Set" },
    ],
  },
  {
    id: "pink-gold-statement-necklace-set",
    name: "Pink & Gold Statement Necklace Set",
    price: 3590,
    category: "Jewellery Sets",
    categorySlug: "wedding-occasion-jewellery",
    image: pinkDisplay.url,
    gallery: [
      { src: pinkDisplay.url, alt: "Pink & Gold Statement Necklace Set — product display on white background" },
      { src: pinkModel.url, alt: "Model wearing the Pink & Gold Statement Necklace Set" },
    ],
  },
  {
    id: "gold-ruby-red-necklace-set",
    name: "Gold & Ruby Red Necklace Set",
    price: 2750,
    category: "Jewellery Sets",
    categorySlug: "wedding-occasion-jewellery",
    image: rubyDisplay.url,
    gallery: [
      { src: rubyDisplay.url, alt: "Gold & Ruby Red Necklace Set — product display on white background" },
      { src: rubyModel.url, alt: "Model wearing the Gold & Ruby Red Necklace Set" },
    ],
  },
  {
    id: "pearl-pink-green-ethnic-necklace-set",
    name: "Pearl, Pink & Green Ethnic Necklace Set",
    price: 3450,
    category: "Jewellery Sets",
    categorySlug: "wedding-occasion-jewellery",
    image: pearlDisplay.url,
    gallery: [
      { src: pearlDisplay.url, alt: "Pearl, Pink & Green Ethnic Necklace Set — product display on white background" },
      { src: pearlModel.url, alt: "Model wearing the Pearl, Pink & Green Ethnic Necklace Set" },
    ],
  },
  {
    id: "gold-multi-layer-ruby-necklace-set",
    name: "Gold Multi-Layer Ruby Brass Necklace Set",
    price: 2840,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: rubyMultilayerDisplay.url,
    gallery: [
      { src: rubyMultilayerDisplay.url, alt: "Gold Multi-Layer Ruby Brass Necklace Set — product display on white background" },
      { src: rubyMultilayerModel.url, alt: "Model wearing the Gold Multi-Layer Ruby Brass Necklace Set" },
    ],
  },
  {
    id: "green-pink-peacock-designer-necklace-set",
    name: "Green & Pink Peacock Designer Necklace Set",
    price: 2840,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: peacockDisplay.url,
    gallery: [
      { src: peacockDisplay.url, alt: "Green & Pink Peacock Designer Necklace Set — product display on white background" },
      { src: peacockModel.url, alt: "Model wearing the Green & Pink Peacock Designer Necklace Set" },
    ],
  },
  {
    id: "gold-white-pink-kundan-necklace-set",
    name: "Gold, White & Pink Kundan Necklace Set",
    price: 2750,
    category: "Jewellery Sets",
    categorySlug: "wedding-occasion-jewellery",
    image: kundanDisplay.url,
    gallery: [
      { src: kundanDisplay.url, alt: "Gold, White & Pink Kundan Necklace Set — product display on white background" },
      { src: kundanModel.url, alt: "Model wearing the Gold, White & Pink Kundan Necklace Set" },
    ],
  },
  {
    id: "maroon-deer-pendant-statement-necklace-set",
    name: "Maroon Deer Pendant Statement Necklace Set",
    price: 3140,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: maroonDeerDisplay.url,
    gallery: [
      { src: maroonDeerDisplay.url, alt: "Maroon Deer Pendant Statement Necklace Set — product display on white background" },
      { src: maroonDeerModel.url, alt: "Model wearing the Maroon Deer Pendant Statement Necklace Set" },
    ],
  },
  {
    id: "antique-gold-temple-elephant-necklace-set",
    name: "Antique Gold Temple Elephant Necklace Set",
    price: 1299,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: templeElephantDisplay.url,
    gallery: [
      { src: templeElephantDisplay.url, alt: "Antique Gold Temple Elephant Necklace Set — product display on white background" },
      { src: templeElephantModel.url, alt: "Model wearing the Antique Gold Temple Elephant Necklace Set" },
    ],
  },
  {
    id: "gold-black-pink-beaded-statement-necklace-set",
    name: "Gold, Black & Pink Beaded Statement Necklace Set",
    price: 1150,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: blackPinkBeadedDisplay.url,
    gallery: [
      { src: blackPinkBeadedDisplay.url, alt: "Gold, Black & Pink Beaded Statement Necklace Set — product display on white background" },
      { src: blackPinkBeadedModel.url, alt: "Model wearing the Gold, Black & Pink Beaded Statement Necklace Set" },
    ],
  },
  {
    id: "green-white-pearl-long-necklace-set",
    name: "Green & White Pearl Long Necklace Set",
    price: 1480,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: greenWhitePearlDisplay.url,
    gallery: [
      { src: greenWhitePearlDisplay.url, alt: "Green & White Pearl Long Necklace Set — product display on white background" },
      { src: greenWhitePearlModel.url, alt: "Model wearing the Green & White Pearl Long Necklace Set" },
    ],
  },
  {
    id: "green-gold-traditional-long-necklace-set",
    name: "Green & Gold Traditional Long Necklace Set",
    price: 1699,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: greenGoldLongDisplay.url,
    gallery: [
      { src: greenGoldLongDisplay.url, alt: "Green & Gold Traditional Long Necklace Set — product display on white background" },
      { src: greenGoldLongModel.url, alt: "Model wearing the Green & Gold Traditional Long Necklace Set" },
    ],
  },
  {
    id: "antique-silver-oxidised-floral-necklace-set",
    name: "Antique Silver Oxidised Floral Necklace Set",
    price: 550,
    category: "Jewellery Sets",
    categorySlug: "ethnic-jewellery",
    image: oxidisedFloralDisplay.url,
    gallery: [
      { src: oxidisedFloralDisplay.url, alt: "Antique Silver Oxidised Floral Necklace Set — product display on white background" },
      { src: oxidisedFloralModel.url, alt: "Model wearing the Antique Silver Oxidised Floral Necklace Set" },
    ],
  },
  {
    id: "maroon-thread-green-stone-oxidised-necklace-set",
    name: "Maroon Thread & Green Stone Oxidised Necklace Set",
    price: 960,
    category: "Jewellery Sets",
    categorySlug: "ethnic-jewellery",
    image: maroonThreadOxidisedDisplay.url,
    gallery: [
      { src: maroonThreadOxidisedDisplay.url, alt: "Maroon Thread & Green Stone Oxidised Necklace Set — product display on white background" },
      { src: maroonThreadOxidisedModel.url, alt: "Model wearing the Maroon Thread & Green Stone Oxidised Necklace Set" },
    ],
  },
  {
    id: "golden-green-medallion-necklace-set",
    name: "Golden Green Medallion Necklace Set",
    price: 550,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: goldenGreenMedallionDisplay.url,
    gallery: [
      { src: goldenGreenMedallionDisplay.url, alt: "Golden Green Medallion Necklace Set — product display on white background" },
      { src: goldenGreenMedallionModel.url, alt: "Model wearing the Golden Green Medallion Necklace Set" },
    ],
  },
  {
    id: "black-krishna-face-pendant-necklace-set",
    name: "Black Krishna Face Pendant Necklace Set",
    price: 645,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: blackKrishnaDisplay.url,
    gallery: [
      { src: blackKrishnaDisplay.url, alt: "Black Krishna Face Pendant Necklace Set — product display on white background" },
      { src: blackKrishnaModel.url, alt: "Model wearing the Black Krishna Face Pendant Necklace Set" },
    ],
  },
  {
    id: "antique-silver-oxidised-cascade-necklace-set",
    name: "Antique Silver Oxidised Cascade Necklace Set",
    price: 480,
    category: "Jewellery Sets",
    categorySlug: "ethnic-jewellery",
    image: oxidisedCascadeDisplay.url,
    gallery: [
      { src: oxidisedCascadeDisplay.url, alt: "Antique Silver Oxidised Cascade Necklace Set — product display on white background" },
      { src: oxidisedCascadeModel.url, alt: "Model wearing the Antique Silver Oxidised Cascade Necklace Set" },
    ],
  },
  {
    id: "silver-floral-pearl-pendant-necklace-set",
    name: "Silver Floral Pearl Pendant Necklace Set",
    price: 480,
    category: "Jewellery Sets",
    categorySlug: "ethnic-jewellery",
    image: silverFloralPearlDisplay.url,
    gallery: [
      { src: silverFloralPearlDisplay.url, alt: "Silver Floral Pearl Pendant Necklace Set — product display on white background" },
      { src: silverFloralPearlModel.url, alt: "Model wearing the Silver Floral Pearl Pendant Necklace Set" },
    ],
  },
  {
    id: "antique-silver-elephant-motif-necklace-set",
    name: "Antique Silver Elephant Motif Necklace Set",
    price: 480,
    category: "Jewellery Sets",
    categorySlug: "ethnic-jewellery",
    image: elephantMotifDisplay.url,
    gallery: [
      { src: elephantMotifDisplay.url, alt: "Antique Silver Elephant Motif Necklace Set — product display on white background" },
      { src: elephantMotifModel.url, alt: "Model wearing the Antique Silver Elephant Motif Necklace Set" },
    ],
  },
  {
    id: "antique-silver-gold-coin-pendant-necklace-set",
    name: "Antique Silver Gold Coin Pendant Necklace Set",
    price: 480,
    category: "Jewellery Sets",
    categorySlug: "ethnic-jewellery",
    image: goldCoinPendantDisplay.url,
    gallery: [
      { src: goldCoinPendantDisplay.url, alt: "Antique Silver Gold Coin Pendant Necklace Set — product display on white background" },
      { src: goldCoinPendantModel.url, alt: "Model wearing the Antique Silver Gold Coin Pendant Necklace Set" },
    ],
  },
  {
    id: "multicolor-kundan-stone-pearl-necklace-set",
    name: "Multicolor Kundan Stone Pearl Necklace Set",
    price: 3750,
    category: "Jewellery Sets",
    categorySlug: "wedding-occasion-jewellery",
    image: multicolorKundanDisplay.url,
    gallery: [
      { src: multicolorKundanDisplay.url, alt: "Multicolor Kundan Stone Pearl Necklace Set — product display on white background" },
      { src: multicolorKundanModel.url, alt: "Model wearing the Multicolor Kundan Stone Pearl Necklace Set" },
    ],
  },
  {
    id: "traditional-green-meenakari-gold-necklace-set",
    name: "Traditional Green Meenakari Gold Necklace Set",
    price: 980,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: greenMeenakariDisplay.url,
    gallery: [
      { src: greenMeenakariDisplay.url, alt: "Traditional Green Meenakari Gold Necklace Set — product display on white background" },
      { src: greenMeenakariModel.url, alt: "Model wearing the Traditional Green Meenakari Gold Necklace Set" },
    ],
  },
  {
    id: "green-stone-butterfly-pendant-necklace-set",
    name: "Green Stone Butterfly Pendant Necklace Set",
    price: 580,
    category: "Jewellery Sets",
    categorySlug: "ethnic-jewellery",
    image: greenButterflyDisplay.url,
    gallery: [
      { src: greenButterflyDisplay.url, alt: "Green Stone Butterfly Pendant Necklace Set — product display on white background" },
      { src: greenButterflyModel.url, alt: "Model wearing the Green Stone Butterfly Pendant Necklace Set" },
    ],
  },
  {
    id: "royal-purple-beaded-statement-necklace-set",
    name: "Royal Purple Beaded Statement Necklace Set",
    price: 3550,
    category: "Jewellery Sets",
    categorySlug: "wedding-occasion-jewellery",
    image: royalPurpleDisplay.url,
    gallery: [
      { src: royalPurpleDisplay.url, alt: "Royal Purple Beaded Statement Necklace Set — product display on white background" },
      { src: royalPurpleModel.url, alt: "Model wearing the Royal Purple Beaded Statement Necklace Set" },
    ],
  },
  {
    id: "multicolor-geometric-pendant-necklace-set",
    name: "Turquoise Stone Multicolor Geometric Pendant Necklace Set",
    price: 2650,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: multicolorGeometricDisplay.url,
    gallery: [
      { src: multicolorGeometricDisplay.url, alt: "Multicolor Geometric Pendant Necklace Set — product display on white background" },
      { src: multicolorGeometricModel.url, alt: "Model wearing the Multicolor Geometric Pendant Necklace Set" },
    ],
  },
  {
    id: "navy-blue-floral-statement-necklace-set",
    name: "Turquoise Stone Navy Blue Floral Statement Necklace Set",
    price: 2850,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: navyFloralDisplay.url,
    gallery: [
      { src: navyFloralDisplay.url, alt: "Navy Blue Floral Statement Necklace Set — product display on white background" },
      { src: navyFloralModel.url, alt: "Model wearing the Navy Blue Floral Statement Necklace Set" },
    ],
  },
  {
    id: "multicolor-gemstone-necklace-set",
    name: "Multicolor Gemstone Necklace Set",
    price: 3150,
    category: "Jewellery Sets",
    categorySlug: "wedding-occasion-jewellery",
    image: multicolorGemstoneDisplay.url,
    gallery: [
      { src: multicolorGemstoneDisplay.url, alt: "Multicolor Gemstone Necklace Set — product display on white background" },
      { src: multicolorGemstoneModel.url, alt: "Multicolor Gemstone Necklace Set — styled on a person" },
    ],
  },
  {
    id: "green-deer-motif-necklace-set",
    name: "Green Deer Motif Necklace Set",
    price: 3140,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: greenDeerDisplay.url,
    gallery: [
      { src: greenDeerDisplay.url, alt: "Green Deer Motif Necklace Set — product display on white background" },
      { src: greenDeerModel.url, alt: "Green Deer Motif Necklace Set — styled on a person" },
    ],
  },
  {
    id: "multicolor-stone-statement-necklace-set",
    name: "Multicolor Stone Statement Necklace Set",
    price: 1580,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: multicolorStatementDisplay.url,
    gallery: [
      { src: multicolorStatementDisplay.url, alt: "Multicolor Stone Statement Necklace Set — product display on white background" },
      { src: multicolorStatementModel.url, alt: "Multicolor Stone Statement Necklace Set — styled on a person" },
    ],
  },
  {
    id: "brass-kundan-elephant-motif-beaded-necklace-set",
    name: "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings",
    price: 2940,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    material: "Brass with Kundan-style stone detailing",
    image: elephantBeadedRedModel.url,
    photoOrder: "product-first",
    gallery: [
      { src: elephantBeadedRedModel.url, alt: "Model wearing the Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings in Red" },
      { src: elephantBeadedRedDisplay.url, alt: "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings — Red product-only photo" },
      { src: elephantBeadedGreenDisplay.url, alt: "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings — Green product-only photo" },
      { src: elephantBeadedRoyalBlueDisplay.url, alt: "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings — Royal Blue product-only photo" },
      { src: elephantBeadedPinkDisplay.url, alt: "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings — Pink product-only photo" },
      { src: elephantBeadedYellowDisplay.url, alt: "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings — Yellow product-only photo" },
      { src: elephantBeadedLightPinkDisplay.url, alt: "Brass Kundan Elephant Motif Multi-Strand Beaded Necklace Set with Matching Earrings — Light Pink product-only photo" },
    ],
    colourVariants: [
      { id: "red", label: "Red", photoIndexes: [0, 1] },
      { id: "green", label: "Green", photoIndexes: [2] },
      { id: "royal-blue", label: "Royal Blue", photoIndexes: [3] },
      { id: "pink", label: "Pink", photoIndexes: [4] },
      { id: "yellow", label: "Yellow", photoIndexes: [5] },
      { id: "light-pink", label: "Light Pink", photoIndexes: [6] },
    ],
  },
  {
    id: "multicolour-elephant-pendant-pearl-necklace-set",
    name: "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings",
    material: "Brass",
    price: 2460,
    category: "Jewellery Sets",
    categorySlug: "jewellery-sets",
    image: elephantPearlModel.url,
    gallery: [
      { src: elephantPearlModel.url, alt: "Model wearing the Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings in Pink" },
      { src: elephantPearlPink.url, alt: "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings — Pink product photo" },
      { src: elephantPearlLightPink.url, alt: "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings — Light Pink product photo" },
      { src: elephantPearlWhiteGold.url, alt: "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings — White / Gold product photo" },
      { src: elephantPearlGreen.url, alt: "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings — Green product photo" },
      { src: elephantPearlRedPink.url, alt: "Brass Multicolour Elephant Pendant Pearl Necklace Set with Matching Earrings — Red / Pink product photo" },
    ],
    colourVariants: [
      { id: "pink", label: "Pink", photoIndexes: [1] },
      { id: "light-pink", label: "Light Pink", photoIndexes: [2] },
      { id: "white-gold", label: "White / Gold", photoIndexes: [3] },
      { id: "green", label: "Green", photoIndexes: [4] },
      { id: "red-pink", label: "Red / Pink", photoIndexes: [5] },
    ],
  },
  {
    id: "traditional-gold-kundan-floral-bracelet-watch",
    name: "Traditional Gold Kundan Floral Bracelet Watch",
    category: "Watches",
    categorySlug: "watches",
    price: 699,
    image: kundanFloralWatchDisplay.url,
    gallery: [
      { src: kundanFloralWatchDisplay.url, alt: "Traditional Gold Kundan Floral Bracelet Watch — product display on white background" },
      { src: kundanFloralWatchModel.url, alt: "Traditional Gold Kundan Floral Bracelet Watch worn on the wrist" },
    ],
  },
  {
    id: "antique-gold-temple-design-bracelet-watch",
    name: "Antique Gold Temple Design Bracelet Watch",
    category: "Watches",
    categorySlug: "watches",
    price: 750,
    image: templeWatchDisplay.url,
    gallery: [
      { src: templeWatchDisplay.url, alt: "Antique Gold Temple Design Bracelet Watch — product display on white background" },
      { src: templeWatchModel.url, alt: "Antique Gold Temple Design Bracelet Watch worn on the wrist" },
    ],
  },
  {
    id: "royal-ruby-green-stone-gold-bracelet-watch",
    name: "Royal Ruby Green Stone Gold Bracelet Watch",
    category: "Watches",
    categorySlug: "watches",
    price: 750,
    image: rubyGreenWatchDisplay.url,
    gallery: [
      { src: rubyGreenWatchDisplay.url, alt: "Royal Ruby Green Stone Gold Bracelet Watch — product display on white background" },
      { src: rubyGreenWatchModel.url, alt: "Royal Ruby Green Stone Gold Bracelet Watch worn on the wrist" },
    ],
  },
  {
    id: "blue-stone-oxidised-silver-jhumka-earrings",
    name: "Blue Stone Oxidised Silver Brass Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 480,
    image: blueStoneJhumkaDisplay.url,
    gallery: [
      { src: blueStoneJhumkaDisplay.url, alt: "Blue Stone Oxidised Silver Brass Jhumka Earrings — product display on white background" },
      { src: blueStoneJhumkaModel.url, alt: "Model wearing the Blue Stone Oxidised Silver Brass Jhumka Earrings" },
    ],
  },
  {
    id: "antique-silver-gold-tone-chain-jhumka-earrings",
    name: "Antique Silver Gold-Tone Chain Brass Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 780,
    image: goldChainJhumkaDisplay.url,
    gallery: [
      { src: goldChainJhumkaDisplay.url, alt: "Antique Silver Gold-Tone Chain Brass Jhumka Earrings — product display on white background" },
      { src: goldChainJhumkaModel.url, alt: "Model wearing the Antique Silver Gold-Tone Chain Brass Jhumka Earrings" },
    ],
  },
  {
    id: "ruby-red-oxidised-silver-long-jhumka-earrings",
    name: "Ruby Red Oxidised Silver Brass Long Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 650,
    image: rubyRedJhumkaDisplay.url,
    gallery: [
      { src: rubyRedJhumkaDisplay.url, alt: "Ruby Red Oxidised Silver Brass Long Jhumka Earrings — product display on white background" },
      { src: rubyRedJhumkaModel.url, alt: "Model wearing the Ruby Red Oxidised Silver Brass Long Jhumka Earrings" },
    ],
  },
  {
    id: "emerald-green-oxidised-silver-long-jhumka-earrings",
    name: "Emerald Green Oxidised Silver Brass Long Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 650,
    image: emeraldGreenJhumkaDisplay.url,
    gallery: [
      { src: emeraldGreenJhumkaDisplay.url, alt: "Emerald Green Oxidised Silver Brass Long Jhumka Earrings — product display on white background" },
      { src: emeraldGreenJhumkaModel.url, alt: "Model wearing the Emerald Green Oxidised Silver Brass Long Jhumka Earrings" },
    ],
  },
  {
    id: "emerald-green-stone-gold-pearl-jhumka-earrings",
    name: "Emerald Green Stone Gold Pearl Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 770,
    image: emeraldGreenPearlJhumkaDisplay.url,
    gallery: [
      { src: emeraldGreenPearlJhumkaDisplay.url, alt: "Emerald Green Stone Gold Pearl Jhumka Earrings — product display on white background" },
      { src: emeraldGreenPearlJhumkaModel.url, alt: "Model wearing the Emerald Green Stone Gold Pearl Jhumka Earrings" },
    ],
  },
  {
    id: "traditional-green-red-stone-gold-pearl-long-earrings",
    name: "Traditional Green Red Stone Gold Pearl Long Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 980,
    image: greenRedLongPearlDisplay.url,
    gallery: [
      { src: greenRedLongPearlDisplay.url, alt: "Traditional Green Red Stone Gold Pearl Long Earrings — product display on white background" },
      { src: greenRedLongPearlModel.url, alt: "Model wearing the Traditional Green Red Stone Gold Pearl Long Earrings" },
    ],
  },
  {
    id: "peacock-design-pink-green-gold-jhumka-earrings",
    name: "Peacock Design Pink Green Gold Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 980,
    image: peacockPinkGreenJhumkaDisplay.url,
    gallery: [
      { src: peacockPinkGreenJhumkaDisplay.url, alt: "Peacock Design Pink Green Gold Jhumka Earrings — product display on white background" },
      { src: peacockPinkGreenJhumkaModel.url, alt: "Model wearing the Peacock Design Pink Green Gold Jhumka Earrings" },
    ],
  },
  {
    id: "brass-floral-hoop-jhumka-earrings",
    name: "Brass Floral Hoop Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 550,
    material: "Brass",
    image: floralHoopBlackModel.url,
    gallery: [
      { src: floralHoopBlackModel.url, alt: "Model wearing Brass Floral Hoop Jhumka Earrings in Black" },
      { src: floralHoopBlackDisplay.url, alt: "Brass Floral Hoop Jhumka Earrings — Black product-only photo" },
      { src: floralHoopRedDisplay.url, alt: "Brass Floral Hoop Jhumka Earrings — Red product-only photo" },
      { src: floralHoopTurquoiseDisplay.url, alt: "Brass Floral Hoop Jhumka Earrings — Turquoise Blue product-only photo" },
    ],
    colourVariants: [
      { id: "black", label: "Black", photoIndexes: [0, 1] },
      { id: "red", label: "Red", photoIndexes: [2] },
      { id: "turquoise-blue", label: "Turquoise Blue", photoIndexes: [3] },
    ],
  },
  {
    id: "brass-lotus-floral-drop-earrings",
    name: "Brass Lotus Floral Drop Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 349,
    material: "Brass",
    image: lotusFloralModel.url,
    gallery: [
      { src: lotusFloralModel.url, alt: "Model wearing Brass Lotus Floral Drop Earrings in Yellow & Red" },
      { src: lotusFloralDisplay.url, alt: "Brass Lotus Floral Drop Earrings — Yellow & Red product-only photo" },
    ],
    colourVariants: [{ id: "yellow-red", label: "Yellow & Red", photoIndexes: [0, 1] }],
  },
  {
    id: "brass-round-motif-chain-jhumka-earrings",
    name: "Brass Round Motif Chain Jhumka Earrings",
    category: "Earrings",
    categorySlug: "earrings",
    price: 985,
    material: "Brass",
    photoOrder: "product-first",
    image: roundChainDisplay.url,
    gallery: [
      { src: roundChainDisplay.url, alt: "Brass Round Motif Chain Jhumka Earrings — Green & Multicolour product-only photo" },
      { src: roundChainModel.url, alt: "Model wearing Brass Round Motif Chain Jhumka Earrings in Green & Multicolour" },
    ],
    colourVariants: [{ id: "green-multicolour", label: "Green & Multicolour", photoIndexes: [0, 1] }],
  },
  {
    id: "gold-embellished-round-handle-clutch",
    bagCategorySlug: "clutch-bags",
    name: "Golden Brass Round Handle Clutch",
    price: 1750,
    category: "Party & Clutch Bags",
    categorySlug: "party-clutch-bags",
    image: goldRoundHandleModel.url,
    gallery: [
      { src: goldRoundHandleModel.url, alt: "Gold Embellished Round Handle Clutch held by a model in a cream outfit" },
      { src: goldRoundHandlePaisley.url, alt: "Gold Embellished Round Handle Clutch — golden paisley front and side product photo" },
    ],
  },
  {
    id: "brass-peacock-motif-stone-cuff-bracelet",
    name: "Brass Peacock Motif Stone Cuff Bracelet",
    category: "Brass Bracelets & Kadas",
    categorySlug: "brass-bracelets-kadas",
    price: 640,
    material: "Brass",
    image: peacockCuffModel.url,
    gallery: [
      { src: peacockCuffModel.url, alt: "Model wearing Brass Peacock Motif Stone Cuff Bracelet" },
      { src: peacockCuffDisplay.url, alt: "Brass Peacock Motif Stone Cuff Bracelet — product-only photo" },
    ],
  },
  {
    id: "brass-multicolor-kundan-style-cuff-bracelet",
    name: "Brass Multicolor Kundan-Style Cuff Bracelet",
    category: "Brass Bracelets & Kadas",
    categorySlug: "brass-bracelets-kadas",
    price: 750,
    material: "Brass",
    image: multicolorCuffModel.url,
    gallery: [
      { src: multicolorCuffModel.url, alt: "Model wearing Brass Multicolor Kundan-Style Cuff Bracelet" },
      { src: multicolorCuffDisplay.url, alt: "Brass Multicolor Kundan-Style Cuff Bracelet — product-only photo" },
    ],
  },
];

// Category pages that list their products. Others keep their "coming soon" note.
export const listedCategorySlugs = ["brass-bracelets-kadas", "party-clutch-bags", "tote-bags", "handbags", "clutch-bags", "potli-bags", "jewellery-sets", "watches", "earrings", "ethnic-jewellery", "wedding-occasion-jewellery"];

export const newArrivals = () =>
  products
    .map((product, index) => ({ product, index }))
    .filter(({ product }) => product.newArrival)
    .sort((a, b) => (a.product.newArrivalRank ?? a.index) - (b.product.newArrivalRank ?? b.index))
    .map(({ product }) => product);

export const productsForCategoryPage = (slug: string) =>
  listedCategorySlugs.includes(slug)
    ? products
        .filter((p) => p.categorySlug === slug || p.bagCategorySlug === slug)
        .sort((a, b) => Number(!!a.showLastOnCategoryPage) - Number(!!b.showLastOnCategoryPage))
    : [];
