import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Welcome popup (public/welcome.js) and the game sign-up (after the free game) post here. Sign-ups show on /admin and download as CSV.
const PATHS = ["saw", "nosaw", "sales", "unsure"];
const EXP = ["none", "some", "pro"];

export async function POST(request: NextRequest) {
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return NextResponse.json({ error: "bad request" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // spam bots fill the hidden field
  const email = String(b.email ?? "").trim().toLowerCase();
  const first_name = String(b.first_name ?? "").trim().slice(0, 60) || null;
  const last_name = String(b.last_name ?? "").trim().slice(0, 60) || null;
  const phone = String(b.phone ?? "").replace(/[^\d+()\-. ]/g, "").trim().slice(0, 30) || null;
  const path = PATHS.includes(String(b.path)) ? String(b.path) : "unsure";
  const experience = EXP.includes(String(b.experience)) ? String(b.experience) : "none";
  const page = String(b.page ?? "").slice(0, 200) || null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const db = createAdminClient();
  // Same email signing up again doesn't add duplicate rows.
  const { data: old } = await db.from("leads").select("id,phone").eq("email", email).limit(1);
  if (old && old.length) {
    // Fill in a phone or last name they didn't give before.
    const fill: Record<string, string> = {};
    if (phone && !old[0].phone) fill.phone = phone;
    if (last_name) fill.last_name = last_name;
    if (Object.keys(fill).length) await db.from("leads").update(fill).eq("id", old[0].id);
    return NextResponse.json({ ok: true });
  }
  let { error } = await db.from("leads").insert({ first_name, last_name, email, phone, path, experience, page });
  // Before setup/leads-last-name.sql is run there's no last_name column: keep the full name in first_name.
  if (error && /last_name/.test(error.message)) {
    ({ error } = await db.from("leads").insert({ first_name: [first_name, last_name].filter(Boolean).join(" ") || null, email, phone, path, experience, page }));
  }
  if (error) return NextResponse.json({ error: "save failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
