import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { CartSession, getLiveCatalog, StoreError } from "@/lib/woo/store-api";
import type { Cart, CartRequest, CartResponse } from "@/lib/woo/types";

const COOKIE = "snax_cart";
const MAX_QUANTITY = 999;

function isQuantity(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) >= 1 && (value as number) <= MAX_QUANTITY;
}

function parse(body: unknown): CartRequest | null {
  if (typeof body !== "object" || body === null) return null;
  const req = body as Record<string, unknown>;
  if (req.action === "remove" && typeof req.key === "string") {
    return { action: "remove", key: req.key };
  }
  if (req.action === "update" && typeof req.key === "string" && isQuantity(req.quantity)) {
    return { action: "update", key: req.key, quantity: req.quantity };
  }
  if (req.action === "add" && Array.isArray(req.items) && req.items.length >= 1 && req.items.length <= 10) {
    const valid = req.items.every(
      (i) =>
        typeof i?.id === "string" && (i.unit === "pouch" || i.unit === "box") && isQuantity(i.quantity)
    );
    if (valid) return { action: "add", items: req.items };
  }
  return null;
}

async function respond(run: (session: CartSession) => Promise<CartResponse>) {
  const jar = await cookies();
  const session = new CartSession(jar.get(COOKIE)?.value);
  let result: CartResponse;
  let status = 200;
  try {
    result = await run(session);
  } catch (error) {
    if (!(error instanceof StoreError)) throw error;
    result = { error: error.message };
    status = error.status;
  }
  const res = NextResponse.json(result, { status, headers: { "Cache-Control": "no-store" } });
  if (session.token) {
    res.cookies.set(COOKIE, session.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 48, // WooCommerce keeps a guest cart for 48 hours after its last use.
    });
  }
  return res;
}

export async function GET() {
  // Visitors without a cart don't need a WooCommerce session.
  if (!(await cookies()).has(COOKIE)) {
    return NextResponse.json({ cart: { items: [], subtotal: 0 } } satisfies CartResponse, {
      headers: { "Cache-Control": "no-store" },
    });
  }
  return respond(async (session) => ({ cart: await session.load() }));
}

export async function POST(request: Request) {
  const body = parse(await request.json().catch(() => null));
  if (!body) return NextResponse.json({ error: "Invalid cart request." }, { status: 400 });

  return respond(async (session) => {
    if (body.action === "update") return { cart: await session.update(body.key, body.quantity) };
    if (body.action === "remove") return { cart: await session.remove(body.key) };

    const catalog = await getLiveCatalog();
    if (!catalog) throw new StoreError("Online ordering is not available right now.", 503);
    const offers = body.items.map((item) => ({ ...item, offer: catalog[item.id]?.[item.unit] }));
    if (offers.some(({ offer }) => !offer?.inStock)) {
      throw new StoreError("Sorry, that pack is sold out.", 409);
    }

    let cart: Cart | undefined;
    for (const { offer, quantity } of offers) {
      try {
        cart = await session.add(offer!.wooId, quantity);
      } catch (error) {
        if (!(error instanceof StoreError) || !cart) throw error;
        // Earlier items were added, so show them alongside the reason the rest were not.
        return { cart, error: error.message };
      }
    }
    return { cart };
  });
}
