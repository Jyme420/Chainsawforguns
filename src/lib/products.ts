export type ProductId = "course" | "guide";

export const PRODUCTS: Record<ProductId, { name: string; priceCents: number; blurb: string }> = {
  course: {
    name: "Trees Into Cashflow Tree Climbing Course",
    priceCents: 75000,
    blurb: "Full course access: every module, watch any time.",
  },
  guide: {
    name: 'The "Six Figure" Tree Climber Guide',
    priceCents: 19700,
    blurb: "The guide to growing tree climbing into a full-time income.",
  },
};

// Christmas special: course only. Ends at midnight Eastern going into Dec 26, then the regular price returns on its own.
// The home page (public/site.html, XMAS) shows the same sale and must match.
export const SALE = {
  product: "course" as ProductId,
  priceCents: 59700,
  label: "Christmas special",
  endsAt: Date.parse("2026-12-26T05:00:00Z"),
};

export function saleActive(pid: ProductId, now = Date.now()) {
  return pid === SALE.product && now < SALE.endsAt;
}

/** What the product costs right now (sale price during the Christmas special). */
export function priceFor(pid: ProductId, now = Date.now()) {
  return saleActive(pid, now) ? SALE.priceCents : PRODUCTS[pid].priceCents;
}

export function isProductId(v: string): v is ProductId {
  return v === "course" || v === "guide";
}

export const money = (cents: number) =>
  "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
