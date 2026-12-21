"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export interface CartItem {
  key: string;
  id: string;
  name: string;
  unit: "pouch" | "box" | "combo";
  unitPrice: number;
  baseUnitPrice?: number;
  discountPct?: number;
  quantity: number;
  image: string;
  isSubscription?: boolean;
  frequency?: "monthly" | "biweekly";
  subtitle?: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  updateQuantity: (key: string, delta: number) => void;
  toggleItemSubscription: (key: string, frequency?: "monthly" | "biweekly") => void;
  removeItem: (key: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const qtyToAdd = incoming.quantity ?? 1;
      setItems((prev) => {
        const existing = prev.find((i) => i.key === incoming.key);
        if (existing) {
          return prev.map((i) =>
            i.key === incoming.key ? { ...i, quantity: i.quantity + qtyToAdd } : i
          );
        }
        return [...prev, { ...incoming, quantity: qtyToAdd }];
      });
      showToast(`Added ${incoming.name} to cart`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const toggleItemSubscription = useCallback(
    (key: string, frequency: "monthly" | "biweekly" = "monthly") => {
      setItems((prev) => {
        const target = prev.find((i) => i.key === key);
        if (!target) return prev;
        const pct = target.discountPct ?? 15;
        const base = target.baseUnitPrice ?? target.unitPrice;
        const nextSub = !target.isSubscription;
        const nextUnitPrice = nextSub
          ? Math.max(1, Math.round(base * (1 - pct / 100)))
          : base;
        const nextKey = `${target.id}-${target.unit}-${nextSub ? `sub-${frequency}` : "once"}`;

        // If an item with nextKey already exists, merge quantities cleanly
        const existingTarget = prev.find((i) => i.key === nextKey && i.key !== key);
        if (existingTarget) {
          return prev
            .filter((i) => i.key !== key)
            .map((i) =>
              i.key === nextKey ? { ...i, quantity: i.quantity + target.quantity } : i
            );
        }

        return prev.map((i) =>
          i.key === key
            ? {
                ...i,
                key: nextKey,
                baseUnitPrice: base,
                discountPct: pct,
                unitPrice: nextUnitPrice,
                isSubscription: nextSub,
                frequency: nextSub ? frequency : undefined,
              }
            : i
        );
      });
      showToast("Updated subscription option in cart");
    },
    [showToast]
  );

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalCount,
        subtotal,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        toggleItemSubscription,
        removeItem,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#1E1210] text-[#FFF6EE] border border-[#82D943] px-5 py-3 rounded-full text-xs font-body font-semibold shadow-xl flex items-center gap-2.5"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#82D943]" />
          {toastMessage}
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
