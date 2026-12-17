"use server";
import { LEADS_ENABLED } from "@/lib/portal";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireStudent, sameArea, US_STATES } from "@/lib/portal";

// Every action checks the student again: these can be called directly, not only from the pages.

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);

/** One-time upload links for photos (the browser shrinks them first). Paths always start with the student's id. */
export async function portalUploadUrls(count: number) {
  const me = await requireStudent();
  const n = Math.max(1, Math.min(8, Math.floor(count)));
  const db = createAdminClient();
  const out: { path: string; token: string }[] = [];
  for (let i = 0; i < n; i++) {
    const { data, error } = await db.storage.from("portal").createSignedUploadUrl(`${me.id}/${crypto.randomUUID()}.jpg`);
    if (error || !data) throw new Error("Could not start the upload");
    out.push({ path: data.path, token: data.token });
  }
  return out;
}

export async function saveArea(fd: FormData) {
  const me = await requireStudent();
  const country = clean(fd.get("country"), 2).toUpperCase() || "US";
  let state = clean(fd.get("state"), 40);
  if (country === "US") { state = state.toUpperCase(); if (!US_STATES.includes(state)) return; }
  if (!state) return;
  await createAdminClient().from("profiles").update({ city: clean(fd.get("city"), 60) || null, state, country, zip: clean(fd.get("zip"), 12) || null }).eq("id", me.id);
  revalidatePath("/leads");
}

const DURATIONS: Record<string, number> = { "24": 24, "48": 48, "72": 72, "168": 168 };

export async function createLead(input: { title: string; description: string; jobType: string; address: string; city: string; zip: string; contact: string; minBid: number; hours: string; photos: string[] }) {
  if (!LEADS_ENABLED) throw new Error("The lead board is coming soon.");
  const me = await requireStudent();
  if (!me.state || !me.country) throw new Error("Set your area first");
  const photos = (input.photos ?? []).filter((p) => typeof p === "string" && p.startsWith(`${me.id}/`)).slice(0, 8);
  if (!photos.length) throw new Error("Add at least one photo of the tree or limbs");
  const title = clean(input.title, 80), description = clean(input.description, 2000), address = clean(input.address, 200), city = clean(input.city, 60);
  if (title.length < 3 || description.length < 10 || !address || !city) throw new Error("Fill in every required field");
  const hours = DURATIONS[input.hours] ?? 48;
  const min = Math.max(0, Math.min(100000, Math.round(Number(input.minBid) || 0)));
  const db = createAdminClient();
  const { data, error } = await db.from("job_leads").insert({
    seller_id: me.id, title, description, address, city, zip: clean(input.zip, 12) || null, contact: clean(input.contact, 200) || null,
    job_type: ["removal", "trim", "deadwood", "storm", "stump", "other"].includes(input.jobType) ? input.jobType : "other",
    state: me.state, country: me.country, min_bid_cents: min * 100, ends_at: new Date(Date.now() + hours * 36e5).toISOString(),
  }).select("id").single();
  if (error || !data) throw new Error("Could not save the lead");
  await db.from("job_lead_photos").insert(photos.map((path) => ({ lead_id: data.id, path })));
  revalidatePath("/leads");
  return data.id as number;
}

export async function placeBid(fd: FormData) {
  if (!LEADS_ENABLED) throw new Error("The lead board is coming soon.");
  const me = await requireStudent();
  const id = Number(fd.get("lead_id"));
  const dollars = Math.round(Number(fd.get("amount")));
  const back = `/leads/${id}`;
  if (!Number.isInteger(id) || !Number.isFinite(dollars)) redirect(back);
  const db = createAdminClient();
  const { data: lead } = await db.from("job_leads").select("seller_id,state,country,status,ends_at,min_bid_cents").eq("id", id).maybeSingle();
  if (!lead || lead.status !== "open" || Date.parse(lead.ends_at) <= Date.now()) redirect(`${back}?bid=closed`);
  if (lead.seller_id === me.id) redirect(`${back}?bid=own`);
  if (!sameArea(me, lead)) redirect(`${back}?bid=area`);
  const { data: top } = await db.from("job_bids").select("amount_cents").eq("lead_id", id).order("amount_cents", { ascending: false }).limit(1);
  const floor = Math.max(lead.min_bid_cents, 100, top?.[0] ? top[0].amount_cents + 100 : 0);
  if (dollars * 100 < floor) redirect(`${back}?bid=low`);
  await db.from("job_bids").insert({ lead_id: id, bidder_id: me.id, amount_cents: dollars * 100 });
  revalidatePath(back);
  redirect(`${back}?bid=ok`);
}

export async function cancelLead(fd: FormData) {
  if (!LEADS_ENABLED) throw new Error("The lead board is coming soon.");
  const me = await requireStudent();
  const id = Number(fd.get("lead_id"));
  const db = createAdminClient();
  const { data: lead } = await db.from("job_leads").select("seller_id,status").eq("id", id).maybeSingle();
  if (!lead || lead.status !== "open") return;
  const { count } = await db.from("job_bids").select("id", { count: "exact", head: true }).eq("lead_id", id);
  // Sellers can pull a lead until someone bids; the admin can always remove one.
  if (!(me.role === "admin" || (lead.seller_id === me.id && !count))) return;
  await db.from("job_leads").update({ status: "cancelled" }).eq("id", id);
  revalidatePath("/leads");
  redirect("/leads");
}

export async function createPost(input: { body: string; photo?: string | null }) {
  const me = await requireStudent();
  const body = String(input.body ?? "").trim().slice(0, 500);
  if (!body) throw new Error("Write something first");
  const photo = input.photo && input.photo.startsWith(`${me.id}/`) ? input.photo : null;
  const db = createAdminClient();
  // Light spam guard: at most 20 posts a day.
  const { count } = await db.from("community_posts").select("id", { count: "exact", head: true }).eq("author_id", me.id).gte("created_at", new Date(Date.now() - 864e5).toISOString());
  if ((count ?? 0) >= 20) throw new Error("That's a lot of posts today. Try again tomorrow.");
  await db.from("community_posts").insert({ author_id: me.id, body, photo_path: photo });
  revalidatePath("/community");
}

export async function addComment(fd: FormData) {
  const me = await requireStudent();
  const postId = Number(fd.get("post_id"));
  const body = String(fd.get("body") ?? "").trim().slice(0, 1000);
  if (!Number.isInteger(postId) || !body) return;
  await createAdminClient().from("community_comments").insert({ post_id: postId, author_id: me.id, body });
  revalidatePath("/community");
}

/** Like or unlike a community post (Twitter-style heart). */
export async function toggleLike(fd: FormData) {
  const me = await requireStudent();
  const postId = Number(fd.get("post_id"));
  if (!Number.isInteger(postId)) return;
  const db = createAdminClient();
  const { data } = await db.from("community_likes").select("post_id").eq("post_id", postId).eq("user_id", me.id).maybeSingle();
  if (data) await db.from("community_likes").delete().eq("post_id", postId).eq("user_id", me.id);
  else await db.from("community_likes").insert({ post_id: postId, user_id: me.id });
  revalidatePath("/community");
}

export async function deletePost(fd: FormData) {
  const me = await requireStudent();
  const id = Number(fd.get("id"));
  const kind = fd.get("kind") === "comment" ? "community_comments" : "community_posts";
  const db = createAdminClient();
  const { data } = await db.from(kind).select("author_id").eq("id", id).maybeSingle();
  if (!data || (data.author_id !== me.id && me.role !== "admin")) return;
  await db.from(kind).delete().eq("id", id);
  revalidatePath("/community");
  revalidatePath("/admin");
}

/** If the winner hasn't paid in time, the seller (or admin) passes the lead to the next highest bidder. */
export async function passToNextBidder(fd: FormData) {
  if (!LEADS_ENABLED) throw new Error("The lead board is coming soon.");
  const me = await requireStudent();
  const id = Number(fd.get("lead_id"));
  const db = createAdminClient();
  const { data: lead } = await db.from("job_leads").select("seller_id,status,winner_id,paid_at,pay_by").eq("id", id).maybeSingle();
  if (!lead || lead.status !== "won" || lead.paid_at || !lead.winner_id) return;
  if (!(me.role === "admin" || (lead.seller_id === me.id && lead.pay_by && Date.parse(lead.pay_by) < Date.now()))) return;
  // The winner who didn't pay loses their bids on this lead.
  await db.from("job_bids").delete().eq("lead_id", id).eq("bidder_id", lead.winner_id);
  const { data: top } = await db.from("job_bids").select("bidder_id,amount_cents").eq("lead_id", id)
    .order("amount_cents", { ascending: false }).order("created_at").limit(1);
  const next = top?.[0];
  await db.from("job_leads").update(next
    ? { winner_id: next.bidder_id, winning_bid_cents: next.amount_cents, pay_by: new Date(Date.now() + 48 * 36e5).toISOString() }
    : { status: "no_bids", winner_id: null, winning_bid_cents: null, pay_by: null }).eq("id", id);
  revalidatePath(`/leads/${id}`);
}
