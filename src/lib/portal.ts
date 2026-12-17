import "server-only";
import { redirect } from "next/navigation";
import { requireUser, type Profile } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { playerName } from "@/lib/game";
import { PAY_HOURS } from "@/lib/leadpay";

/** Lead board is a "coming soon" preview for now (Jyme, 2026-12-17). Set to true to switch posting and bidding on. */
export const LEADS_ENABLED = false;

// Student portal helpers: who counts as a student, where they are, and how lead auctions close.

export type Student = Profile & { display_name: string | null; avatar_url: string | null; city: string | null; state: string | null; country: string | null; zip: string | null };

export const JOB_TYPES: Record<string, string> = { removal: "Tree removal", trim: "Trimming", deadwood: "Deadwood / hanging limbs", storm: "Storm damage", stump: "Stump grinding", other: "Other" };

export const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

/** Logged in and owns the course or guide (or is the admin). Everyone else goes to the dashboard. */
export async function requireStudent(): Promise<Student> {
  const me = await requireUser();
  const db = createAdminClient();
  const [{ data: p }, { count }] = await Promise.all([
    db.from("profiles").select("display_name,avatar_url,city,state,country,zip").eq("id", me.id).maybeSingle(),
    db.from("purchases").select("id", { count: "exact", head: true }).eq("user_id", me.id).is("revoked_at", null),
  ]);
  if (me.role !== "admin" && !count) redirect("/dashboard?portal=locked");
  return { ...me, display_name: null, avatar_url: null, city: null, state: null, country: null, zip: null, ...(p ?? {}) };
}

export const hasArea = (s: Pick<Student, "state" | "country">) => !!(s.state && s.country);
export const area = (s: { city?: string | null; state?: string | null; country?: string | null }) =>
  [s.city, s.state, s.country === "US" ? null : s.country].filter(Boolean).join(", ");
/** Local means same state and same country. */
export const sameArea = (a: { state: string | null; country: string | null }, b: { state: string | null; country: string | null }) =>
  !!a.state && !!a.country && a.state.toUpperCase() === b.state?.toUpperCase() && a.country.toUpperCase() === b.country?.toUpperCase();

export const nameOf = (p: Parameters<typeof playerName>[0]) => playerName(p);

/** Closes any lead whose time is up: the highest bid wins. Runs whenever leads are viewed, so no timer is needed. */
export async function closeEndedLeads() {
  const db = createAdminClient();
  const { data: ended } = await db.from("job_leads").select("id").eq("status", "open").lte("ends_at", new Date().toISOString()).limit(50);
  for (const { id } of ended ?? []) {
    const { data: top } = await db.from("job_bids").select("bidder_id,amount_cents").eq("lead_id", id)
      .order("amount_cents", { ascending: false }).order("created_at").limit(1);
    const win = top?.[0];
    await db.from("job_leads").update(win ? { status: "won", winner_id: win.bidder_id, winning_bid_cents: win.amount_cents, pay_by: new Date(Date.now() + PAY_HOURS * 36e5).toISOString() } : { status: "no_bids" })
      .eq("id", id).eq("status", "open");
  }
}

/** Short-lived links to private portal photos. */
export async function photoUrls(paths: string[]) {
  if (!paths.length) return {} as Record<string, string>;
  const { data } = await createAdminClient().storage.from("portal").createSignedUrls(paths, 60 * 60);
  const out: Record<string, string> = {};
  (data ?? []).forEach((d) => { if (d.path && d.signedUrl) out[d.path] = d.signedUrl; });
  return out;
}

export const timeLeft = (iso: string) => {
  const ms = Date.parse(iso) - Date.now();
  if (ms <= 0) return "Ended";
  const h = Math.floor(ms / 36e5), m = Math.floor((ms % 36e5) / 6e4);
  return h >= 48 ? `${Math.floor(h / 24)} days left` : h >= 1 ? `${h}h ${m}m left` : `${m} min left`;
};
