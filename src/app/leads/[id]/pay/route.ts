import { LEADS_ENABLED } from "@/lib/portal";
import { NextResponse, type NextRequest } from "next/server";
import { requireStudent } from "@/lib/portal";
import { createAdminClient } from "@/lib/supabase/admin";
import { stripe } from "@/lib/stripe";
import { feeFor } from "@/lib/leadpay";

// /leads/123/pay: the winning bidder pays for the lead through Stripe Checkout.
export async function GET(request: NextRequest, ctx: RouteContext<"/leads/[id]/pay">) {
  if (!LEADS_ENABLED) return Response.redirect(new URL("/leads", process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin), 303);
  const me = await requireStudent();
  const id = Number((await ctx.params).id);
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  const back = new URL(`/leads/${id}`, site);
  const { data: lead } = await createAdminClient().from("job_leads").select("id,title,status,winner_id,winning_bid_cents,paid_at").eq("id", id).maybeSingle();
  if (!lead || lead.status !== "won" || lead.winner_id !== me.id || lead.paid_at || !lead.winning_bid_cents) return NextResponse.redirect(back);
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.redirect(new URL(`/leads/${id}?pay=unavailable`, site));
  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: me.email,
    client_reference_id: me.id,
    metadata: { kind: "lead", lead_id: String(id), user_id: me.id, fee_cents: String(feeFor(lead.winning_bid_cents)) },
    payment_intent_data: { transfer_group: `lead-${id}`, metadata: { kind: "lead", lead_id: String(id) } },
    line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: lead.winning_bid_cents, product_data: { name: `Job lead: ${lead.title}`.slice(0, 120), description: "Trees Into Cashflow lead board. The full address and contact unlock after payment." } } }],
    success_url: `${site}/leads/${id}?paid=1`,
    cancel_url: `${site}/leads/${id}`,
  });
  return NextResponse.redirect(session.url!, 303);
}
