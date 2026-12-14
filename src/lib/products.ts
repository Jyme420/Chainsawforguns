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
    blurb: "Jyme's guide to growing tree climbing into a full-time income.",
  },
};

export function isProductId(v: string): v is ProductId {
  return v === "course" || v === "guide";
}

export const money = (cents: number) =>
  "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
