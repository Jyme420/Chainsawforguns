import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// "Need help?" popup (public/support.js) posts here. Messages show on /admin.
const TOPICS = ["course", "login", "payment", "hats", "other"];

export async function POST(request: NextRequest) {
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return NextResponse.json({ error: "bad request" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // spam bots fill the hidden field
  const email = String(b.email ?? "").trim().toLowerCase();
  const name = String(b.name ?? "").trim().slice(0, 100) || null;
  const message = String(b.message ?? "").trim();
  const topic = TOPICS.includes(String(b.topic)) ? String(b.topic) : "other";
  const page = String(b.page ?? "").slice(0, 200) || null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || !message || message.length > 4000) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const db = createAdminClient();
  // Light spam guard: one email can send at most 5 messages a day.
  const since = new Date(Date.now() - 864e5).toISOString();
  const { count } = await db.from("support_messages").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", since);
  if ((count ?? 0) >= 5) return NextResponse.json({ ok: true });
  const { error } = await db.from("support_messages").insert({ name, email, topic, message, page });
  if (error) return NextResponse.json({ error: "save failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
