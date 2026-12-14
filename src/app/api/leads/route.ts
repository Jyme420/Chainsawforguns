import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Welcome popup (public/welcome.js) posts here. Sign-ups show on /admin and download as CSV.
const PATHS = ["saw", "nosaw", "sales", "unsure"];
const EXP = ["none", "some", "pro"];

export async function POST(request: NextRequest) {
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return NextResponse.json({ error: "bad request" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // spam bots fill the hidden field
  const email = String(b.email ?? "").trim().toLowerCase();
  const first_name = String(b.first_name ?? "").trim().slice(0, 60) || null;
  const phone = String(b.phone ?? "").replace(/[^\d+()\-. ]/g, "").trim().slice(0, 30) || null;
  const path = PATHS.includes(String(b.path)) ? String(b.path) : "unsure";
  const experience = EXP.includes(String(b.experience)) ? String(b.experience) : "none";
  const page = String(b.page ?? "").slice(0, 200) || null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const db = createAdminClient();
  // Same email signing up again doesn't add duplicate rows.
  const { count } = await db.from("leads").select("id", { count: "exact", head: true }).eq("email", email);
  if ((count ?? 0) > 0) return NextResponse.json({ ok: true });
  const { error } = await db.from("leads").insert({ first_name, email, phone, path, experience, page });
  if (error) return NextResponse.json({ error: "save failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
