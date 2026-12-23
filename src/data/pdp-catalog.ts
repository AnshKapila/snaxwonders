/**
 * Snaxwonders Product Detail Page (PDP) Typed Catalog
 * WooCommerce-ready schema: maps 1-to-1 to WC REST / GraphQL product & variation fields later.
 * Unconfirmed commercial/label values use typed constants and render `[confirm]` in dev only.
 */

export const IS_DEV = process.env.NODE_ENV !== "production";

export const UNCONFIRMED_CONSTANTS = {
  PRICE_X: 15, // Confirmed launch pack price ₹15 (20 g)
  OATS_PRICE_X: 25, // Unconfirmed Oats launch price
  BOX_N: 10, // 10 pouches per single-flavour box
  SUBSCRIPTION_DISCOUNT_PCT: 15,
  FSSAI_NO: "13326003000420", // Verified Form C State License (Delhi Dept. of Food Safety)
  GSTIN: "07AAFCO3727L1Z6", // Verified Form GST REG-06
  CIN: "U10799DC2026PTC475054", // Verified MCA Certificate of Incorporation
  SHELF_LIFE_TEXT: "6 months from date of manufacture",
  WHATSAPP_NUMBER: "919999999999",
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
  skuCode: string; // WooCommerce SKU placeholder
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

const SHARED_FAQS: PdpFaqItem[] = [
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
      "We are launching first across East Delhi and expanding quickly. Use the pincode checker above to see estimated delivery timelines and COD eligibility for your area.",
  },
];

function buildGallerySlots(
  slug: string,
  name: string,
  heroCutoutSrc?: string
): PdpMediaItem[] {
  return [
    {
      id: `${slug}-hero`,
      type: "image",
      src: heroCutoutSrc,
      alt: `${name} — front pack hero`,
      label: "Pack Hero",
      aspectRatio: "4/4.3",
      isTransparentCutout: Boolean(heroCutoutSrc),
      slotHint: "Front pack cutout (4:4.3 transparent PNG)",
    },
    {
      id: `${slug}-texture`,
      type: "image",
      alt: `${name} — close-up puff crunch and seasoning texture`,
      label: "Crunch & Texture",
      aspectRatio: "4/4.3",
      slotHint: "Macro shot of baked puffs & seasoning",
    },
    {
      id: `${slug}-ingredients`,
      type: "image",
      alt: `${name} — key ingredients callout`,
      label: "Ingredients",
      aspectRatio: "4/4.3",
      slotHint: "Ingredient flat-lay & callout graphic",
    },
    {
      id: `${slug}-back-pack`,
      type: "image",
      alt: `${name} — back of pack nutrition & FSSAI label`,
      label: "Back of Pack",
      aspectRatio: "4/4.3",
      slotHint: "Back-of-pack label photo (nutrition & FSSAI)",
    },
    {
      id: `${slug}-video`,
      type: "video",
      alt: `${name} — 10-second pour and crunch video`,
      label: "10s Video",
      aspectRatio: "4/4.3",
      slotHint: "10-second muted loop video (.mp4 / .webm)",
      durationIso: "PT10S",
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
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: false },
    bestBeforeNote: { value: "Best before 6 months from packaging date printed on pack.", confirmed: false },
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
      { value: "100% Vegetarian", confirmed: true },
    ],
    whyYoullLoveIt: [
      "Creamy, herby onion seasoning that feels instantly familiar without greasy heaviness.",
      "Oven-baked whole jowar puffs engineered for an airy, satisfyingly crisp bite.",
      "Compact 20 g portion at ₹15—easy to keep in your work bag, pantry, or travel pack.",
    ],
    nutrition: SHARED_NUTRITION_PLACEHOLDER,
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
    media: buildGallerySlots("cream-onion", "Cream & Onion Jowar Puffs", "/images/products/cream-onion.png"),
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
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: false },
    bestBeforeNote: { value: "Best before 6 months from packaging date printed on pack.", confirmed: false },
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
      { value: "100% Vegetarian", confirmed: true },
    ],
    whyYoullLoveIt: [
      "Lively, sun-ripened tomato tang balanced with warm Italian oregano notes.",
      "Light baked texture that keeps every handful crisp from first puff to last.",
      "Zero deep-frying—built for guilt-free movie nights and spontaneous snack cravings.",
    ],
    nutrition: SHARED_NUTRITION_PLACEHOLDER,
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
    media: buildGallerySlots("tomato-oregano", "Tomato & Oregano Jowar Puffs", "/images/products/tomato-oregano.png"),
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
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: false },
    bestBeforeNote: { value: "Best before 6 months from packaging date printed on pack.", confirmed: false },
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
      { value: "100% Vegetarian", confirmed: true },
    ],
    whyYoullLoveIt: [
      "Mellow, rounded cheese flavour with a fresh herb lift—rich without feeling heavy.",
      "Oven-baked jowar puffs that stay crisp and airy down to the last bite.",
      "Crowd-pleasing flavour loved by both adults at work and kids after school.",
    ],
    nutrition: SHARED_NUTRITION_PLACEHOLDER,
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
    media: buildGallerySlots("cheese-herbs", "Cheese & Herbs Jowar Puffs", "/images/products/cheese-herbs.png"),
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
      { value: "100% Vegetarian", confirmed: true },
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
    shelfLife: { value: UNCONFIRMED_CONSTANTS.SHELF_LIFE_TEXT, confirmed: false },
    bestBeforeNote: { value: "Best before 6 months from packaging date printed on individual packs.", confirmed: false },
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
      { value: "100% Vegetarian", confirmed: true },
    ],
    whyYoullLoveIt: [
      "The easiest first order: taste Cream & Onion, Tomato & Oregano, and Cheese & Herbs together.",
      "Each flavour stays sealed in its own whole single-flavour pouch for maximum freshness.",
      "Upgrade to the 3-Box Family Bundle (30 packs total) or subscribe to save 15%.",
    ],
    nutrition: SHARED_NUTRITION_PLACEHOLDER,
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
    media: buildGallerySlots("combo-pack", "The Complete 3-Flavour Tasting Pack", "/images/products/cream-onion.png"),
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
