"use server";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

const pick = (v: FormDataEntryValue | null, ok: string[], d: string) => (ok.includes(String(v)) ? String(v) : d);
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);

export async function submitApplication(fd: FormData) {
  const me = await requireUser("/apply");
  const why = clean(fd.get("why"), 2000);
  if (why.length < 10) redirect("/apply?error=why");
  const db = createAdminClient();
  const { data: existing } = await db.from("course_applications").select("status").eq("user_id", me.id).maybeSingle();
  if (existing && existing.status !== "declined") redirect("/apply");
  await db.from("course_applications").upsert({
    user_id: me.id, status: "pending", why,
    goal: pick(fd.get("goal"), ["saw", "nosaw", "sales", "unsure"], "unsure"),
    experience: pick(fd.get("experience"), ["none", "some", "pro"], "none"),
    commitment: pick(fd.get("commitment"), ["weekends", "parttime", "fulltime"], "weekends"),
    city: clean(fd.get("city"), 60) || null, state: clean(fd.get("state"), 40) || null, phone: clean(fd.get("phone"), 30) || null,
    // Re-applying after a decline keeps the original date (and any locked-in price).
    ...(existing ? {} : { created_at: new Date().toISOString() }), reviewed_at: null,
  });
  redirect("/apply?sent=1");
}
