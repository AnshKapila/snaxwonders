export interface ProductSku {
  id: string;
  slug: string;
  index: string;
  line: "Jowar Puffs";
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
    occasion: "EVERYDAY CRUNCH",
    tagline: "Light puff, big crunch, with creamy garden-herb & onion bold flavour.",
    waysToEat: [
      "Enjoy straight from the pouch as a clean afternoon healthy snack.",
      "Scatter over a crisp bowl of salad or warm soup for extra crunch.",
    ],
    image: "/images/products/cream-onion.jpg",
    environmentImage: "/images/editorial/env-everyday.jpg",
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
      overlayBg: "rgba(130, 217, 67, 0.78)",
    },
    nutrition: {
      pillars: ["Baked Not Fried", "Dietary Fiber", "Calcium", "Heart Healthy"],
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
    tagline: "Sun-ripened tomato tang meets crisp oregano in a baked bold flavour.",
    waysToEat: [
      "Pour straight into a movie-night sharing bowl for guilt-free crunch.",
      "Pair with a fresh dip or crumble over warm tomato basil soup.",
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
      overlayBg: "rgba(217, 30, 42, 0.78)",
    },
    nutrition: {
      pillars: ["Baked Not Fried", "Dietary Fiber", "Calcium", "Heart Healthy"],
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
    tagline: "Rich golden cheddar and herbs on an airy, baked big-crunch puff.",
    waysToEat: [
      "Keep a pouch at your desk for clean 4 PM healthy snack cravings.",
      "Pack into travel bags or school tiffins for a mess-free crunch.",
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
      overlayBg: "rgba(255, 122, 33, 0.78)",
    },
    nutrition: {
      pillars: ["Baked Not Fried", "Dietary Fiber", "Calcium", "Heart Healthy"],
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
];

export const FIXED_COMBO = {
  id: "fixed-combo-pack",
  slug: "combo-pack",
  name: "The Complete 3-Flavour Tasting Pack",
  tagline: "All three baked Jowar Puff flavours packed as whole single-flavour pouches—zero guesswork.",
  price: 139,
  compareAt: 147,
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
    perks: ["5 whole single-flavour boxes", "Priority fresh-baked batch dispatch", "Free delivery every month", "Pause, skip or cancel anytime"],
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
    perks: ["8 whole single-flavour boxes", "Best per-pack value", "Priority fresh-baked batch dispatch", "Pause or cancel anytime"],
  },
];

export const CRAFT_STEPS = [
  {
    num: "01",
    title: "Wholesome whole grain, farm-first standards.",
    desc: "Inspired by international countryside farming traditions, we start with clean, high-grade whole jowar harvested for purity and natural crunch.",
    tag: "Farm-First Grain",
    accent: "#82D943",
    image: "/images/editorial/founders-kitchen.jpg",
  },
  {
    num: "02",
    title: "Gently baked for a light puff & big crunch.",
    desc: "Every batch is carefully oven-baked in warm convection ovens until airy and golden—never deep-fried in heavy oil, never greasy.",
    tag: "Oven-Baked",
    accent: "#FFD2AF",
    image: "/images/editorial/craft-roast.jpg",
  },
  {
    num: "03",
    title: "Tumbled warm with bold flavour.",
    desc: "While our baked puffs are still warm from the oven, real herbs, garden onion, sun-ripened tomato, and cheddar seasonings coat every ridge evenly.",
    tag: "Bold Flavour",
    accent: "#DCF7C8",
    image: "/images/editorial/craft-season.jpg",
  },
  {
    num: "04",
    title: "Freshness sealed, dispatched daily.",
    desc: "Airtight single-flavour pouches lock in the crisp snap from our facility straight to your doorstep, cafe counter, or office pantry.",
    tag: "Crunch Sealed",
    accent: "#FFE1C9",
    image: "/images/editorial/wholesale-cafe.jpg",
  },
];

export const FOUNDER_REASONS = [
  {
    num: "01",
    title: "Inspired by Opa",
    copy: "Founded by Shiva Pawar & Shama Pawar—inspired by Opa's European countryside farm ethos that everyday food should be honest, wholesome, and delicious.",
  },
  {
    num: "02",
    title: "Baked, Never Fried",
    copy: "We set out to build a modern healthy snack category that never compromises on taste—light puff, big crunch, and bold flavour in every bite.",
  },
  {
    num: "03",
    title: "Plain-English Labels",
    copy: "No palm-oil shortcuts, no hidden fillers. Owned and operated by real founders with full FSSAI compliance and transparent nutrition.",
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
    tag: "HEALTHY CRUNCH",
    quote: "“Cream & Onion gives me that big crunch without feeling heavy or oily afterwards.”",
    accent: "#82D943",
    row: 1,
  },
  {
    tag: "BOLD FLAVOUR",
    quote: "“Tomato & Oregano has the exact tangy herb punch I want in a baked snack.”",
    accent: "#FFD2AF",
    row: 1,
  },
  {
    tag: "SHARING BOWL",
    quote: "“Cheese & Herbs was the very first pouch to empty when we opened our tasting box.”",
    accent: "#82D943",
    row: 1,
  },
  {
    tag: "LIGHT PUFF",
    quote: "“Finally a baked jowar snack that actually tastes bold instead of bland diet food.”",
    accent: "#FFD2AF",
    row: 2,
  },
  {
    tag: "PANTRY STOCK-UP",
    quote: "“Mixing whole boxes means everyone at home gets their favourite baked flavour.”",
    accent: "#82D943",
    row: 2,
  },
  {
    tag: "OFFICE BREAK",
    quote: "“Light puff, zero grease on your fingers, and seriously addictive crunch.”",
    accent: "#FFD2AF",
    row: 2,
  },
];

export const HOME_FAQS = [
  {
    q: "Are Snaxwonders Jowar Puffs baked or fried?",
    a: "Every pouch is oven-baked for a light puff and big crunch—never deep-fried. Our launch collection features three bold baked jowar puff flavours: Cream & Onion, Tomato & Oregano, and Cheese & Herbs.",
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
