import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Hat demand test: "Buy now" posts stage 'tried'; the out-of-stock box posts stage 'email'. Nothing is charged.
const STYLES = ["cattleman", "gambler", "pinch", "openroad"];
const COLORS = ["silverbelly", "black", "chocolate", "sand", "granite"];
const BANDS = ["ribbon", "leather", "rope"];
const SIZES = ["6 7/8", "7", "7 1/8", "7 1/4", "7 3/8", "7 1/2", "7 5/8"];

export async function POST(request: NextRequest) {
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return NextResponse.json({ error: "bad request" }, { status: 400 }); }
  const stage = b.stage === "tried" ? "tried" : "email";
  const email = stage === "email" ? String(b.email ?? "").trim().toLowerCase() : null;
  const qty = Number(b.qty);
  if ((email !== null && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200))
    || !STYLES.includes(String(b.style)) || !COLORS.includes(String(b.color))
    || !BANDS.includes(String(b.band)) || !SIZES.includes(String(b.size))
    || !Number.isInteger(qty) || qty < 1 || qty > 20) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const db = createAdminClient();
  if (email) {
    // Light spam guard: one email can log at most 10 requests a day.
    const since = new Date(Date.now() - 864e5).toISOString();
    const { count } = await db.from("hat_interest").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", since);
    if ((count ?? 0) >= 10) return NextResponse.json({ ok: true });
  }
  const { error } = await db.from("hat_interest").insert({ stage, email, style: b.style, color: b.color, band: b.band, size: b.size, qty });
  if (error) return NextResponse.json({ error: "save failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
