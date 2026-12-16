# Snaxwonders: Website Sitemap and Page Blueprint (Locked Working Draft)

- **Brand:** Snaxwonders ("Eat Healthy & Stay Healthy") — Opa A.H Food & Beverage Pvt. Ltd.
- **Launch SKUs (4 → scales to 15):**
  - Jowar Puffs: Cream & Onion (`#2E7D32`), Tomato & Oregano (`#C8281E`), Cheese & Herbs (`#C4831A`)
  - Oats Puffs: Chocolate & Strawberry (`#7A2838`)
- **Brand Green (distinct from Cream & Onion):** Deep Heritage Forest `#0E4D26`
- **Pinned Scroll Budget on Home (Max 2):**
  1. Section 3 — Flavour Showcase (4 frames, full-bleed colour wipe, CSS 3D rotating pouch, `"i"` modal, ways to eat it, Add)
  2. Section 5 — Behind the Scenes & Founders (vertical-to-horizontal scroll: Roast, Season, Pack, Dispatch, Certifications proof, Founders' note + Opa teaser)
  - *Hero is NOT pinned* (layered 3.5D stage with cursor parallax on desktop, idle float on mobile).
  - *How It's Made pinned switcher* lives on `/our-story/`.
- **Primary Floating Pill Nav:** Shop, Subscribe, Our Story, Wholesale, Cart (count) + Announcement Bar (`Free delivery above ₹X · COD available`).
- **Routes:**
  - `/` (Home)
  - `/shop/` (All, Jowar, Oats, Combos)
  - `/jowar-puffs/`, `/oats-puffs/`
  - `/product/[flavour]/`, `/product/combo-pack/`
  - `/mix-and-match/` (whole single-flavour units only)
  - `/subscribe/`
  - `/our-story/` (includes Behind the Scenes & pinned How It's Made)
  - `/wholesale/` (Wholesale & Corporate + Events)
  - `/faq/`, `/contact/`
  - `/cart/`, `/checkout/`, `/order-confirmed/`, `/track-order/`, `/account/` (`noindex`)
  - `/privacy/`, `/terms/`, `/shipping/`, `/returns/`, `404`
- **Motion Rules:** `cubic-bezier(0.22, 1, 0.36, 1)`, 400–800ms, CSS 3D transforms on transparent PNGs (no WebGL), 40–60 WebP frames max, `transform` & `opacity` only, pause off-screen, full `prefers-reduced-motion`.
