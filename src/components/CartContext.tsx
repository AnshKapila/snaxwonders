"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { SellUnit } from "@/data/skus";
import type { Cart, CartItem, CartRequest, CartResponse } from "@/lib/woo/types";
import { EMPTY_CART } from "@/lib/woo/types";

export type { CartItem };

const OFFLINE = "Could not reach the shop. Please try again.";

interface CartContextValue {
  cart: Cart;
  items: CartItem[];
  /** False until the saved cart has been fetched. */
  isLoaded: boolean;
  isOpen: boolean;
  isBusy: boolean;
  totalCount: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  /** Resolves to true once WooCommerce has accepted everything. */
  addItems: (
    items: { id: string; unit: SellUnit; quantity?: number }[],
    label: string
  ) => Promise<boolean>;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  /** Sends a checkout request in turn with cart changes. Errors are returned, not shown. */
  checkout: (body: Record<string, unknown>) => Promise<CartResponse>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [pending, setPending] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const cartRef = useRef<Cart>(EMPTY_CART);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  /**
   * Sends one cart request at a time, so quick clicks can't start two carts or overwrite each other.
   * `build` runs when its turn comes and sees the latest cart; returning null skips the request.
   */
  const request = useCallback(
    (url: string, build: (current: Cart) => object | null): Promise<CartResponse> => {
      setPending((n) => n + 1);
      const run = async () => {
        try {
          const body = build(cartRef.current);
          if (!body) return {};
          const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });
          const data = (await res.json()) as CartResponse;
          if (data.cart) {
            cartRef.current = data.cart;
            setCart(data.cart);
          }
          return data;
        } catch {
          return { error: OFFLINE };
        } finally {
          setPending((n) => n - 1);
        }
      };
      const result = queue.current.then(run);
      queue.current = result;
      return result;
    },
    []
  );

  const send = useCallback(
    async (build: (current: Cart) => CartRequest | null): Promise<boolean> => {
      const { error } = await request("/api/cart", build);
      if (error) showToast(error);
      return !error;
    },
    [request, showToast]
  );

  const checkout = useCallback(
    (body: Record<string, unknown>) => request("/api/checkout", () => body),
    [request]
  );

  // Restore the saved cart. It goes through the queue so it can't overwrite a newer change.
  useEffect(() => {
    queue.current = queue.current.then(async () => {
      try {
        const res = await fetch("/api/cart");
        const data = (await res.json()) as CartResponse;
        if (data.cart) {
          cartRef.current = data.cart;
          setCart(data.cart);
        }
      } catch {
        // Nothing to restore; the next cart action reports any connection problem.
      } finally {
        setIsLoaded(true);
      }
    });
  }, []);

  const addItems = useCallback<CartContextValue["addItems"]>(
    async (items, label) => {
      const ok = await send(() => ({
        action: "add",
        items: items.map((i) => ({ id: i.id, unit: i.unit, quantity: i.quantity ?? 1 })),
      }));
      if (ok) showToast(`Added ${label} to cart`);
      return ok;
    },
    [send, showToast]
  );

  const updateQuantity = useCallback(
    (key: string, delta: number) => {
      void send((current) => {
        const item = current.items.find((i) => i.key === key);
        if (!item) return null;
        const quantity = item.quantity + delta;
        return quantity < 1 ? { action: "remove", key } : { action: "update", key, quantity };
      });
    },
    [send]
  );

  const removeItem = useCallback(
    (key: string) => {
      void send(() => ({ action: "remove", key }));
    },
    [send]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        items: cart.items,
        isLoaded,
        isOpen,
        isBusy: pending > 0,
        totalCount: cart.items.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: cart.subtotal,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItems,
        updateQuantity,
        removeItem,
        checkout,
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
