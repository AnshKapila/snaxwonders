"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Plus, Minus, Truck, ShieldCheck, CheckCircle2, RefreshCw } from "lucide-react";
import { useCart } from "./CartContext";
import { FREE_SHIPPING_THRESHOLD } from "@/data/products";

export function CartDrawer() {
  const { items, isOpen, subtotal, closeCart, updateQuantity, toggleItemSubscription, removeItem, showToast } = useCart();
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode.trim())) {
      setPincodeStatus("Serviceable via Shiprocket · Est. delivery 2–4 days · COD available");
    } else {
      setPincodeStatus("Please enter a valid 6-digit Indian pincode.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1210]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <div className="w-full max-w-md bg-[#FFF6EE] border-l border-[#1E1210] h-full flex flex-col justify-between shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-[#1E1210] flex items-center justify-between bg-[#FFE8D6]">
          <div>
            <p className="text-[11px] font-body font-semibold uppercase tracking-[0.14em] text-[#5C4B44]">
              Snaxwonders Bag
            </p>
            <h2 className="font-display font-bold text-2xl tracking-tight text-[#1E1210]">
              Your Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-10 h-10 rounded-full border border-[#1E1210] bg-[#FFF6EE] flex items-center justify-center hover:bg-[#1E1210] hover:text-[#FFF6EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free-Shipping Progress Bar */}
        <div className="px-5 py-3.5 bg-[#F6F6F6] border-b border-[#1E1210]/15">
          <div className="flex items-center justify-between text-xs font-body font-semibold text-[#1E1210] mb-2">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#147A3B]" />
              {remaining === 0
                ? "Free delivery unlocked!"
                : `Add ₹${remaining} more for free delivery`}
            </span>
            <span className="font-display font-bold">{progressPct}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-[#FFE8D6] border border-[#1E1210] overflow-hidden">
            <div
              className="h-full bg-[#82D943] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <p className="font-display font-bold text-xl text-[#1E1210]">Your bag is empty.</p>
              <p className="text-sm text-[#5C4B44] max-w-xs">
                Pick an oven-baked Jowar Puff pouch, or build a 4-box crunch bundle.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#1E1210] text-[#FFF6EE] text-xs font-body font-semibold uppercase tracking-wider hover:bg-[#D91E2A] transition-colors cursor-pointer"
              >
                Explore Flavours
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#1E1210]"
              >
                <div className="relative w-16 h-20 rounded-xl bg-[#FFE8D6] overflow-hidden shrink-0 border border-[#1E1210]/15">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-[#1E1210] leading-tight truncate">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      className="text-xs text-[#5C4B44] hover:text-[#D91E2A] cursor-pointer"
                      aria-label={`Remove ${item.name}`}
                    >
                      Remove
                    </button>
                  </div>
                  <p className="text-xs text-[#5C4B44] mt-0.5">
                    {item.subtitle ?? (item.unit === "box" ? "Single-flavour box" : "Single pouch")}
                    {item.isSubscription
                      ? ` · ${item.frequency === "biweekly" ? "Every 2 weeks" : "Monthly"} (-${item.discountPct ?? 15}%)`
                      : " · One-time"}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleItemSubscription(item.key, item.frequency ?? "monthly")}
                    className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F4DB] text-[#147A3B] font-body font-semibold text-[10px] hover:bg-[#D5ECC3] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    {item.isSubscription
                      ? "Switch to one-time"
                      : `Upgrade to Subscribe & Save ${item.discountPct ?? 15}%`}
                  </button>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="inline-flex items-center border border-[#1E1210] rounded-full overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#FFE8D6] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center font-display font-bold text-xs">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#FFE8D6] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="font-display font-bold text-base text-[#1E1210]">
                      ₹{item.unitPrice * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pincode Checker + Footer Checkout */}
        <div className="p-5 border-t border-[#1E1210] bg-[#FFF6EE] space-y-4">
          <form onSubmit={handlePincodeCheck} className="space-y-1.5">
            <label htmlFor="cart-pincode" className="text-[11px] font-body font-semibold uppercase tracking-wider text-[#5C4B44]">
              Check Delivery Pincode (Shiprocket)
            </label>
            <div className="flex gap-2">
              <input
                id="cart-pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="e.g. 110032"
                className="flex-1 px-3.5 py-2 rounded-full bg-white border border-[#1E1210] text-sm focus:outline-none focus:ring-2 focus:ring-[#147A3B]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-[#1E1210] text-[#FFF6EE] text-xs font-body font-semibold uppercase tracking-wider hover:bg-[#147A3B] transition-colors cursor-pointer"
              >
                Check
              </button>
            </div>
            {pincodeStatus && (
              <p className="text-xs text-[#147A3B] font-medium flex items-center gap-1 pt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                {pincodeStatus}
              </p>
            )}
          </form>

          <div className="flex items-center justify-between pt-2 border-t border-[#1E1210]/15">
            <div>
              <p className="text-xs text-[#5C4B44]">Estimated Subtotal</p>
              <p className="text-[11px] text-[#5C4B44]">Illustrative Phase 1 preview pricing</p>
            </div>
            <span className="font-display font-bold text-2xl text-[#1E1210]">₹{subtotal}</span>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => showToast("Checkout connects to WooCommerce + Razorpay/Cashfree in Phase 2")}
            className="w-full py-3.5 rounded-full bg-[#82D943] border border-[#1E1210] text-[#1E1210] font-body font-semibold text-sm hover:bg-[#1E1210] hover:text-[#FFF6EE] disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            Proceed to Checkout →
          </button>

          <div className="flex items-center justify-center gap-4 text-[11px] text-[#5C4B44] font-medium">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#147A3B]" /> UPI &amp; Cards
            </span>
            <span>·</span>
            <span>COD Available</span>
            <span>·</span>
            <span>GST Invoice</span>
          </div>
        </div>
      </div>
    </div>
  );
}
