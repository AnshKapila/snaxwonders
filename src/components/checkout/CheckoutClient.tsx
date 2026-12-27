"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Banknote } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { INDIAN_STATES, PINCODE } from "@/data/india";
import { trackEvent } from "@/lib/analytics";
import { CARD, CheckoutShell } from "./CheckoutShell";
import { saveOrder } from "./lastOrder";
import { OrderItems, OrderTotals } from "./OrderSummary";

const INPUT =
  "w-full h-12 px-4 rounded-2xl bg-[#FFF7F0] ring-1 ring-[#1E1210]/15 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1E1210]";

export function CheckoutClient() {
  const router = useRouter();
  const { cart, isLoaded, isBusy, checkout } = useCart();
  const [state, setState] = useState("");
  const [postcode, setPostcode] = useState("");
  // The address and cart that the shown delivery charge belongs to.
  const [quotedFor, setQuotedFor] = useState<string | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPlacing, setIsPlacing] = useState(false);

  const hasItems = cart.items.length > 0;
  const quoteKey =
    hasItems && state && PINCODE.test(postcode) ? `${state}|${postcode}|${cart.subtotal}` : null;
  const isQuoted = quoteKey !== null && quotedFor === quoteKey;

  useEffect(() => {
    if (isLoaded && hasItems) trackEvent("begin_checkout", { value: cart.subtotal });
    // Once per visit, when the saved cart is known.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);

  useEffect(() => {
    if (!quoteKey) return;
    let current = true;
    setQuoteError(null);
    void checkout({ action: "quote", state, postcode }).then((res) => {
      if (!current) return;
      if (res.error) setQuoteError(res.error);
      else if (res.cart?.shipping === null) setQuoteError("Sorry, we can't deliver to this address yet.");
      else if (!res.cart?.codAvailable) setQuoteError("Cash on delivery isn't available for this order.");
      else setQuotedFor(quoteKey);
    });
    return () => {
      current = false;
    };
  }, [quoteKey, state, postcode, checkout]);

  const placeOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isQuoted || isPlacing) return;
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setIsPlacing(true);
    setError(null);
    const res = await checkout({ ...fields, action: "place", expectedTotal: cart.total });
    if (res.order) {
      saveOrder(res.order);
      trackEvent("purchase", {
        transaction_id: res.order.number ?? undefined,
        value: res.order.cart.total,
      });
      router.push("/order-confirmed");
      return;
    }
    setError(res.error ?? "Your order did not go through. Please try again.");
    setIsPlacing(false);
  };

  // The cart empties the moment the order is accepted, just before the confirmation opens.
  const isPlaced = isPlacing && !hasItems;
  if (!isLoaded || isPlaced) {
    return (
      <CheckoutShell>
        <p role="status" className="py-24 text-center font-body text-sm text-[#5C4B44]">
          {isPlaced ? "Order placed. Opening your confirmation…" : "Loading your cart…"}
        </p>
      </CheckoutShell>
    );
  }

  if (!hasItems) {
    return (
      <CheckoutShell>
        <div className={`${CARD} max-w-xl mx-auto text-center space-y-4`}>
          <h1 className="font-display font-extrabold text-3xl">Your cart is empty.</h1>
          {error && (
            <p role="alert" className="font-body text-sm text-[#B3121D]">
              {error}
            </p>
          )}
          <Link
            href="/shop"
            className="snax-btn inline-flex items-center justify-center h-12 px-7 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm"
          >
            Go to the shop
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  return (
    <CheckoutShell>
      <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.03em] mb-8">
        Checkout
      </h1>
      <form onSubmit={placeOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          <fieldset className={`${CARD} space-y-4`} disabled={isPlacing}>
            <h2 className="font-display font-bold text-xl">Contact</h2>
            <Field label="Email" hint="We send your order confirmation here.">
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={INPUT} />
            </Field>
            <Field label="Mobile number" hint="The courier calls this number.">
              <input
                name="phone"
                type="tel"
                required
                pattern="(\+?91[\s\-]?|0)?[6-9](\s|-)?(\d(\s|-)?){9}"
                title="Enter a 10-digit Indian mobile number"
                maxLength={20}
                autoComplete="tel"
                className={INPUT}
              />
            </Field>
          </fieldset>

          <fieldset className={`${CARD} space-y-4`} disabled={isPlacing}>
            <h2 className="font-display font-bold text-xl">Delivery address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="First name">
                <input name="first_name" required maxLength={100} autoComplete="given-name" className={INPUT} />
              </Field>
              <Field label="Last name">
                <input name="last_name" required maxLength={100} autoComplete="family-name" className={INPUT} />
              </Field>
            </div>
            <Field label="Flat, house no., street">
              <input name="address_1" required maxLength={200} autoComplete="address-line1" className={INPUT} />
            </Field>
            <Field label="Area, landmark (optional)">
              <input name="address_2" maxLength={200} autoComplete="address-line2" className={INPUT} />
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Field label="Pincode">
                <input
                  name="postcode"
                  required
                  inputMode="numeric"
                  pattern="[1-9][0-9]{5}"
                  title="Enter a 6-digit pincode"
                  maxLength={6}
                  autoComplete="postal-code"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value.replace(/\D/g, ""))}
                  className={INPUT}
                />
              </Field>
              <Field label="City">
                <input name="city" required maxLength={100} autoComplete="address-level2" className={INPUT} />
              </Field>
              <Field label="State">
                <select
                  name="state"
                  required
                  autoComplete="address-level1"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className={INPUT}
                >
                  <option value="">Choose…</option>
                  {Object.entries(INDIAN_STATES).map(([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Delivery note (optional)">
              <input name="note" maxLength={500} className={INPUT} />
            </Field>
          </fieldset>
        </div>

        <aside className={`${CARD} lg:col-span-5 lg:sticky lg:top-28 space-y-5`}>
          <h2 className="font-display font-bold text-xl">Your order</h2>
          <OrderItems cart={cart} />
          <OrderTotals cart={cart} ready={isQuoted} />

          <div className="flex items-center gap-3 rounded-2xl bg-[#E6F4DB] p-4">
            <Banknote className="w-5 h-5 text-[#147A3B] shrink-0" />
            <div className="font-body text-sm">
              <p className="font-semibold">Cash on delivery</p>
              <p className="text-xs text-[#5C4B44]">Pay the courier when your snacks arrive.</p>
            </div>
          </div>

          {(quoteError || error) && (
            <p role="alert" className="font-body text-sm text-[#B3121D]">
              {error ?? quoteError}
            </p>
          )}

          <button
            type="submit"
            disabled={isBusy || isPlacing || (quoteKey !== null && !isQuoted)}
            className="snax-btn w-full h-[54px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer disabled:opacity-45 disabled:pointer-events-none"
          >
            {isPlacing ? "Placing your order…" : isQuoted ? `Place order — ₹${cart.total}` : "Place order"}
          </button>
          <p className="font-body text-xs text-[#5C4B44] text-center">
            By ordering you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2">Terms</Link>,{" "}
            <Link href="/returns" className="underline underline-offset-2">Returns</Link> and{" "}
            <Link href="/privacy" className="underline underline-offset-2">Privacy</Link> policies.
          </p>
        </aside>
      </form>
    </CheckoutShell>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="font-body font-semibold text-xs text-[#5C4B44]">{label}</span>
      {children}
      {hint && <span className="block font-body text-xs text-[#5C4B44]">{hint}</span>}
    </label>
  );
}
