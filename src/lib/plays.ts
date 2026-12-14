import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

// Widowmaker Run: 1 free game, then $1 for every 3 more (Jyme's choice, 2026-12-14).
export const FREE_PLAYS = 1;
export const PACK = { plays: 3, cents: 100 };

export async function playsLeft(userId: string) {
  const { data } = await createAdminClient().from("game_credits").select("free_used,credits").eq("user_id", userId).maybeSingle();
  return { free: Math.max(0, FREE_PLAYS - (data?.free_used ?? 0)), credits: data?.credits ?? 0 };
}

/** Uses up one game. Returns false when the player is out of games. */
export async function usePlay(userId: string) {
  const db = createAdminClient();
  const { data } = await db.from("game_credits").select("free_used,credits").eq("user_id", userId).maybeSingle();
  const free_used = data?.free_used ?? 0, credits = data?.credits ?? 0;
  if (free_used < FREE_PLAYS) {
    await db.from("game_credits").upsert({ user_id: userId, free_used: free_used + 1, credits, updated_at: new Date().toISOString() });
    return true;
  }
  if (credits > 0) {
    await db.from("game_credits").update({ credits: credits - 1, updated_at: new Date().toISOString() }).eq("user_id", userId).eq("credits", credits);
    return true;
  }
  return false;
}

/** Adds games after a Stripe payment. Each Stripe session counts once. */
export async function addPlays(userId: string, sessionId: string, plays: number, cents: number) {
  const db = createAdminClient();
  const { error } = await db.from("game_credit_purchases").insert({ stripe_session_id: sessionId, user_id: userId, plays, amount_cents: cents });
  if (error) return error.code === "23505"; // already counted
  const { data } = await db.from("game_credits").select("free_used,credits").eq("user_id", userId).maybeSingle();
  await db.from("game_credits").upsert({ user_id: userId, free_used: data?.free_used ?? FREE_PLAYS, credits: (data?.credits ?? 0) + plays, updated_at: new Date().toISOString() });
  return true;
}

export const APP_PRICE_CENTS = 500;

/** Bought the $1 Widowmaker Run app: unlimited play everywhere. */
export async function ownsGame(userId: string) {
  const { data } = await createAdminClient().from("game_owners").select("user_id").eq("user_id", userId).maybeSingle();
  return !!data;
}

export async function addGameOwner(userId: string, sessionId: string, cents: number) {
  const { error } = await createAdminClient().from("game_owners").upsert({ user_id: userId, stripe_session_id: sessionId, amount_cents: cents }, { onConflict: "user_id", ignoreDuplicates: true });
  return !error;
}
