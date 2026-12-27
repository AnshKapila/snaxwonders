import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { CartSession, StoreError } from "./store-api";
import type { CartResponse } from "./types";

export const CART_COOKIE = "snax_cart";

/** Runs a cart action for this shopper and keeps their cart cookie up to date. */
export async function respond(run: (session: CartSession) => Promise<CartResponse>) {
  const jar = await cookies();
  const session = new CartSession(jar.get(CART_COOKIE)?.value);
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
    res.cookies.set(CART_COOKIE, session.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 48, // WooCommerce keeps a guest cart for 48 hours after its last use.
    });
  }
  return res;
}
