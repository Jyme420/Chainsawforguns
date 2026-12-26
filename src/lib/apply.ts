import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { PRODUCTS, type ProductId } from "@/lib/products";

// Everyone applies before they can buy the course.
// The Christmas special is over (ended 2026-12-26). People who applied before it ended were promised $597, so they keep it.
export const XMAS_LOCK = { priceCents: 59700, appliedBefore: Date.parse("2026-12-26T05:00:00Z") };

export type Application = { status: "pending" | "approved" | "declined"; created_at: string; reviewed_at: string | null };

export async function getApplication(userId: string): Promise<Application | null> {
  try {
    const { data } = await createAdminClient().from("course_applications").select("status,created_at,reviewed_at").eq("user_id", userId).maybeSingle();
    return (data as Application) ?? null;
  } catch { return null; }
}

/** Course price for this student: $750, or the locked-in $597 if they applied before the Christmas special ended. */
export function coursePriceFor(app: Application | null) {
  const applied = app ? Date.parse(app.created_at) : NaN;
  return applied < XMAS_LOCK.appliedBefore ? XMAS_LOCK.priceCents : PRODUCTS.course.priceCents;
}

export function needsApproval(pid: ProductId, role: string, app: Application | null) {
  return pid === "course" && role !== "admin" && app?.status !== "approved";
}
