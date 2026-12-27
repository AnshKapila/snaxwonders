import { NextResponse } from "next/server";
import { INDIAN_STATES, PINCODE } from "@/data/india";
import { respond } from "@/lib/woo/respond";
import { StoreError } from "@/lib/woo/store-api";
import type { CheckoutDetails } from "@/lib/woo/types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const invalid = (error: string) => NextResponse.json({ error }, { status: 400 });

function text(value: unknown, max = 200): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Accepts 98765 43210, 098765-43210 and +91 98765 43210, and returns the ten digits. */
function mobile(value: unknown): string | null {
  const digits = text(value).replace(/\D/g, "").replace(/^(0|91)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (typeof body !== "object" || body === null) return invalid("Invalid checkout request.");

  const state = text(body.state);
  const postcode = text(body.postcode);
  if (!PINCODE.test(postcode)) return invalid("Please enter a valid 6-digit pincode.");
  if (!Object.hasOwn(INDIAN_STATES, state)) return invalid("Please choose your state.");

  if (body.action === "quote") {
    return respond(async (session) => ({ cart: await session.quote({ state, postcode }) }));
  }
  if (body.action !== "place") return invalid("Invalid checkout request.");

  const phone = mobile(body.phone);
  if (!phone) return invalid("Please enter a valid 10-digit mobile number.");
  const details: CheckoutDetails = {
    first_name: text(body.first_name),
    last_name: text(body.last_name),
    address_1: text(body.address_1),
    address_2: text(body.address_2),
    city: text(body.city),
    state,
    postcode,
    phone,
    email: text(body.email),
  };
  if (!EMAIL.test(details.email)) return invalid("Please enter a valid email address.");
  if (!details.first_name || !details.last_name || !details.address_1 || !details.city) {
    return invalid("Please fill in your name and full address.");
  }

  return respond(async (session) => {
    const cart = await session.quote(details);
    if (cart.items.length === 0) {
      return { cart, error: "Your cart is empty or has expired. Please add your snacks again." };
    }
    if (cart.shipping === null) throw new StoreError("Sorry, we can't deliver to this address yet.", 409);
    if (!cart.codAvailable) {
      throw new StoreError("Cash on delivery isn't available for this order.", 409);
    }
    // Never charge a total the shopper has not seen.
    if (cart.total !== body.expectedTotal) {
      return { cart, error: `Your total is now ₹${cart.total}. Please check it and order again.` };
    }
    return session.placeCodOrder(cart, details, text(body.note, 500));
  });
}
