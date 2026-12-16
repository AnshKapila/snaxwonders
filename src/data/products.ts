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
  isFoundersPick?: boolean;
  pouchPrice: number;
  boxPrice: number;
  pouchesPerBox: number;
  weightGrams: number;
  theme: {
    bg: string;
    deep: string;
    tint: string;
    ink: string;
    spotlight: string;
  };
  nutrition: {
    pillars: string[];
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
    isFoundersPick: true,
    pouchPrice: 49,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#82D943",
      deep: "#4BA31B",
      tint: "#DCF7C8",
      ink: "#1E1210",
      spotlight: "radial-gradient(circle at 50% 48%, #9CE863 0%, #82D943 58%, #68BF2B 100%)",
    },
    nutrition: {
      pillars: ["Dietary Fiber", "Calcium", "Protein", "Heart Healthy"],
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
    pouchPrice: 49,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#D91E2A",
      deep: "#960E18",
      tint: "#FFD6D8",
      ink: "#FFF6EE",
      spotlight: "radial-gradient(circle at 50% 48%, #EB3844 0%, #D91E2A 58%, #B0121C 100%)",
    },
    nutrition: {
      pillars: ["Dietary Fiber", "Calcium", "Protein", "Heart Healthy"],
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
    pouchPrice: 49,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#FF7A21",
      deep: "#C94F08",
      tint: "#FFE1C9",
      ink: "#1E1210",
      spotlight: "radial-gradient(circle at 50% 48%, #FF964D 0%, #FF7A21 58%, #DE610E 100%)",
    },
    nutrition: {
      pillars: ["Dietary Fiber", "Calcium", "Protein", "Heart Healthy"],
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
    pouchPrice: 59,
    boxPrice: 129,
    pouchesPerBox: 3,
    weightGrams: 60,
    theme: {
      bg: "#7E2257",
      deep: "#4A0F32",
      tint: "#F4D6E6",
      ink: "#FFF6EE",
      spotlight: "radial-gradient(circle at 50% 48%, #99346E 0%, #7E2257 58%, #5E143E 100%)",
    },
    nutrition: {
      pillars: ["Whole Oats", "Heart-Shaped Puffs", "Roasted Crunch", "100% Vegetarian"],
      ingredients:
        "Whole Oats Flour, Rice Grits, Cocoa Solids, Natural Strawberry Flavouring, Cane Sugar, Edible Vegetable Oil (Sprayed).",
      allergens: "Contains Oats. Processed in a facility that also handles dairy.",
      shelfLife: "6 months from date of packaging. Store in a cool, dry place.",
    },
  },
];

export const CRAFT_STEPS = [
  {
    num: "01",
    title: "Roast",
    desc: "The grains crisp up.",
    detail: "Whole jowar and oats are hot-air roasted in small batches—never deep-fried in palm oil.",
    accent: "#82D943",
  },
  {
    num: "02",
    title: "Season",
    desc: "Flavour goes on.",
    detail: "Real herbs, sun-ripened tomato, cheese, and cocoa-berry seasonings tumble evenly over warm puffs.",
    accent: "#FFE8D6",
  },
  {
    num: "03",
    title: "Pack",
    desc: "The crunch is sealed in.",
    detail: "Nitrogen-flushed single-flavour pouches and boxes lock in crispness from Delhi to your doorstep.",
    accent: "#FFE8D6",
  },
  {
    num: "04",
    title: "Dispatch",
    desc: "Off to your door.",
    detail: "Fast Shiprocket dispatch with live order tracking, UPI/cards, and Cash on Delivery across India.",
    accent: "#FFE8D6",
  },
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
    a: "Every individual box is packed with a single flavour to keep factory sealing airtight. In Mix & Match, you choose any 4 whole single-flavour boxes together and unlock combo savings—or switch on Monthly Subscription for 15% off.",
  },
  {
    q: "Can I pause or cancel a monthly subscription?",
    a: "Yes. You can pause, skip a month, swap flavours, or cancel your monthly snack box anytime with zero lock-in.",
  },
  {
    q: "Where can I find ingredient and FSSAI details?",
    a: "Click the ⓘ Nutrition & FSSAI button on any flavour in the showcase above, or view the full nutrition table, allergens, shelf life, and Legal Metrology details on every product page and pack.",
  },
  {
    q: "Do you supply cafes, hotels, offices, or events?",
    a: "Yes—we supply wholesale and corporate orders across Delhi/NCR and pan-India. Use our Wholesale Enquiries link or message us on WhatsApp for MOQs and sample boxes.",
  },
];
