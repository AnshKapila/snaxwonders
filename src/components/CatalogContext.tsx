"use client";

import React, { createContext, useContext, useMemo } from "react";
import { FIXED_COMBO, PRODUCTS, type ProductSku } from "@/data/products";
import type { SellUnit } from "@/data/skus";
import { priceOf, stockOf } from "@/lib/woo/overlay";
import type { LiveCatalog } from "@/lib/woo/types";

export type LiveProductSku = ProductSku & { stock: Record<SellUnit, boolean> };

const CatalogContext = createContext<LiveCatalog | null>(null);

export function CatalogProvider({
  catalog,
  children,
}: {
  catalog: LiveCatalog | null;
  children: React.ReactNode;
}) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}

/** PRODUCTS with WooCommerce prices and stock. */
export function useProducts(): LiveProductSku[] {
  const catalog = useCatalog();
  return useMemo(
    () =>
      PRODUCTS.map((p) => ({
        ...p,
        pouchPrice: priceOf(catalog, p.id, "pouch", p.pouchPrice),
        boxPrice: priceOf(catalog, p.id, "box", p.boxPrice),
        stock: { pouch: stockOf(catalog, p.id, "pouch"), box: stockOf(catalog, p.id, "box") },
      })),
    [catalog]
  );
}

export function useCombo() {
  const catalog = useCatalog();
  return {
    price: priceOf(catalog, FIXED_COMBO.id, "pouch", FIXED_COMBO.price),
    inStock: stockOf(catalog, FIXED_COMBO.id, "pouch"),
  };
}
