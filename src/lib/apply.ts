import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { PRODUCTS, SALE, type ProductId } from "@/lib/products";

// Everyone applies before they can buy the course. Applying during the Christmas special locks in the sale price.

export type Application = { status: "pending" | "approved" | "declined"; created_at: string; reviewed_at: string | null };

export async function getApplication(userId: string): Promise<Application | null> {
  try {
    const { data } = await createAdminClient().from("course_applications").select("status,created_at,reviewed_at").eq("user_id", userId).maybeSingle();
    return (data as Application) ?? null;
  } catch { return null; }
}

/** Course price for this student: the sale price if the sale is on now, or if they applied while it was on. */
export function coursePriceFor(app: Application | null, now = Date.now()) {
  const applied = app ? Date.parse(app.created_at) : NaN;
  return now < SALE.endsAt || applied < SALE.endsAt ? SALE.priceCents : PRODUCTS.course.priceCents;
}

export function needsApproval(pid: ProductId, role: string, app: Application | null) {
  return pid === "course" && role !== "admin" && app?.status !== "approved";
}
