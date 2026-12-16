export interface ProductSku {
  id: string;
  slug: string;
  index: string;
  line: "Jowar Puffs" | "Oats Puffs";
  name: string;
  occasion: string;
  tagline: string;
  waysToEat: [string, string];
  image: string;
  environmentImage: string;
  isFoundersPick?: boolean;
  pouchPrice: number;
  boxPrice: number;
  pouchesPerBox: number;
  weightGrams: number;
  theme: {
    bg: string;
    deep: string;
    tint: string;
    cardGradient: string;
    glow: string;
    ink: string;
    overlayBg: string;
  };
  nutrition: {
    pillars: string[];
    per100g: { label: string; value: string }[];
    ingredients: string;
    allergens: string;
    shelfLife: string;
  };
}

export const FREE_SHIPPING_THRESHOLD = 499;

export const PRODUCTS: ProductSku[] = [
  {
    id: "cream-onion",
    slug: "cream-and-onion",
    index: "01",
    line: "Jowar Puffs",
    name: "Cream & Onion",
    occasion: "EVENING CHAI",
    tagline: "A creamy, savoury chai-time crunch.",
    waysToEat: [
      "Pair with a hot cup of masala chai.",
      "Scatter over a bowl of fresh chaat.",
    ],
    image: "/images/products/cream-onion.jpg",
    environmentImage: "/images/editorial/env-chai.jpg",
    isFoundersPick: true,
    pouchPrice: 49,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#82D943",
      deep: "#4BA31B",
      tint: "#DCF7C8",
      cardGradient: "radial-gradient(circle at 50% 38%, #D7FBB4 0%, #8CE04E 62%, #52AD1C 100%)",
      glow: "rgba(130, 217, 67, 0.42)",
      ink: "#1E1210",
      overlayBg: "rgba(130, 217, 67, 0.80)",
    },
    nutrition: {
      pillars: ["Dietary Fiber", "Calcium", "Protein", "Heart Healthy"],
      per100g: [
        { label: "Energy", value: "412 kcal" },
        { label: "Protein", value: "9.4 g" },
        { label: "Dietary Fiber", value: "6.8 g" },
        { label: "Total Fat", value: "10.2 g" },
      ],
      ingredients:
        "Whole Jowar Flour, Rice Grits, Edible Vegetable Oil (Sprayed for Seasoning), Real Onion Powder, Milk Solids, Parsley & Garden Herbs, Rock Salt.",
      allergens: "Contains Milk Solids. Manufactured in a facility that handles grains and dairy.",
      shelfLife: "6 months from date of packaging. Store in a cool, dry place.",
    },
  },
  {
    id: "tomato-oregano",
    slug: "tomato-and-oregano",
    index: "02",
    line: "Jowar Puffs",
    name: "Tomato & Oregano",
    occasion: "MOVIE NIGHT",
    tagline: "Sun-ripened tang with crisp garden herbs.",
    waysToEat: [
      "Pour straight into a movie-night party bowl.",
      "Crush lightly over warm tomato soup.",
    ],
    image: "/images/products/tomato-oregano.jpg",
    environmentImage: "/images/editorial/env-movie.jpg",
    pouchPrice: 49,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#D91E2A",
      deep: "#960E18",
      tint: "#FFD6D8",
      cardGradient: "radial-gradient(circle at 50% 38%, #FF9696 0%, #E02B37 62%, #9B0D16 100%)",
      glow: "rgba(217, 30, 42, 0.38)",
      ink: "#FFF6EE",
      overlayBg: "rgba(217, 30, 42, 0.80)",
    },
    nutrition: {
      pillars: ["Dietary Fiber", "Calcium", "Protein", "Heart Healthy"],
      per100g: [
        { label: "Energy", value: "408 kcal" },
        { label: "Protein", value: "9.2 g" },
        { label: "Dietary Fiber", value: "7.1 g" },
        { label: "Total Fat", value: "9.8 g" },
      ],
      ingredients:
        "Whole Jowar Flour, Rice Grits, Edible Vegetable Oil (Sprayed for Seasoning), Dehydrated Tomato Powder, Oregano, Mixed Spices & Condiments, Rock Salt.",
      allergens: "No major allergens declared. Processed in a facility handling dairy seasonings.",
      shelfLife: "6 months from date of packaging. Store in a cool, dry place.",
    },
  },
  {
    id: "cheese-herbs",
    slug: "cheese-and-herbs",
    index: "03",
    line: "Jowar Puffs",
    name: "Cheese & Herbs",
    occasion: "DESK-DRAWER BREAK",
    tagline: "Golden cheddar warmth with light roasted crunch.",
    waysToEat: [
      "Keep a pouch handy for 4 PM desk cravings.",
      "Pack into kids' school tiffins for clean crunch.",
    ],
    image: "/images/products/cheese-herbs.jpg",
    environmentImage: "/images/editorial/env-desk.jpg",
    pouchPrice: 49,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#FF7A21",
      deep: "#C94F08",
      tint: "#FFE1C9",
      cardGradient: "radial-gradient(circle at 50% 38%, #FFE599 0%, #FF9436 62%, #C84D09 100%)",
      glow: "rgba(255, 138, 43, 0.42)",
      ink: "#1E1210",
      overlayBg: "rgba(255, 122, 33, 0.80)",
    },
    nutrition: {
      pillars: ["Dietary Fiber", "Calcium", "Protein", "Heart Healthy"],
      per100g: [
        { label: "Energy", value: "418 kcal" },
        { label: "Protein", value: "10.1 g" },
        { label: "Dietary Fiber", value: "6.5 g" },
        { label: "Total Fat", value: "10.9 g" },
      ],
      ingredients:
        "Whole Jowar Flour, Rice Grits, Edible Vegetable Oil (Sprayed for Seasoning), Real Cheese Powder, Mixed Garden Herbs, Rock Salt.",
      allergens: "Contains Milk / Dairy.",
      shelfLife: "6 months from date of packaging. Store in a cool, dry place.",
    },
  },
  {
    id: "chocolate-strawberry",
    slug: "chocolate-and-strawberry",
    index: "04",
    line: "Oats Puffs",
    name: "Chocolate & Strawberry",
    occasion: "SWEET CRAVING",
    tagline: "Heart-shaped roasted oats with cocoa & berry notes.",
    waysToEat: [
      "Reach for a sweet, light crunch after lunch or dinner.",
      "Top over chilled milk or a bowl of fresh yogurt.",
    ],
    image: "/images/products/chocolate-strawberry.jpg",
    environmentImage: "/images/editorial/env-sweet.jpg",
    pouchPrice: 59,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#7E2257",
      deep: "#4A0F32",
      tint: "#F4D6E6",
      cardGradient: "radial-gradient(circle at 50% 38%, #D96AA7 0%, #8A2660 62%, #4A0D31 100%)",
      glow: "rgba(126, 34, 87, 0.42)",
      ink: "#FFF6EE",
      overlayBg: "rgba(126, 34, 87, 0.82)",
    },
    nutrition: {
      pillars: ["Whole Oats", "Heart-Shaped Puffs", "Roasted Crunch", "100% Vegetarian"],
      per100g: [
        { label: "Energy", value: "424 kcal" },
        { label: "Protein", value: "8.8 g" },
        { label: "Dietary Fiber", value: "7.4 g" },
        { label: "Total Fat", value: "9.5 g" },
      ],
      ingredients:
        "Whole Oats Flour, Rice Grits, Cocoa Solids, Natural Strawberry Flavouring, Cane Sugar, Edible Vegetable Oil (Sprayed).",
      allergens: "Contains Oats. Processed in a facility that also handles dairy.",
      shelfLife: "6 months from date of packaging. Store in a cool, dry place.",
    },
  },
];

export const FIXED_COMBO = {
  id: "fixed-combo-pack",
  slug: "combo-pack",
  name: "The Complete 4-Flavour Tasting Box",
  tagline: "All four launch flavours packed as whole single-flavour pouches—zero guesswork.",
  price: 199,
  compareAt: 220,
  image: "/images/products/cream-onion.jpg",
};

export const SUBSCRIPTION_PLANS = [
  {
    id: "starter-sub",
    name: "Starter",
    boxes: 3,
    monthlyPrice: 329,
    regularPrice: 387,
    savings: "15% OFF",
    delivery: "Free delivery above ₹499",
    highlight: false,
    accent: "#FFF6EE",
    perks: ["3 whole single-flavour boxes", "Swap flavours before dispatch", "Pause or cancel anytime"],
  },
  {
    id: "regular-sub",
    name: "Regular Pantry",
    boxes: 5,
    monthlyPrice: 549,
    regularPrice: 645,
    savings: "15% OFF · MOST POPULAR",
    delivery: "Free Pan-India Delivery",
    highlight: true,
    accent: "#82D943",
    perks: ["5 whole single-flavour boxes", "Priority fresh-batch dispatch", "Free delivery every month", "Pause, skip or cancel anytime"],
  },
  {
    id: "stockup-sub",
    name: "Family Stock-Up",
    boxes: 8,
    monthlyPrice: 825,
    regularPrice: 1032,
    savings: "20% OFF",
    delivery: "Free Pan-India Delivery",
    highlight: false,
    accent: "#FFE8D6",
    perks: ["8 whole single-flavour boxes", "Best per-pack value", "Priority fresh-batch dispatch", "Pause or cancel anytime"],
  },
];

export const CRAFT_STEPS = [
  {
    num: "01",
    title: "Air-roasted crunch, never deep-fried.",
    desc: "Whole Indian jowar and rolled oats are tumbled in our small-batch Delhi hot-air roasters until light, airy, and crisp—zero palm oil, zero greasy aftertaste.",
    tag: "Hot-Air Roasting",
    accent: "#82D943",
    image: "/images/editorial/craft-roast.jpg",
  },
  {
    num: "02",
    title: "Real herbs & spices, tumbled warm.",
    desc: "While puffs are still warm from the roaster, we coat them in garden herbs, sun-ripened tomato, cheddar spices, or real cocoa & strawberry to lock in flavour.",
    tag: "Warm Seasoning",
    accent: "#FFD2AF",
    image: "/images/editorial/founders-kitchen.jpg",
  },
  {
    num: "03",
    title: "Nitrogen-flushed to lock the snap.",
    desc: "Every pouch is sealed in high-barrier packaging right inside our FSSAI-certified Delhi kitchen so the very last puff crunches just as loud as the first.",
    tag: "Freshness Seal",
    accent: "#DCF7C8",
    image: "/images/editorial/people-sharing.jpg",
  },
  {
    num: "04",
    title: "Packed fresh, dispatched daily.",
    desc: "Whether it is a tasting pouch, a Mix & Match bundle, or a recurring subscription, whole single-flavour boxes leave Delhi fresh every day across India.",
    tag: "Daily Dispatch",
    accent: "#FFE1C9",
    image: "/images/editorial/wholesale-cafe.jpg",
  },
];

export const FOUNDER_REASONS = [
  {
    num: "01",
    title: "Inspired by Opa",
    copy: "Named after a grandfather figure in Germany who taught us that everyday food should nourish quality of life.",
  },
  {
    num: "02",
    title: "Crafted in India",
    copy: "Rooted in Indian farms—turning humble whole jowar and oats into snacks every generation reaches for.",
  },
  {
    num: "03",
    title: "Plain-English Labels",
    copy: "Zero palm-oil tricks, zero synthetic avatars. Real founders, real FSSAI compliance, honest nutrition.",
  },
];

export const ALSO_AVAILABLE_ON = [
  { name: "Amazon India", status: "Launching Soon" },
  { name: "Blinkit", status: "Coming Soon" },
  { name: "Zepto", status: "Coming Soon" },
  { name: "Swiggy Instamart", status: "Coming Soon" },
  { name: "Select Delhi NCR Stores", status: "Active" },
];

export const SAMPLE_REVIEWS = [
  {
    tag: "CHAI TIME",
    quote: "“The Cream & Onion pouch belongs next to my evening chai.”",
    accent: "#82D943",
    row: 1,
  },
  {
    tag: "SAVOURY PICK",
    quote: "“Tomato & Oregano has just the tang I want in a desk snack.”",
    accent: "#FFD2AF",
    row: 1,
  },
  {
    tag: "SHARING",
    quote: "“Cheese & Herbs was the first pouch to go when we opened the box.”",
    accent: "#82D943",
    row: 1,
  },
  {
    tag: "SWEET BREAK",
    quote: "“Chocolate & Strawberry is the one I reach for after lunch.”",
    accent: "#FFD2AF",
    row: 2,
  },
  {
    tag: "PANTRY STOCK-UP",
    quote: "“Mixing whole boxes means everyone at home gets a favourite.”",
    accent: "#82D943",
    row: 2,
  },
  {
    tag: "CRUNCH FACTOR",
    quote: "“The crunch is what makes me keep reaching into the pouch.”",
    accent: "#FFD2AF",
    row: 2,
  },
];

export const HOME_FAQS = [
  {
    q: "Are Snaxwonders puffs roasted or fried?",
    a: "They’re roasted for a light, crunchy bite—never deep-fried. The launch range includes three savoury jowar puff flavours and one sweet oats puff flavour.",
  },
  {
    q: "Do you offer free shipping or COD?",
    a: "Yes. Delivery is free on orders above ₹499, and Cash on Delivery (COD) is available alongside Razorpay/Cashfree UPI and cards.",
  },
  {
    q: "How do Mix & Match boxes work?",
    a: "Every individual box is packed with a single flavour to keep factory sealing airtight. In Mix & Match, you choose whole single-flavour boxes together and unlock combo savings.",
  },
  {
    q: "Can I pause or cancel a monthly subscription?",
    a: "Yes. You can pause, skip a month, swap flavours, or cancel your monthly snack box anytime with zero lock-in.",
  },
  {
    q: "Where can I find ingredient and FSSAI details?",
    a: "Click the Nutrition & FSSAI link on any flavour in the showcase, or view the full nutrition table, allergens, shelf life, and Legal Metrology details on every product page and pack.",
  },
  {
    q: "Do you supply cafes, hotels, offices, or events?",
    a: "Yes—we supply wholesale and corporate orders across Delhi/NCR and pan-India. Visit our Wholesale page or message us on WhatsApp for MOQs and sample boxes.",
  },
];
