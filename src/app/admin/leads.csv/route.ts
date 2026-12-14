import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

// Admin-only download of welcome popup sign-ups, for importing into an email tool.
const cell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // stop spreadsheet formulas
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET() {
  await requireAdmin();
  const { data } = await createAdminClient().from("leads").select("first_name,email,phone,path,experience,page,created_at").order("created_at", { ascending: false }).limit(50000);
  const rows = [["first_name", "email", "phone", "interest", "experience", "page", "signed_up"], ...(data ?? []).map((r) => [r.first_name, r.email, r.phone, r.path, r.experience, r.page, r.created_at])];
  return new Response(rows.map((r) => r.map(cell).join(",")).join("\n") + "\n", {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="trees-into-cashflow-signups.csv"', "cache-control": "no-store" },
  });
}
