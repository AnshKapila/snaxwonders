export interface ProductSku {
  id: string;
  slug: string;
  index: string;
  line: "Jowar Puffs";
  name: string;
  subtitle: string;
  heroHeading: string;
  heroDescription: string;
  occasion: string;
  moodLine: string;
  moodTags: string[];
  tagline: string;
  sensory: {
    profile: string;
    finish: string;
    texture: string;
  };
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
    packNote: string;
    ingredientsNote: string;
    allergensNote: string;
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
    subtitle: "The Creamy Classic",
    heroHeading: "Creamy notes. Savoury onion. Airy crunch.",
    heroDescription:
      "A mellow cream-style seasoning meets a rounded onion finish on airy jowar puffs. Familiar, savoury and crisp, it’s an inviting companion to your afternoon snack break or an everyday desk break.",
    occasion: "THE CREAMY CLASSIC",
    moodLine: "A smooth-tasting, savoury option when you want a familiar flavour with a fresh crunch.",
    moodTags: ["Afternoon breaks", "Desk breaks", "Everyday cravings"],
    tagline: "Smooth, savoury and wonderfully crisp.",
    sensory: {
      profile: "Mellow & creamy-style",
      finish: "Rounded onion notes",
      texture: "Airy, crisp jowar puff",
    },
    waysToEat: [
      "Open a 20 g pack for a clean afternoon or desk snack break.",
      "Share a bowl when you want a smooth, savoury everyday crunch.",
    ],
    image: "/images/products/cream-onion.jpg",
    environmentImage: "/images/editorial/env-everyday.jpg",
    isFoundersPick: true,
    pouchPrice: 15,
    boxPrice: 150,
    pouchesPerBox: 10,
    weightGrams: 20,
    theme: {
      bg: "#82D943",
      deep: "#4BA31B",
      tint: "#DCEBD9",
      cardGradient: "radial-gradient(circle at 50% 38%, #D7FBB4 0%, #8CE04E 62%, #52AD1C 100%)",
      glow: "rgba(130, 217, 67, 0.42)",
      ink: "#1E1210",
      overlayBg: "rgba(130, 217, 67, 0.78)",
    },
    nutrition: {
      pillars: ["Made with Jowar", "Oven-Baked", "Airy & Crispy", "20 g · ₹15 MRP"],
      packNote:
        "For verified ingredients, allergen information, nutrition values, storage instructions and best-before details, please refer to the approved label on your chosen pack.",
      ingredientsNote:
        "Exact SKU-specific ingredient declaration is printed on the back of every Cream & Onion pack. Contact our team before purchasing if you need pre-purchase label details.",
      allergensNote:
        "Please refer to the allergen declaration and storage instructions printed on your pack. Store in a cool, dry place away from direct sunlight.",
    },
  },
  {
    id: "cheese-herbs",
    slug: "cheese-and-herbs",
    index: "02",
    line: "Jowar Puffs",
    name: "Cheese & Herbs",
    subtitle: "The Herby Wonder",
    heroHeading: "Cheesy flavour. Fragrant twist. Crisp bite.",
    heroDescription:
      "A rounded cheesy taste meets aromatic herb notes in a light, airy jowar puff. Choose it for a savoury coffee break, movie time or a moment when you want something with a herby finish.",
    occasion: "THE HERBY WONDER",
    moodLine: "A savoury option for fans of cheesy flavour with an aromatic finish.",
    moodTags: ["Coffee breaks", "Movie time", "Savoury cravings"],
    tagline: "A cheesy flavour with a fragrant twist.",
    sensory: {
      profile: "Rounded cheesy flavour",
      finish: "Fragrant herb notes",
      texture: "Airy, crisp jowar puff",
    },
    waysToEat: [
      "Pair with a coffee break or movie time for a savoury, herby crunch.",
      "Keep a compact 20 g pack at your desk for quick cravings.",
    ],
    image: "/images/products/cheese-herbs.jpg",
    environmentImage: "/images/editorial/env-desk.jpg",
    pouchPrice: 15,
    boxPrice: 150,
    pouchesPerBox: 10,
    weightGrams: 20,
    theme: {
      bg: "#FF7A21",
      deep: "#C94F08",
      tint: "#F7E2AD",
      cardGradient: "radial-gradient(circle at 50% 38%, #FFE599 0%, #FF9436 62%, #C84D09 100%)",
      glow: "rgba(255, 138, 43, 0.42)",
      ink: "#1E1210",
      overlayBg: "rgba(255, 122, 33, 0.78)",
    },
    nutrition: {
      pillars: ["Made with Jowar", "Oven-Baked", "Airy & Crispy", "20 g · ₹15 MRP"],
      packNote:
        "For verified ingredients, allergen information, nutrition values, storage instructions and best-before details, please refer to the approved label on your chosen pack.",
      ingredientsNote:
        "Exact SKU-specific ingredient declaration is printed on the back of every Cheese & Herbs pack. Contact our team before purchasing if you need pre-purchase label details.",
      allergensNote:
        "Please refer to the allergen declaration and storage instructions printed on your pack. Store in a cool, dry place away from direct sunlight.",
    },
  },
  {
    id: "tomato-oregano",
    slug: "tomato-and-oregano",
    index: "03",
    line: "Jowar Puffs",
    name: "Tomato & Oregano",
    subtitle: "The Tangy Twist",
    heroHeading: "Tomato tang. Oregano aroma. Pizza-inspired crunch.",
    heroDescription:
      "Bright tomato seasoning meets fragrant oregano in a pizza-inspired flavour pairing. The airy jowar puff brings a crisp bite to a tangy snack moment, wherever your day takes you.",
    occasion: "THE TANGY TWIST",
    moodLine: "A tangier option for anyone who enjoys pizza-inspired seasoning.",
    moodTags: ["Travel breaks", "Afternoon breaks", "Tangy cravings"],
    tagline: "Tangy, pizza-inspired and full of crunch.",
    sensory: {
      profile: "Bright tomato tang",
      finish: "Fragrant oregano finish",
      texture: "Airy, crisp jowar puff",
    },
    waysToEat: [
      "Toss a 20 g pack into your bag for travel breaks and afternoon cravings.",
      "Pour into a sharing bowl for bright, tangy, pizza-inspired crunch.",
    ],
    image: "/images/products/tomato-oregano.jpg",
    environmentImage: "/images/editorial/env-movie.jpg",
    pouchPrice: 15,
    boxPrice: 150,
    pouchesPerBox: 10,
    weightGrams: 20,
    theme: {
      bg: "#D91E2A",
      deep: "#960E18",
      tint: "#F2D4CB",
      cardGradient: "radial-gradient(circle at 50% 38%, #FF9696 0%, #E02B37 62%, #9B0D16 100%)",
      glow: "rgba(217, 30, 42, 0.38)",
      ink: "#FFF6EE",
      overlayBg: "rgba(217, 30, 42, 0.78)",
    },
    nutrition: {
      pillars: ["Made with Jowar", "Oven-Baked", "Airy & Crispy", "20 g · ₹15 MRP"],
      packNote:
        "For verified ingredients, allergen information, nutrition values, storage instructions and best-before details, please refer to the approved label on your chosen pack.",
      ingredientsNote:
        "Exact SKU-specific ingredient declaration is printed on the back of every Tomato & Oregano pack. Contact our team before purchasing if you need pre-purchase label details.",
      allergensNote:
        "Please refer to the allergen declaration and storage instructions printed on your pack. Store in a cool, dry place away from direct sunlight.",
    },
  },
];

export const FIXED_COMBO = {
  id: "fixed-combo-pack",
  slug: "combo-pack",
  name: "The Complete 3-Flavour Tasting Pack",
  tagline: "All three launch Jowar Puff flavours (3 × 20 g packs)—Cream & Onion, Cheese & Herbs, and Tomato & Oregano.",
  price: 45,
  compareAt: 45,
  image: "/images/products/cream-onion.jpg",
};

export const WHY_JOWAR_BENEFITS = [
  {
    title: "Made with Jowar",
    desc: "A familiar Indian grain reimagined in a fresh, modern snack format.",
  },
  {
    title: "Airy & Crispy",
    desc: "A light-textured oven-baked puff with a satisfying big crunch.",
  },
  {
    title: "Three Distinct Flavours",
    desc: "Creamy, cheesy or tangy: pick the seasoning that fits your mood.",
  },
  {
    title: "Ready to Enjoy",
    desc: "Open a pack for an afternoon break, desk break or travel snack.",
  },
  {
    title: "20 g Launch Pack",
    desc: "Compact, fresh-sealed and convenient to carry anywhere.",
  },
  {
    title: "₹15 Launch MRP",
    desc: "An accessible entry price for discovering your favourite flavour.",
  },
];

export const FORMAT_COMPARISON = [
  {
    ifYouEnjoy: "Potato chips",
    discover: "A jowar-based puff and an airy texture rather than a sliced-chip bite.",
  },
  {
    ifYouEnjoy: "Corn puffs",
    discover: "A familiar puff format made with a different grain: jowar.",
  },
  {
    ifYouEnjoy: "Namkeen mixes",
    discover: "A uniform puff format with a distinct seasoning throughout the pack.",
  },
];

export const COMPANY_DETAILS = [
  { field: "Company", value: "Opa A.H. Food & Beverage Pvt. Ltd." },
  { field: "Consumer brand", value: "Snaxwonders" },
  { field: "Founders and directors", value: "Shiva Pawar and Shama Pawar" },
  { field: "Initial market", value: "East Delhi, India" },
  { field: "Website", value: "snaxwonders.com" },
];

export const SUBSCRIPTION_PLANS = [
  {
    id: "starter-sub",
    name: "Starter",
    boxes: 3,
    monthlyPrice: 382,
    regularPrice: 450,
    savings: "15% OFF",
    delivery: "30 packs (3 × 10-pack boxes)",
    highlight: false,
    accent: "#FFF6EE",
    perks: ["3 whole single-flavour boxes (30 × 20 g)", "Swap flavours before dispatch", "Pause or cancel anytime"],
  },
  {
    id: "regular-sub",
    name: "Regular Pantry",
    boxes: 5,
    monthlyPrice: 635,
    regularPrice: 750,
    savings: "15% OFF · MOST POPULAR",
    delivery: "50 packs (5 × 10-pack boxes)",
    highlight: true,
    accent: "#FFB86C",
    perks: ["5 whole single-flavour boxes (50 × 20 g)", "Priority fresh-baked batch dispatch", "Free delivery every month", "Pause, skip or cancel anytime"],
  },
  {
    id: "stockup-sub",
    name: "Family Stock-Up",
    boxes: 8,
    monthlyPrice: 960,
    regularPrice: 1200,
    savings: "20% OFF",
    delivery: "80 packs (8 × 10-pack boxes)",
    highlight: false,
    accent: "#FFE8D6",
    perks: ["8 whole single-flavour boxes (80 × 20 g)", "Best per-pack value", "Priority fresh-baked batch dispatch", "Pause or cancel anytime"],
  },
];

export const CRAFT_STEPS = [
  {
    num: "01",
    title: "A familiar grain, a fresh snack moment.",
    desc: "Jowar (sorghum) has long been part of everyday kitchens. Inspired by international farm standards, we start with clean whole grain for natural crunch.",
    tag: "Whole Jowar",
    accent: "#DCEBD9",
    image: "/images/editorial/founders-kitchen.jpg",
  },
  {
    num: "02",
    title: "Gently baked for a light puff & big crunch.",
    desc: "Every batch is oven-baked until airy, crisp and light—delivering a satisfying snack break without feeling heavy.",
    tag: "Oven-Baked",
    accent: "#F7E2AD",
    image: "/images/editorial/craft-roast.jpg",
  },
  {
    num: "03",
    title: "Tumbled with three bold flavours.",
    desc: "Cream & Onion, Cheese & Herbs, and Tomato & Oregano seasonings coat every airy jowar puff evenly for wonder in every crunch.",
    tag: "Bold Flavour",
    accent: "#F2D4CB",
    image: "/images/editorial/craft-season.jpg",
  },
  {
    num: "04",
    title: "Sealed in 20 g launch packs for ₹15 MRP.",
    desc: "Compact, accessible 20 g packs sealed fresh and rolling out across East Delhi shelves and partner outlets.",
    tag: "East Delhi Launch",
    accent: "#FFE8D6",
    image: "/images/editorial/wholesale-cafe.jpg",
  },
];

export const FOUNDER_REASONS = [
  {
    num: "01",
    title: "Honouring Opa Axel",
    copy: "The initials A.H. in Opa A.H. Food & Beverage Pvt. Ltd. honour Axel Haensel, remembered by the family as Opa Axel.",
  },
  {
    num: "02",
    title: "Taste-First Jowar",
    copy: "Shiva Pawar and Shama Pawar began with one simple question: what would make someone reach for jowar when they crave a crunchy snack?",
  },
  {
    num: "03",
    title: "Taste. Roots. Accessibility.",
    copy: "Start with taste, respect the grain that inspires us, and make the snack easy to discover at a ₹15 launch pack.",
  },
];

export const HOME_FAQS = [
  {
    q: "What are Snaxwonders Jowar Puffs?",
    a: "Airy, crispy oven-baked savoury puffs made with jowar, available in three distinctive flavour combinations.",
  },
  {
    q: "What is jowar?",
    a: "Jowar, also known as sorghum, is a grain familiar in Indian cooking. Our first range brings it into a light, crispy puff format.",
  },
  {
    q: "Which flavours are available in the launch range?",
    a: "Cream & Onion, Cheese & Herbs, and Tomato & Oregano.",
  },
  {
    q: "What is the pack size and price?",
    a: "Our launch pack is 20 g, with an MRP of ₹15. Please check the pack for the applicable MRP.",
  },
  {
    q: "Are they ready to eat?",
    a: "Yes. Open your pack and enjoy the puffs straight from it.",
  },
  {
    q: "Where can I find the ingredients, allergens and nutrition facts?",
    a: "Refer to the label on your selected flavour. If you need more information, contact our team before purchasing or consuming.",
  },
  {
    q: "Are they gluten-free, high in protein or fibre?",
    a: "Please refer to the product label for declared information. We do not make additional nutrition or allergen claims on this website without verified product information.",
  },
  {
    q: "Where can I buy Snaxwonders?",
    a: "Our launch market is East Delhi. Use the availability enquiry form on our Find Us page to ask about your area and preferred flavour.",
  },
  {
    q: "How can I become a retailer or distributor?",
    a: "Visit Partner With Us (Wholesale) and submit a business enquiry with your location, business type and details.",
  },
  {
    q: "Who is behind Snaxwonders?",
    a: "Snaxwonders is the consumer brand of Opa A.H. Food & Beverage Pvt. Ltd., founded by Shiva Pawar and Shama Pawar.",
  },
];
