import type { PdpProduct } from "@/data/pdp-catalog";
import type { SellUnit } from "@/data/skus";
import type { LiveCatalog } from "./types";

/** WooCommerce's price, or the one in the repo when the store has none to give. */
export function priceOf(
  catalog: LiveCatalog | null,
  id: string,
  unit: SellUnit,
  fallback: number
): number {
  return catalog?.[id]?.[unit]?.price ?? fallback;
}

/** With no store to ask, uses the fallback; with one, an unlisted SKU can't be bought. */
export function stockOf(
  catalog: LiveCatalog | null,
  id: string,
  unit: SellUnit,
  fallback = true
): boolean {
  return catalog ? (catalog[id]?.[unit]?.inStock ?? false) : fallback;
}

export type LivePdpProduct = PdpProduct & { stock: Record<SellUnit, boolean> };

export function withLiveOffers(product: PdpProduct, catalog: LiveCatalog | null): LivePdpProduct {
  const stock = {
    pouch: stockOf(catalog, product.id, "pouch", product.inStock),
    box: stockOf(catalog, product.id, "box", product.inStock),
  };
  return {
    ...product,
    stock,
    inStock: stock.pouch || stock.box,
    pouchPrice: {
      ...product.pouchPrice,
      value: priceOf(catalog, product.id, "pouch", product.pouchPrice.value),
    },
    boxPrice: {
      ...product.boxPrice,
      value: priceOf(catalog, product.id, "box", product.boxPrice.value),
    },
  };
}
