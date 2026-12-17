import { LEADS_ENABLED } from "@/lib/portal";
import { NextResponse, type NextRequest } from "next/server";
import { requireStudent } from "@/lib/portal";
import { createAdminClient } from "@/lib/supabase/admin";
import { stripe } from "@/lib/stripe";

// /leads/payouts: sends a seller to Stripe to set up where their lead money is paid (Stripe Connect Express).
export async function GET(request: NextRequest) {
  if (!LEADS_ENABLED) return Response.redirect(new URL("/leads", process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin), 303);
  const me = await requireStudent();
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.redirect(new URL("/leads?payouts=unavailable", site));
  const db = createAdminClient();
  const { data: p } = await db.from("profiles").select("stripe_account_id").eq("id", me.id).maybeSingle();
  let acct = p?.stripe_account_id as string | null;
  if (!acct) {
    const a = await stripe().accounts.create({
      type: "express", email: me.email, country: me.country === "US" || !me.country ? "US" : me.country,
      capabilities: { transfers: { requested: true } }, metadata: { user_id: me.id },
    });
    acct = a.id;
    await db.from("profiles").update({ stripe_account_id: acct }).eq("id", me.id);
  }
  const link = await stripe().accountLinks.create({
    account: acct, type: "account_onboarding",
    refresh_url: `${site}/leads/payouts`, return_url: `${site}/leads/payouts/return`,
  });
  return NextResponse.redirect(link.url, 303);
}
