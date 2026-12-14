import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

// Admin only: who is on the site right now, and today's visitors.
export async function GET() {
  const me = await getProfile();
  if (me?.role !== "admin") return NextResponse.json({ error: "admin only" }, { status: 403 });
  const db = createAdminClient();
  const liveSince = new Date(Date.now() - 2.5 * 6e4).toISOString();
  const daySince = new Date(Date.now() - 864e5).toISOString();
  const [{ data: live }, { count: today }] = await Promise.all([
    db.from("live_sessions").select("path,city,region,country,lat,lon").gte("last_seen", liveSince).limit(1000),
    db.from("live_sessions").select("sid", { count: "exact", head: true }).gte("first_seen", daySince),
  ]);
  return NextResponse.json({ live: live ?? [], today: today ?? 0 }, { headers: { "cache-control": "no-store" } });
}
