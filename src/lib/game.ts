import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

export type Row = { user_id: string; best: number; profiles: { display_name: string | null; full_name: string | null; avatar_url: string | null; role: string } | null };
export type Entry = { rank: number; name: string; avatar: string | null; score: number; instructor: boolean; me: boolean };

/** Name shown on the board: chosen display name, else first name + last initial. Never the email. */
export function playerName(p: Row["profiles"]) {
  if (p?.display_name?.trim()) return p.display_name.trim().slice(0, 24);
  const parts = (p?.full_name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "Climber";
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0];
}

export async function leaderboard(meId: string | null, limit = 20) {
  const db = createAdminClient();
  const { data } = await db.from("game_scores")
    .select("user_id,best,profiles(display_name,full_name,avatar_url,role)")
    .gt("best", 0).order("best", { ascending: false }).order("updated_at").limit(limit);
  const rows = (data ?? []) as unknown as Row[];
  const top: Entry[] = rows.map((r, i) => ({
    rank: i + 1, name: playerName(r.profiles), avatar: r.profiles?.avatar_url ?? null, score: r.best,
    instructor: r.profiles?.role === "admin", me: r.user_id === meId,
  }));
  return top;
}

export async function myStanding(meId: string) {
  const db = createAdminClient();
  const { data } = await db.from("game_scores").select("best").eq("user_id", meId).maybeSingle();
  const best = data?.best ?? 0;
  if (!best) return { best: 0, rank: null as number | null };
  const { count } = await db.from("game_scores").select("user_id", { count: "exact", head: true }).gt("best", best);
  return { best, rank: (count ?? 0) + 1 };
}

/** The instructor's score, shown to visitors who aren't logged in as the score to beat. */
export async function scoreToBeat() {
  const db = createAdminClient();
  const { data } = await db.from("game_scores")
    .select("user_id,best,profiles!inner(display_name,full_name,avatar_url,role)")
    .eq("profiles.role", "admin").order("best", { ascending: false }).limit(1);
  const r = ((data ?? []) as unknown as Row[])[0];
  return r ? { name: playerName(r.profiles), avatar: r.profiles?.avatar_url ?? null, score: r.best } : null;
}
