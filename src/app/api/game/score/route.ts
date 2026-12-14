import { NextResponse, type NextRequest } from "next/server";
import { getProfile } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { myStanding } from "@/lib/game";

// The game posts a finished score here. Only logged-in players are saved; only a new best changes the board.
// Scores come from the browser, so this can't stop a determined cheater; it caps impossible numbers and slows spam.
const MAX = 1_000_000;

export async function POST(request: NextRequest) {
  const me = await getProfile();
  if (!me) return NextResponse.json({ saved: false, loggedIn: false });
  let b: Record<string, unknown>;
  try { b = await request.json(); } catch { return NextResponse.json({ error: "bad request" }, { status: 400 }); }
  const score = Number(b.score);
  if (!Number.isInteger(score) || score < 0 || score > MAX || score % 10 !== 0) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const db = createAdminClient();
  const { data: cur } = await db.from("game_scores").select("best,plays,updated_at").eq("user_id", me.id).maybeSingle();
  if (cur && Date.now() - Date.parse(cur.updated_at) < 5000) return NextResponse.json({ saved: false, slow: true });
  const best = Math.max(cur?.best ?? 0, score);
  const { error } = await db.from("game_scores").upsert({ user_id: me.id, best, plays: (cur?.plays ?? 0) + 1, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: "save failed" }, { status: 500 });
  return NextResponse.json({ saved: true, loggedIn: true, newBest: score > (cur?.best ?? 0), ...(await myStanding(me.id)) });
}
