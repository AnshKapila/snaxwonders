/**
 * Snaxwonders Product Detail Page (PDP) Typed Catalog
 * WooCommerce-ready schema: maps 1-to-1 to WC REST / GraphQL product & variation fields later.
 * Unconfirmed commercial/label values use typed constants and render `[confirm]` in dev only.
 */

import { SUBSCRIPTIONS_ENABLED } from "./features";

export const IS_DEV = process.env.NODE_ENV !== "production";

export const UNCONFIRMED_CONSTANTS = {
  PRICE_X: 15, // Confirmed launch pack price ₹15 (20 g)
  OATS_PRICE_X: 25, // Unconfirmed Oats launch price
  BOX_N: 10, // 10 pouches per single-flavour box
  SUBSCRIPTION_DISCOUNT_PCT: 15,
  FSSAI_NO: "13326003000420", // Verified Form C State License (Delhi Dept. of Food Safety)
  GSTIN: "07AAFCO3727L1Z6", // Verified Form GST REG-06
  CIN: "U10799DC2026PTC475054", // Verified MCA Certificate of Incorporation
  SHELF_LIFE_TEXT: "5 months from date of manufacture",
  WHATSAPP_NUMBER: "919958878351",
  MANUFACTURER_ADDRESS:
    "OPA A.H FOOD & BEVERAGE PRIVATE LIMITED, Ground Floor, P No. 7/3, Kh. No. 804, Plot No. 3, Karkari Road Front, Near Ram Mandir, Gali No. 1, Vishwas Nagar, Shahdara, East Delhi — 110032, India",
} as const;

export interface ConfirmableValue<T = string> {
  value: T;
  confirmed: boolean;
}

export function formatConfirmable(field: ConfirmableValue<string | number>): string {
  const base = String(field.value);
  return !field.confirmed && IS_DEV ? `${base} [confirm]` : base;
}

export type ProductLine = "jowar" | "oats" | "combo";
export type PurchaseType = "one-time" | "subscribe";
export type SubscriptionFrequency = "monthly" | "biweekly";

export interface PdpMediaItem {
  id: string;
  type: "image" | "video";
  src?: string; // undefined renders a fixed-aspect-ratio placeholder slot for user-supplied media
  poster?: string;
  alt: string;
  label: string;
  aspectRatio?: "4/4.3" | "4/5" | "1/1" | "16/9";
  isTransparentCutout?: boolean;
  slotHint?: string;
  durationIso?: string; // e.g. "PT10S" for VideoObject JSON-LD
}

export interface NutritionHighlight {
  label: string;
  value: string;
  sub: string;
}

export interface NutritionRow {
  nutrient: string;
  per100g: ConfirmableValue<string>;
  perPack: ConfirmableValue<string>;
  indent?: boolean;
}

export interface WayToEat {
  id: string;
  occasion: string;
  title: string;
  description: string;
}

export interface PdpFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PdpReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  dateIso: string;
  verifiedBuyer: boolean;
  earlyTaster?: boolean;
}

export interface MarketplacePlatform {
  name: string;
  url: string;
  live: boolean;
}

export interface PdpProduct {
  id: string;
  skuCode: string; // Pouch SKU; keep in step with data/skus.ts
  slug: string;
  name: string;
  line: ProductLine;
  lineLabel: string;
  tagline: string;
  seoDescription: string;
  flavourColour: {
    bg: string;
    deep: string;
    tint: string;
    cardGradient: string;
    ink: string;
  };
  inStock: boolean;
  founderPick: boolean;
  pouchPrice: ConfirmableValue<number>;
  boxSizeN: ConfirmableValue<number>;
  boxPrice: ConfirmableValue<number>;
  subscriptionDiscountPct: ConfirmableValue<number>;
  netQuantity: ConfirmableValue<string>;
  mrpLabel: ConfirmableValue<string>;
  vegetarianMark: true;
  shelfLife: ConfirmableValue<string>;
  bestBeforeNote: ConfirmableValue<string>;
  fssaiLicence: ConfirmableValue<string>;
  manufacturerDetails: ConfirmableValue<string>;
  ingredients: ConfirmableValue<string>;
  allergens: ConfirmableValue<string>;
  storage: ConfirmableValue<string>;
  howToEnjoy: ConfirmableValue<string>;
  pillarChips: ConfirmableValue<string>[];
  nutritionHighlights: NutritionHighlight[];
  whyYoullLoveIt: [string, string, string];
  nutrition: NutritionRow[];
  waysToEat: WayToEat[];
  faqs: PdpFaqItem[];
  questions: PdpFaqItem[];
  reviews: PdpReview[]; // Real reviews only — empty until tasting-round reviews are verified
  media: PdpMediaItem[];
}

export const ALSO_AVAILABLE_PLATFORMS: MarketplacePlatform[] = [
  { name: "Blinkit", url: "https://blinkit.com", live: false },
  { name: "Zepto", url: "https://www.zeptonow.com", live: false },
  { name: "Amazon India", url: "https://www.amazon.in", live: false },
  { name: "Swiggy Instamart", url: "https://www.swiggy.com/instamart", live: false },
];

const CREAM_ONION_NUTRITION: NutritionRow[] = [
  { nutrient: "Energy", per100g: { value: "389.06 kcal", confirmed: true }, perPack: { value: "77.81 kcal", confirmed: true } },
  { nutrient: "Protein", per100g: { value: "10.96 g", confirmed: true }, perPack: { value: "2.19 g", confirmed: true } },
  { nutrient: "Total Fat", per100g: { value: "2.14 g", confirmed: true }, perPack: { value: "0.43 g", confirmed: true } },
  { nutrient: "Trans Fat", per100g: { value: "BLQ (0.01)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Cholesterol", per100g: { value: "BLQ (1.0)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Carbohydrates", per100g: { value: "81.49 g", confirmed: true }, perPack: { value: "16.30 g", confirmed: true } },
  { nutrient: "Total Sugar", per100g: { value: "BLQ (1.0)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Dietary Fiber", per100g: { value: "5.94 g", confirmed: true }, perPack: { value: "1.19 g", confirmed: true }, indent: true },
  { nutrient: "Sodium", per100g: { value: "120.0 mg", confirmed: true }, perPack: { value: "24.0 mg", confirmed: true } },
  { nutrient: "Total Salt", per100g: { value: "0.29 g", confirmed: true }, perPack: { value: "0.06 g", confirmed: true }, indent: true },
  { nutrient: "Calcium (as Ca)", per100g: { value: "312.50 mg", confirmed: true }, perPack: { value: "62.50 mg", confirmed: true } },
  { nutrient: "Iron (as Fe)", per100g: { value: "1.26 mg", confirmed: true }, perPack: { value: "0.25 mg", confirmed: true } },
];

const CHEESE_HERBS_NUTRITION: NutritionRow[] = [
  { nutrient: "Energy", per100g: { value: "394.58 kcal", confirmed: true }, perPack: { value: "78.92 kcal", confirmed: true } },
  { nutrient: "Protein", per100g: { value: "11.33 g", confirmed: true }, perPack: { value: "2.27 g", confirmed: true } },
  { nutrient: "Total Fat", per100g: { value: "2.60 g", confirmed: true }, perPack: { value: "0.52 g", confirmed: true } },
  { nutrient: "Trans Fat", per100g: { value: "BLQ (0.01)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Cholesterol", per100g: { value: "BLQ (1.0)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Carbohydrates", per100g: { value: "81.78 g", confirmed: true }, perPack: { value: "16.36 g", confirmed: true } },
  { nutrient: "Total Sugar", per100g: { value: "BLQ (1.0)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Dietary Fiber", per100g: { value: "6.14 g", confirmed: true }, perPack: { value: "1.23 g", confirmed: true }, indent: true },
  { nutrient: "Sodium", per100g: { value: "135.0 mg", confirmed: true }, perPack: { value: "27.0 mg", confirmed: true } },
  { nutrient: "Total Salt", per100g: { value: "0.30 g", confirmed: true }, perPack: { value: "0.06 g", confirmed: true }, indent: true },
  { nutrient: "Calcium (as Ca)", per100g: { value: "317.52 mg", confirmed: true }, perPack: { value: "63.50 mg", confirmed: true } },
  { nutrient: "Iron (as Fe)", per100g: { value: "1.42 mg", confirmed: true }, perPack: { value: "0.28 mg", confirmed: true } },
];

const TOMATO_OREGANO_NUTRITION: NutritionRow[] = [
  { nutrient: "Energy", per100g: { value: "401.75 kcal", confirmed: true }, perPack: { value: "80.35 kcal", confirmed: true } },
  { nutrient: "Protein", per100g: { value: "11.44 g", confirmed: true }, perPack: { value: "2.29 g", confirmed: true } },
  { nutrient: "Total Fat", per100g: { value: "2.95 g", confirmed: true }, perPack: { value: "0.59 g", confirmed: true } },
  { nutrient: "Trans Fat", per100g: { value: "BLQ (0.01)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Cholesterol", per100g: { value: "BLQ (1.0)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Carbohydrates", per100g: { value: "82.36 g", confirmed: true }, perPack: { value: "16.47 g", confirmed: true } },
  { nutrient: "Total Sugar", per100g: { value: "BLQ (1.0)", confirmed: true }, perPack: { value: "BLQ", confirmed: true }, indent: true },
  { nutrient: "Dietary Fiber", per100g: { value: "5.65 g", confirmed: true }, perPack: { value: "1.13 g", confirmed: true }, indent: true },
  { nutrient: "Sodium", per100g: { value: "127.0 mg", confirmed: true }, perPack: { value: "25.4 mg", confirmed: true } },
  { nutrient: "Total Salt", per100g: { value: "0.29 g", confirmed: true }, perPack: { value: "0.06 g", confirmed: true }, indent: true },
  { nutrient: "Calcium (as Ca)", per100g: { value: "313.46 mg", confirmed: true }, perPack: { value: "62.69 mg", confirmed: true } },
  { nutrient: "Iron (as Fe)", per100g: { value: "1.35 mg", confirmed: true }, perPack: { value: "0.27 mg", confirmed: true } },
];

const SHARED_NUTRITION_PLACEHOLDER: NutritionRow[] = [
  {
    nutrient: "Energy",
    per100g: { value: "412 kcal", confirmed: false },
    perPack: { value: "82 kcal", confirmed: false },
  },
  {
    nutrient: "Protein",
    per100g: { value: "8.4 g", confirmed: false },
    perPack: { value: "1.7 g", confirmed: false },
  },
  {
    nutrient: "Carbohydrates",
    per100g: { value: "68.0 g", confirmed: false },
    perPack: { value: "13.6 g", confirmed: false },
  },
  {
    nutrient: "Total Sugars",
    per100g: { value: "3.2 g", confirmed: false },
    perPack: { value: "0.6 g", confirmed: false },
    indent: true,
  },
  {
    nutrient: "Dietary Fiber",
    per100g: { value: "6.5 g", confirmed: false },
    perPack: { value: "1.3 g", confirmed: false },
    indent: true,
  },
  {
    nutrient: "Total Fat",
    per100g: { value: "11.5 g", confirmed: false },
    perPack: { value: "2.3 g", confirmed: false },
  },
  {
    nutrient: "Saturated Fat",
    per100g: { value: "1.8 g", confirmed: false },
    perPack: { value: "0.4 g", confirmed: false },
    indent: true,
  },
  {
    nutrient: "Trans Fat",
    per100g: { value: "0.0 g", confirmed: false },
    perPack: { value: "0.0 g", confirmed: false },
    indent: true,
  },
  {
    nutrient: "Sodium",
    per100g: { value: "620 mg", confirmed: false },
    perPack: { value: "124 mg", confirmed: false },
  },
  {
    nutrient: "Calcium",
    per100g: { value: "45 mg", confirmed: false },
    perPack: { value: "9 mg", confirmed: false },
  },
];

const ALL_SHARED_FAQS: PdpFaqItem[] = [
  {
    id: "baked-or-fried",
    question: "Are Snaxwonders Jowar Puffs baked or fried?",
    answer:
      "They are oven-baked to an airy, crispy crunch—never deep-fried—so they feel noticeably lighter than traditional fried snacks.",
  },
  {
    id: "pouch-vs-box",
    question: "What is the difference between a single pouch and a box?",
    answer:
      "A single pouch is our 20 g launch pack. A box contains 10 single-flavour pouches (20 g each) for stocking your pantry, desk, or family snack shelf. Boxes are never mixed-flavour; use Mix & Match to combine multiple flavours.",
  },
  {
    id: "subscription-flex",
    question: "Can I pause, skip or cancel a snack subscription anytime?",
    answer:
      "Yes. Choose monthly or every-2-weeks delivery, save 15% on every order, and skip, pause or cancel anytime with no lock-in.",
  },
  {
    id: "delivery-cod",
    question: "Do you offer Cash on Delivery (COD) and pan-India shipping?",
    answer:
      "Yes. Enter your address at checkout to see the delivery charge and whether Cash on Delivery is available before you order.",
  },
];

const SHARED_FAQS = ALL_SHARED_FAQS.filter(
  (faq) => SUBSCRIPTIONS_ENABLED || faq.id !== "subscription-flex"
);

function buildGallerySlots(
  slug: string,
  name: string,
  heroSrc?: string,
  bowlMacroSrc?: string,
  ingredientsSrc?: string,
  lifestyleSrc?: string,
  backPackSrc?: string,
  isTransparentCutout = false
): PdpMediaItem[] {
  return [
    {
      id: `${slug}-hero`,
      type: "image",
      src: heroSrc,
      alt: `${name} — front pack hero`,
      label: "Pack Hero",
      aspectRatio: "4/4.3",
      isTransparentCutout,
      slotHint: "Front pack shot (4:5)",
    },
    {
      id: `${slug}-texture`,
      type: "image",
      src: bowlMacroSrc,
      alt: `${name} — close-up puff crunch and seasoning texture`,
      label: "Crunch & Texture",
      aspectRatio: "4/4.3",
      slotHint: "Macro shot of baked puffs & seasoning",
    },
    {
      id: `${slug}-ingredients`,
      type: "image",
      src: ingredientsSrc,
      alt: `${name} — key ingredients flat-lay`,
      label: "Ingredients",
      aspectRatio: "4/4.3",
      slotHint: "Ingredient flat-lay & callout graphic",
    },
    {
      id: `${slug}-lifestyle`,
      type: "image",
      src: lifestyleSrc,
      alt: `${name} — snack occasion lifestyle`,
      label: "Lifestyle",
      aspectRatio: "4/4.3",
      slotHint: "Snack occasion lifestyle photo",
    },
    {
      id: `${slug}-back-pack`,
      type: "image",
      src: backPackSrc,
      alt: `${name} — back of pack nutrition & FSSAI label`,
      label: "Back of Pack",
      aspectRatio: "4/4.3",
      slotHint: "Back-of-pack label photo (nutrition & FSSAI)",
    },
  ];
}

export const PDP_CATALOG: PdpProduct[] = [
  {
    id: "cream-onion",
    skuCode: "SW-JW-CO-20G",
    slug: "cream-onion",
    name: "Cream & Onion",
    line: "jowar",
    lineLabel: "Jowar Puffs",
    tagline: "Smooth, savoury cream & onion seasoning on airy oven-baked jowar puffs.",
    seoDescription:
      "Shop Snaxwonders Cream & Onion Jowar Puffs—airy, oven-baked whole jowar puffs coated in smooth, herby cream & onion seasoning. 20 g launch pack at ₹15.",
    flavourColour: {
      bg: "#82D943",
      deep: "#2E7D20",
      tint: "#E6F4DB",
      cardGradient:
        "radial-gradient(circle at 50% 38%, #E6F8D0 0%, #8CE04B 58%, #347A1E 100%)",
      ink: "#1E1210",
    },
    inStock: true,
    founderPick: true,
    pouchPrice: { value: UNCONFIRMED_CONSTANTS.PRICE_X, confirmed: true },
    boxSizeN: { value: UNCONFIRMED_CONSTANTS.BOX_N, confirmed: true },
    boxPrice: { value: UNCONFIRMED_CONSTANTS.PRICE_X * UNCONFIRMED_CONSTANTS.BOX_N, confirmed: true },
    subscriptionDiscountPct: { value: UNCONFIRMED_CONSTANTS.SUBSCRIPTION_DISCOUNT_PCT, confirmed: false },
    netQuantity: { value: "20 g", confirmed: true },
    mrpLabel: { value: "₹15 (incl. of all taxes)", confirmed: true },
    vegetarianMark: true,
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: true },
    bestBeforeNote: { value: "Best before 5 months from packaging date printed on pack.", confirmed: true },
    fssaiLicence: { value: UNCONFIRMED_CONSTANTS.FSSAI_NO, confirmed: true },
    manufacturerDetails: { value: UNCONFIRMED_CONSTANTS.MANUFACTURER_ADDRESS, confirmed: true },
    ingredients: {
      value:
        "Jowar (Sorghum) Grits, Edible Vegetable Oil (Rice Bran / Sunflower), Cream & Onion Seasoning (Dehydrated Onion, Milk Solids, Salt, Parsley, Herbs, Permitted Natural Flavouring Substances). Refer to physical pack for exact % declaration.",
      confirmed: false,
    },
    allergens: {
      value: "Contains Milk Solids. Processed in a facility that may handle cereals containing gluten and soy. Refer to pack for verified allergen statement.",
      confirmed: false,
    },
    storage: {
      value: "Store in a cool, dry and hygienic place away from direct sunlight. Consume immediately once opened for peak crunch.",
      confirmed: true,
    },
    howToEnjoy: {
      value: "Enjoy straight from the pouch, pour into a sharing bowl, or pair with chilled buttermilk or fresh fruit.",
      confirmed: true,
    },
    pillarChips: [
      { value: "Made with Jowar", confirmed: true },
      { value: "Oven-Baked", confirmed: true },
      { value: "Airy & Crispy", confirmed: true },
    ],
    nutritionHighlights: [
      { label: "Total Sugar", value: "<1%", sub: "<0.2 g / pack" },
      { label: "Total Fat", value: "2.14%", sub: "0.43 g / pack" },
      { label: "Protein", value: "10.96 g", sub: "per 100 g" },
      { label: "Calories", value: "77.8 kcal", sub: "per 20 g pack" },
      { label: "Dietary Fiber", value: "5.94 g", sub: "per 100 g" },
      { label: "Calcium", value: "312.5 mg", sub: "per 100 g" },
    ],
    whyYoullLoveIt: [
      "Creamy, herby onion seasoning that feels instantly familiar—with just 2.14% fat and under 1% sugar.",
      "Oven-baked whole jowar puffs delivering 10.96 g protein and 5.94 g fiber per 100 g.",
      "Compact 20 g portion at ₹15 (only 77.8 kcal per pack)—zero detectable trans fat or cholesterol.",
    ],
    nutrition: CREAM_ONION_NUTRITION,
    waysToEat: [
      {
        id: "co-desk",
        occasion: "4 PM Desk Break",
        title: "Straight from the pouch",
        description: "Clean, non-greasy crunch that keeps your keyboard spotless between meetings.",
      },
      {
        id: "co-bowl",
        occasion: "Evening Hangout",
        title: "Pour into a sharing bowl",
        description: "Set out alongside roasted nuts and a chilled mint-lime cooler for effortless hosting.",
      },
      {
        id: "co-dip",
        occasion: "Dip & Scoop",
        title: "Pair with hung-curd dip",
        description: "The light, round puff shape holds thick herb yogurt or hummus without snapping.",
      },
      {
        id: "co-travel",
        occasion: "On the Move",
        title: "Commute & travel companion",
        description: "Nitrogen-flushed 20 g pack slips neatly into backpacks and car consoles.",
      },
    ],
    faqs: SHARED_FAQS,
    questions: SHARED_FAQS,
    reviews: [],
    media: buildGallerySlots(
      "cream-onion",
      "Cream & Onion Jowar Puffs",
      "/images/products/cream-and-onion-hero.png",
      "/images/products/cream-and-onion-bowl-macro.png",
      "/images/products/cream-and-onion-ingredients.png",
      "/images/products/cream-and-onion-lifestyle.png",
      "/images/products/cream-and-onion-back.png",
      false
    ),
  },
  {
    id: "tomato-oregano",
    skuCode: "SW-JW-TO-20G",
    slug: "tomato-oregano",
    name: "Tomato & Oregano",
    line: "jowar",
    lineLabel: "Jowar Puffs",
    tagline: "Bright, tangy tomato with fragrant oregano on light, crispy baked jowar puffs.",
    seoDescription:
      "Shop Snaxwonders Tomato & Oregano Jowar Puffs—zesty tomato and aromatic oregano seasoning on oven-baked jowar puffs. 20 g launch pack at ₹15.",
    flavourColour: {
      bg: "#D91E2A",
      deep: "#960E18",
      tint: "#FDE7E8",
      cardGradient:
        "radial-gradient(circle at 50% 38%, #FF9696 0%, #E02B37 62%, #9B0D16 100%)",
      ink: "#FFF6EE",
    },
    inStock: true,
    founderPick: false,
    pouchPrice: { value: UNCONFIRMED_CONSTANTS.PRICE_X, confirmed: true },
    boxSizeN: { value: UNCONFIRMED_CONSTANTS.BOX_N, confirmed: true },
    boxPrice: { value: UNCONFIRMED_CONSTANTS.PRICE_X * UNCONFIRMED_CONSTANTS.BOX_N, confirmed: true },
    subscriptionDiscountPct: { value: UNCONFIRMED_CONSTANTS.SUBSCRIPTION_DISCOUNT_PCT, confirmed: false },
    netQuantity: { value: "20 g", confirmed: true },
    mrpLabel: { value: "₹15 (incl. of all taxes)", confirmed: true },
    vegetarianMark: true,
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: true },
    bestBeforeNote: { value: "Best before 5 months from packaging date printed on pack.", confirmed: true },
    fssaiLicence: { value: UNCONFIRMED_CONSTANTS.FSSAI_NO, confirmed: true },
    manufacturerDetails: { value: UNCONFIRMED_CONSTANTS.MANUFACTURER_ADDRESS, confirmed: true },
    ingredients: {
      value:
        "Jowar (Sorghum) Grits, Edible Vegetable Oil (Rice Bran / Sunflower), Tomato & Oregano Seasoning (Tomato Powder, Dried Oregano, Garlic, Mild Spices, Sugar, Salt). Refer to physical pack for exact % declaration.",
      confirmed: false,
    },
    allergens: {
      value: "Processed in a facility that may handle milk solids, soy, and cereals containing gluten. Refer to pack for verified allergen statement.",
      confirmed: false,
    },
    storage: {
      value: "Store in a cool, dry place away from direct sunlight. Reseal or finish shortly after opening.",
      confirmed: true,
    },
    howToEnjoy: {
      value: "Great for movie nights, road trips, or sprinkled over a fresh kachumber or pasta bowl for extra crunch.",
      confirmed: true,
    },
    pillarChips: [
      { value: "Made with Jowar", confirmed: true },
      { value: "Oven-Baked", confirmed: true },
      { value: "Airy & Crispy", confirmed: true },
    ],
    nutritionHighlights: [
      { label: "Total Sugar", value: "<1%", sub: "<0.2 g / pack" },
      { label: "Total Fat", value: "2.95%", sub: "0.59 g / pack" },
      { label: "Protein", value: "11.44 g", sub: "per 100 g" },
      { label: "Calories", value: "80.4 kcal", sub: "per 20 g pack" },
      { label: "Dietary Fiber", value: "5.65 g", sub: "per 100 g" },
      { label: "Calcium", value: "313.5 mg", sub: "per 100 g" },
    ],
    whyYoullLoveIt: [
      "Lively, sun-ripened tomato tang and aromatic oregano—with under 1% sugar and only 2.95% fat.",
      "Oven-baked whole jowar puffs packing 11.44 g protein and 5.65 g dietary fiber per 100 g.",
      "Zero deep-frying and zero detectable trans fat—just 80.4 kcal per 20 g launch pack.",
    ],
    nutrition: TOMATO_OREGANO_NUTRITION,
    waysToEat: [
      {
        id: "to-movie",
        occasion: "Movie Night",
        title: "The popcorn alternative",
        description: "Bold, pizza-inspired tang with a crisp crunch that lasts through the whole film.",
      },
      {
        id: "to-salad",
        occasion: "Crunchy Topper",
        title: "Scatter over fresh salads",
        description: "Swap fried croutons for tangy Tomato & Oregano puffs right before serving.",
      },
      {
        id: "to-salsa",
        occasion: "Game Night",
        title: "Scoop with fresh salsa",
        description: "Pairs naturally with chunky tomato salsa or creamy guacamole.",
      },
    ],
    faqs: SHARED_FAQS,
    questions: SHARED_FAQS,
    reviews: [],
    media: buildGallerySlots(
      "tomato-oregano",
      "Tomato & Oregano Jowar Puffs",
      "/images/products/tomato-and-oregano-hero.png",
      "/images/products/tomato-and-oregano-bowl-macro.png",
      "/images/products/tomato-and-oregano-ingredients.png",
      "/images/products/tomato-and-oregano-lifestyle.png",
      "/images/products/tomato-and-oregano-back.png",
      false
    ),
  },
  {
    id: "cheese-herbs",
    skuCode: "SW-JW-CH-20G",
    slug: "cheese-herbs",
    name: "Cheese & Herbs",
    line: "jowar",
    lineLabel: "Jowar Puffs",
    tagline: "Rich, mellow cheese lifted by aromatic garden herbs on airy baked jowar puffs.",
    seoDescription:
      "Shop Snaxwonders Cheese & Herbs Jowar Puffs—comforting cheesy flavour balanced with savoury herbs on oven-baked whole jowar puffs. 20 g launch pack at ₹15.",
    flavourColour: {
      bg: "#FF7A21",
      deep: "#B44700",
      tint: "#FFF0E2",
      cardGradient:
        "radial-gradient(circle at 50% 38%, #FFDF9E 0%, #FFA338 56%, #D95708 100%)",
      ink: "#1E1210",
    },
    inStock: true,
    founderPick: false,
    pouchPrice: { value: UNCONFIRMED_CONSTANTS.PRICE_X, confirmed: true },
    boxSizeN: { value: UNCONFIRMED_CONSTANTS.BOX_N, confirmed: true },
    boxPrice: { value: UNCONFIRMED_CONSTANTS.PRICE_X * UNCONFIRMED_CONSTANTS.BOX_N, confirmed: true },
    subscriptionDiscountPct: { value: UNCONFIRMED_CONSTANTS.SUBSCRIPTION_DISCOUNT_PCT, confirmed: false },
    netQuantity: { value: "20 g", confirmed: true },
    mrpLabel: { value: "₹15 (incl. of all taxes)", confirmed: true },
    vegetarianMark: true,
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: true },
    bestBeforeNote: { value: "Best before 5 months from packaging date printed on pack.", confirmed: true },
    fssaiLicence: { value: UNCONFIRMED_CONSTANTS.FSSAI_NO, confirmed: true },
    manufacturerDetails: { value: UNCONFIRMED_CONSTANTS.MANUFACTURER_ADDRESS, confirmed: true },
    ingredients: {
      value:
        "Jowar (Sorghum) Grits, Edible Vegetable Oil (Rice Bran / Sunflower), Cheese & Herbs Seasoning (Cheese Powder, Milk Solids, Mixed Herbs, Salt, Mild Spices). Refer to physical pack for exact % declaration.",
      confirmed: false,
    },
    allergens: {
      value: "Contains Milk & Cheese Solids. Processed in a facility that may handle soy and cereals containing gluten. Refer to pack for verified allergen statement.",
      confirmed: false,
    },
    storage: {
      value: "Store in a cool, dry place away from direct sunlight. Consume immediately once opened.",
      confirmed: true,
    },
    howToEnjoy: {
      value: "Ideal for mid-afternoon study sessions, kids' snack boxes, or paired with tomato soup.",
      confirmed: true,
    },
    pillarChips: [
      { value: "Made with Jowar", confirmed: true },
      { value: "Oven-Baked", confirmed: true },
      { value: "Airy & Crispy", confirmed: true },
    ],
    nutritionHighlights: [
      { label: "Total Sugar", value: "<1%", sub: "<0.2 g / pack" },
      { label: "Total Fat", value: "2.60%", sub: "0.52 g / pack" },
      { label: "Protein", value: "11.33 g", sub: "per 100 g" },
      { label: "Calories", value: "78.9 kcal", sub: "per 20 g pack" },
      { label: "Dietary Fiber", value: "6.14 g", sub: "per 100 g" },
      { label: "Calcium", value: "317.5 mg", sub: "per 100 g" },
    ],
    whyYoullLoveIt: [
      "Mellow, rounded cheese flavour with a fresh herb lift—only 2.60% fat and under 1% sugar.",
      "Oven-baked jowar puffs delivering 11.33 g protein, 6.14 g fiber, and 317.5 mg calcium per 100 g.",
      "Just 78.9 kcal per 20 g pack with zero detectable trans fat or cholesterol.",
    ],
    nutrition: CHEESE_HERBS_NUTRITION,
    waysToEat: [
      {
        id: "ch-soup",
        occasion: "Cosy Bowl",
        title: "Float over warm tomato soup",
        description: "Adds an instant herby, cheesy crunch instead of heavy fried breadsticks.",
      },
      {
        id: "ch-afterschool",
        occasion: "After School",
        title: "Smart family snack box",
        description: "Baked whole grain goodness in a flavour everyone reaches for first.",
      },
      {
        id: "ch-work",
        occasion: "Focus Mode",
        title: "Desk-drawer staple",
        description: "Savoury, comforting, and portioned cleanly in a 20 g pack.",
      },
    ],
    faqs: SHARED_FAQS,
    questions: SHARED_FAQS,
    reviews: [],
    media: buildGallerySlots(
      "cheese-herbs",
      "Cheese & Herbs Jowar Puffs",
      "/images/products/cheese-and-herbs-hero.png",
      "/images/products/cheese-and-herbs-bowl-macro.png",
      "/images/products/cheese-and-herbs-ingredients.png",
      "/images/products/cheese-and-herbs-lifestyle.png",
      "/images/products/cheese-and-herbs-back.png",
      false
    ),
  },
  {
    id: "chocolate-strawberry",
    skuCode: "SW-OT-CS-20G",
    slug: "chocolate-strawberry",
    name: "Chocolate & Strawberry",
    line: "oats",
    lineLabel: "Oats Puffs",
    tagline: "Cocoa-dusted baked oats puffs with a playful hint of strawberry—coming soon.",
    seoDescription:
      "Preview Snaxwonders Chocolate & Strawberry Oats Puffs—oven-baked whole oats puffs with cocoa and berry notes. Join the back-in-stock list for launch alerts.",
    flavourColour: {
      bg: "#7E2257",
      deep: "#4E1135",
      tint: "#F7E6EF",
      cardGradient:
        "radial-gradient(circle at 50% 38%, #C46B9C 0%, #8C2B62 60%, #4E1135 100%)",
      ink: "#FFF6EE",
    },
    inStock: false, // Marked out of stock / coming soon so Back-in-Stock UI is demonstrable
    founderPick: false,
    pouchPrice: { value: UNCONFIRMED_CONSTANTS.OATS_PRICE_X, confirmed: false },
    boxSizeN: { value: UNCONFIRMED_CONSTANTS.BOX_N, confirmed: false },
    boxPrice: {
      value: UNCONFIRMED_CONSTANTS.OATS_PRICE_X * UNCONFIRMED_CONSTANTS.BOX_N,
      confirmed: false,
    },
    subscriptionDiscountPct: { value: UNCONFIRMED_CONSTANTS.SUBSCRIPTION_DISCOUNT_PCT, confirmed: false },
    netQuantity: { value: "20 g", confirmed: false },
    mrpLabel: { value: "₹25 (incl. of all taxes)", confirmed: false },
    vegetarianMark: true,
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: false },
    bestBeforeNote: { value: "Best before 6 months from packaging date printed on pack.", confirmed: false },
    fssaiLicence: { value: UNCONFIRMED_CONSTANTS.FSSAI_NO, confirmed: true },
    manufacturerDetails: { value: UNCONFIRMED_CONSTANTS.MANUFACTURER_ADDRESS, confirmed: true },
    ingredients: {
      value:
        "Whole Grain Oats, Cocoa Solids, Natural Strawberry Flavouring, Unrefined Sugar, Edible Vegetable Oil. Final pack declaration to be confirmed at launch.",
      confirmed: false,
    },
    allergens: {
      value: "Contains Oats. Processed in a facility that handles milk solids and soy. Refer to physical pack upon launch.",
      confirmed: false,
    },
    storage: {
      value: "Store in a cool, dry place away from heat and direct sunlight.",
      confirmed: true,
    },
    howToEnjoy: {
      value: "Enjoy as an after-dinner sweet crunch, over yogurt bowls, or alongside cold milk.",
      confirmed: true,
    },
    pillarChips: [
      { value: "Whole Grain Oats", confirmed: false },
      { value: "Oven-Baked", confirmed: true },
      { value: "Light Sweet Crunch", confirmed: false },
    ],
    nutritionHighlights: [
      { label: "Total Sugar", value: "TBD", sub: "lab test pending" },
      { label: "Total Fat", value: "TBD", sub: "oven-baked" },
      { label: "Protein", value: "TBD", sub: "whole oats" },
      { label: "Calories", value: "TBD", sub: "per 20 g pack" },
    ],
    whyYoullLoveIt: [
      "Satisfies sweet cravings with real cocoa and bright strawberry notes.",
      "Oven-baked whole oats puffs that stay light, crisp, and never cloying.",
      "Versatile enough for straight-from-the-pack snacking or yogurt-bowl topping.",
    ],
    nutrition: SHARED_NUTRITION_PLACEHOLDER,
    waysToEat: [
      {
        id: "cs-afterdinner",
        occasion: "Sweet Craving",
        title: "Light after-dinner bite",
        description: "A crisp cocoa-berry treat when you want something sweet without heavy dessert.",
      },
      {
        id: "cs-yogurt",
        occasion: "Breakfast Bowl",
        title: "Top Greek yogurt & fruit",
        description: "Sprinkle over cold yogurt and sliced banana for an instant crunchy parfait.",
      },
      {
        id: "cs-milk",
        occasion: "Late Night",
        title: "Pair with chilled milk",
        description: "Crisp cocoa-strawberry puffs that turn a glass of cold milk into a treat.",
      },
    ],
    faqs: SHARED_FAQS,
    questions: SHARED_FAQS,
    reviews: [],
    media: buildGallerySlots("chocolate-strawberry", "Chocolate & Strawberry Oats Puffs"),
  },
  {
    id: "fixed-combo-pack",
    skuCode: "SW-JW-COMBO-3X20G",
    slug: "combo-pack",
    name: "The Complete 3-Flavour Tasting Pack",
    line: "combo",
    lineLabel: "Fixed Combo Pack",
    tagline: "All three launch Jowar Puff flavours (3 × 20 g packs) bundled together in one tasting set.",
    seoDescription:
      "Try all three Snaxwonders baked Jowar Puff flavours—Cream & Onion, Tomato & Oregano, and Cheese & Herbs—in one 3-pack Tasting Combo at ₹45.",
    flavourColour: {
      bg: "#F5A623",
      deep: "#B45309",
      tint: "#FEF3DE",
      cardGradient:
        "radial-gradient(circle at 50% 38%, #FFE5B4 0%, #F5A623 62%, #B45309 100%)",
      ink: "#1E1210",
    },
    inStock: true,
    founderPick: true,
    pouchPrice: { value: 45, confirmed: true },
    boxSizeN: { value: 3, confirmed: true }, // 3 single-flavour boxes (30 pouches total)
    boxPrice: { value: 450, confirmed: true },
    subscriptionDiscountPct: { value: UNCONFIRMED_CONSTANTS.SUBSCRIPTION_DISCOUNT_PCT, confirmed: false },
    netQuantity: { value: "60 g (3 × 20 g packs)", confirmed: true },
    mrpLabel: { value: "₹45 (incl. of all taxes)", confirmed: true },
    vegetarianMark: true,
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: true },
    bestBeforeNote: { value: "Best before 5 months from packaging date printed on individual packs.", confirmed: true },
    fssaiLicence: { value: UNCONFIRMED_CONSTANTS.FSSAI_NO, confirmed: true },
    manufacturerDetails: { value: UNCONFIRMED_CONSTANTS.MANUFACTURER_ADDRESS, confirmed: true },
    ingredients: {
      value:
        "Includes 1 × Cream & Onion (20 g), 1 × Tomato & Oregano (20 g), and 1 × Cheese & Herbs (20 g). Refer to each individual pouch for verified ingredients.",
      confirmed: true,
    },
    allergens: {
      value: "Contains Milk & Cheese Solids (in Cream & Onion and Cheese & Herbs packs). Refer to each individual pouch for full allergen declarations.",
      confirmed: false,
    },
    storage: {
      value: "Store individual sealed pouches in a cool, dry place away from direct sunlight.",
      confirmed: true,
    },
    howToEnjoy: {
      value: "Taste all three launch flavours side by side to pick your favourite before ordering full single-flavour boxes.",
      confirmed: true,
    },
    pillarChips: [
      { value: "All 3 Flavours", confirmed: true },
      { value: "Made with Jowar", confirmed: true },
      { value: "Oven-Baked", confirmed: true },
    ],
    nutritionHighlights: [
      { label: "Total Sugar", value: "<1%", sub: "<0.2 g / pack" },
      { label: "Total Fat", value: "2.1–2.9%", sub: "<0.6 g / pack" },
      { label: "Protein", value: "~11 g", sub: "per 100 g" },
      { label: "Calories", value: "78–80 kcal", sub: "per 20 g pack" },
      { label: "Dietary Fiber", value: "5.7–6.1 g", sub: "per 100 g" },
      { label: "Calcium", value: "312+ mg", sub: "per 100 g" },
    ],
    whyYoullLoveIt: [
      "The easiest first order: taste Cream & Onion, Tomato & Oregano, and Cheese & Herbs together.",
      "Every flavour is oven-baked with under 1% sugar, under 3% fat, and ~11 g protein per 100 g.",
      "Upgrade to the 3-Box Family Bundle (30 packs total) to stock the whole pantry.",
    ],
    nutrition: CREAM_ONION_NUTRITION,
    waysToEat: [
      {
        id: "cb-taste",
        occasion: "First Order",
        title: "Host a 3-flavour taste test",
        description: "Find your household favourite in one sitting—creamy, cheesy, or tangy.",
      },
      {
        id: "cb-office",
        occasion: "Desk Variety",
        title: "One flavour for each mood",
        description: "Rotate through all three flavours across your work week without snack fatigue.",
      },
      {
        id: "cb-gift",
        occasion: "Share & Gift",
        title: "Easy pantry starter",
        description: "A simple, approachable introduction to oven-baked whole jowar puffs.",
      },
    ],
    faqs: SHARED_FAQS,
    questions: SHARED_FAQS,
    reviews: [],
    media: buildGallerySlots(
      "combo-pack",
      "The Complete 3-Flavour Tasting Pack",
      "/images/products/cream-onion.png",
      undefined,
      undefined,
      undefined,
      undefined,
      true
    ),
  },
];

const SLUG_ALIASES: Record<string, string> = {
  "cream-and-onion": "cream-onion",
  "cheese-and-herbs": "cheese-herbs",
  "tomato-and-oregano": "tomato-oregano",
};

export function getPdpProductBySlug(slug: string): PdpProduct | undefined {
  const normalized = SLUG_ALIASES[slug] ?? slug;
  return PDP_CATALOG.find((p) => p.slug === normalized);
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${UNCONFIRMED_CONSTANTS.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
