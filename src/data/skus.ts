/**
 * Links each site product to its WooCommerce products by SKU.
 * Every SKU here must exist in WooCommerce as a published simple product.
 */
export type SellUnit = "pouch" | "box";

export const WOO_SKUS: Record<string, Record<SellUnit, string>> = {
  "cream-onion": { pouch: "SW-JW-CO-20G", box: "SW-JW-CO-BOX10" },
  "tomato-oregano": { pouch: "SW-JW-TO-20G", box: "SW-JW-TO-BOX10" },
  "cheese-herbs": { pouch: "SW-JW-CH-20G", box: "SW-JW-CH-BOX10" },
  "chocolate-strawberry": { pouch: "SW-OT-CS-20G", box: "SW-OT-CS-BOX10" },
  "fixed-combo-pack": { pouch: "SW-JW-COMBO-3X20G", box: "SW-JW-COMBO-3BOX" },
};

export function findBySku(sku: string): { id: string; unit: SellUnit } | null {
  for (const [id, units] of Object.entries(WOO_SKUS)) {
    if (units.pouch === sku) return { id, unit: "pouch" };
    if (units.box === sku) return { id, unit: "box" };
  }
  return null;
}
