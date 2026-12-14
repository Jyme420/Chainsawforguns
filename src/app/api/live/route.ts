import { NextResponse, type NextRequest } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { createAdminClient } from "@/lib/supabase/admin";

// public/live.js pings this about once a minute while a page is open, for the admin's "live now" map.
// Location is Cloudflare's city-level guess; no IP address is stored.
export async function POST(request: NextRequest) {
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return new NextResponse(null, { status: 204 }); }
  const sid = String(b.sid ?? "");
  if (!/^[a-z0-9]{12,40}$/i.test(sid)) return new NextResponse(null, { status: 204 });
  const ua = request.headers.get("user-agent") ?? "";
  if (/bot|crawl|spider|preview|facebookexternalhit|slurp/i.test(ua)) return new NextResponse(null, { status: 204 });
  let cf: Record<string, unknown> = {};
  try { cf = ((getCloudflareContext().cf ?? {}) as Record<string, unknown>); } catch {}
  const num = (v: unknown) => (v == null || v === "" || isNaN(Number(v)) ? null : Number(v));
  try {
    const db = createAdminClient();
    await db.from("live_sessions").upsert({
      sid, path: String(b.path ?? "").slice(0, 200) || null, last_seen: new Date().toISOString(),
      city: (cf.city as string) ?? null, region: (cf.regionCode as string) ?? (cf.region as string) ?? null, country: (cf.country as string) ?? null,
      lat: num(cf.latitude), lon: num(cf.longitude),
    });
    // Tidy up: keep two days of history.
    if (Math.random() < 0.02) await db.from("live_sessions").delete().lt("last_seen", new Date(Date.now() - 2 * 864e5).toISOString());
  } catch {}
  return new NextResponse(null, { status: 204 });
}
