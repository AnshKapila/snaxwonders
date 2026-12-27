# WooCommerce setup for store.snaxwonders.com

The website reads prices, stock and carts from this WordPress site. Customers browse on `snaxwonders.com`.

## 1. WordPress (Hostinger hPanel)
1. Go to **Websites → Add website** and create a **WordPress** site with the domain `store.snaxwonders.com`. Make it its own website, not a subdomain folder inside a `snaxwonders.com` site: Hostinger can only add the Node.js frontend as a new website, so the two must stay separate.
2. Turn on SSL for the subdomain.
3. In WordPress, set **Settings → Permalinks** to **Post name**.
4. Tick **Settings → Reading → Discourage search engines**, so Google lists only the main site. Leave the site public: a password or "coming soon" mode can block the website too.

## 2. WooCommerce
1. Install and activate WooCommerce.
2. **Settings → General:** India (Delhi), currency ₹ INR, taxes enabled.
3. **Settings → Tax:** prices entered **inclusive** of tax, and shown inclusive in the shop, cart and checkout. Confirm the GST rate with your accountant.
4. **Settings → Shipping:** add an India zone with a flat rate, plus free shipping for orders of ₹499 or more. The site shows ₹499 from `FREE_SHIPPING_THRESHOLD` in `src/data/products.ts`; change both together.
5. **Settings → Site visibility:** Live.

## 3. Products
Create each as a **Simple product**, published, with exactly this SKU. The site matches on SKU, so product names can differ. A missing SKU shows as sold out.

| Product | SKU | Price now on the site |
|---|---|---|
| Cream & Onion, pouch | `SW-JW-CO-20G` | ₹15 |
| Cream & Onion, box of 10 | `SW-JW-CO-BOX10` | ₹150 |
| Tomato & Oregano, pouch | `SW-JW-TO-20G` | ₹15 |
| Tomato & Oregano, box of 10 | `SW-JW-TO-BOX10` | ₹150 |
| Cheese & Herbs, pouch | `SW-JW-CH-20G` | ₹15 |
| Cheese & Herbs, box of 10 | `SW-JW-CH-BOX10` | ₹150 |
| 3-flavour tasting pack | `SW-JW-COMBO-3X20G` | ₹45 |
| 3-box family bundle | `SW-JW-COMBO-3BOX` | ₹450 |

To add everything except the Cream & Onion pouch in one go, use **Products → Import** with `docs/woocommerce-products.csv`.

Skip Oats Chocolate & Strawberry (`SW-OT-CS-20G`, `SW-OT-CS-BOX10`) until it launches.

WooCommerce counts stock separately for each SKU: selling a box does not reduce pouch stock.

## 4. Caching
If LiteSpeed Cache or another cache plugin is active, turn off REST API caching, or exclude `/wp-json/wc/store/`. Otherwise shoppers can get stale or mixed-up carts.

## 5. Check it
Open `https://store.snaxwonders.com/wp-json/wc/store/v1/products` in a browser. You should see your products as text.

## 6. Connect the website
The frontend is its own Hostinger website, separate from the store. Pushing to the `deploy` branch publishes it through `.github/workflows/deploy.yml`, which needs two settings in GitHub under **Settings → Secrets and variables → Actions**:

- Secret `HOSTINGER_API_TOKEN`: the API token from hPanel.
- Variable `HOSTINGER_DOMAIN`: the frontend's domain. **Never the store's**, because a deploy replaces everything on that website.

Production builds read `https://store.snaxwonders.com` by default. For local work, copy `.env.example` to `.env.local`.

Prices and stock on pages can lag WooCommerce by about a minute. The cart always uses the current price.
