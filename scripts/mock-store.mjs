// A stand-in for the parts of the WooCommerce Store API this site uses. For local development only.
// Prices differ from the ones in the repo on purpose, so it is obvious when live prices are showing.
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";

const PORT = Number(process.env.PORT ?? 4010);
const PRODUCTS = [
  ["SW-JW-CO-20G", 16], ["SW-JW-CO-BOX10", 155],
  ["SW-JW-TO-20G", 16], ["SW-JW-TO-BOX10", 155, 3],
  ["SW-JW-CH-20G", 16, 0], ["SW-JW-CH-BOX10", 155],
  ["SW-JW-COMBO-3X20G", 44], ["SW-JW-COMBO-3BOX", 440],
].map(([sku, price, stock = 9999], i) => ({ id: 101 + i, sku, price, stock }));

const money = { currency_code: "INR", currency_minor_unit: 2 };
const paise = (rupees) => String(rupees * 100);
const carts = new Map();

function cartJson(cart) {
  const items = [...cart].map(([id, quantity]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return {
      key: `line-${id}`, id, quantity, name: p.sku, sku: p.sku, images: [],
      quantity_limits: { minimum: 1, maximum: p.stock, multiple_of: 1 },
      totals: { ...money, line_subtotal: paise(p.price * quantity), line_subtotal_tax: "0" },
    };
  });
  const total = items.reduce((sum, i) => sum + Number(i.totals.line_subtotal), 0);
  return { items, totals: { ...money, total_items: String(total), total_items_tax: "0" } };
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const path = url.pathname.replace("/wp-json/wc/store/v1/", "");
  const send = (status, body, headers = {}) => {
    res.writeHead(status, { "Content-Type": "application/json", ...headers });
    res.end(JSON.stringify(body));
  };
  const fail = (status, code, message) => send(status, { code, message, data: { status } });

  if (path === "products") {
    const skus = (url.searchParams.get("sku") ?? "").split(",");
    return send(200, PRODUCTS.filter((p) => skus.includes(p.sku)).map((p) => ({
      id: p.id, sku: p.sku, is_in_stock: p.stock > 0, is_purchasable: true,
      prices: { ...money, price: paise(p.price) },
    })));
  }

  let token = req.headers["cart-token"];
  if (req.method === "POST" && !carts.has(token)) {
    return fail(401, "woocommerce_rest_missing_nonce", "Missing the Nonce header.");
  }
  if (!carts.has(token)) carts.set((token = randomUUID()), new Map());
  const cart = carts.get(token);
  const ok = () => send(200, cartJson(cart), { "Cart-Token": token });
  if (path === "cart") return ok();

  let raw = "";
  for await (const chunk of req) raw += chunk;
  const body = JSON.parse(raw || "{}");
  const id = body.id ?? Number(String(body.key).replace("line-", ""));
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return fail(404, "woocommerce_rest_cart_invalid_key", "Cart item does not exist.");

  if (path === "cart/remove-item") {
    cart.delete(id);
    return ok();
  }
  const wanted = path === "cart/add-item" ? (cart.get(id) ?? 0) + body.quantity : body.quantity;
  if (wanted > product.stock) {
    return fail(400, "woocommerce_rest_product_partially_out_of_stock",
      `You cannot add that amount of &quot;${product.sku}&quot; to the cart &mdash; only ${product.stock} left.`);
  }
  cart.set(id, wanted);
  return ok();
}).listen(PORT, () => console.log(`Mock store on http://localhost:${PORT}`));
