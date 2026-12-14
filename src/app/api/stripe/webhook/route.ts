import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";
import { stripe, stripeCrypto } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { isProductId } from "@/lib/products";
import { payoutLead, payoutSeller } from "@/lib/leadpay";
import { addGameOwner, addPlays } from "@/lib/plays";

// Stripe calls this after a payment. This, not the success page, is what unlocks the course,
// because only Stripe can sign these messages.
export async function POST(request: NextRequest) {
  const sig = request.headers.get("stripe-signature");
  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = await stripe().webhooks.constructEventAsync(body, sig ?? "", process.env.STRIPE_WEBHOOK_SECRET!, undefined, stripeCrypto);
  } catch {
    return NextResponse.json({ error: "bad signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object as Stripe.Checkout.Session;
    if (s.metadata?.kind === "game_app") {
      if (s.payment_status === "paid" && s.metadata.user_id) {
        if (!(await addGameOwner(s.metadata.user_id, s.id, s.amount_total ?? 0))) return NextResponse.json({ error: "save failed" }, { status: 500 });
      }
      return NextResponse.json({ received: true });
    }
    if (s.metadata?.kind === "plays") {
      if (s.payment_status === "paid" && s.metadata.user_id) {
        const ok = await addPlays(s.metadata.user_id, s.id, Number(s.metadata.plays) || 3, s.amount_total ?? 0);
        if (!ok) return NextResponse.json({ error: "save failed" }, { status: 500 });
      }
      return NextResponse.json({ received: true });
    }
    if (s.metadata?.kind === "lead") {
      // A won job lead was paid for: unlock it for the winner and pay the seller.
      const leadId = Number(s.metadata.lead_id);
      if (s.payment_status === "paid" && Number.isInteger(leadId) && typeof s.payment_intent === "string") {
        const pi = await stripe().paymentIntents.retrieve(s.payment_intent);
        const charge = typeof pi.latest_charge === "string" ? pi.latest_charge : pi.latest_charge?.id ?? null;
        const { error } = await createAdminClient().from("job_leads").update({
          paid_at: new Date().toISOString(), stripe_session_id: s.id, charge_id: charge, fee_cents: Number(s.metadata.fee_cents) || 0,
        }).eq("id", leadId).eq("winner_id", s.metadata.user_id ?? "").is("paid_at", null);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        try { await payoutLead(leadId); } catch (e) { console.error("payout later", e); }
      }
      return NextResponse.json({ received: true });
    }
    const userId = s.metadata?.user_id;
    const productId = s.metadata?.product_id ?? "";
    if (s.payment_status === "paid" && userId && isProductId(productId)) {
      const { error } = await createAdminClient().from("purchases").upsert(
        { user_id: userId, product_id: productId, amount_cents: s.amount_total ?? 0, source: "stripe", stripe_session_id: s.id },
        { onConflict: "stripe_session_id", ignoreDuplicates: true },
      );
      if (error) return NextResponse.json({ error: error.message }, { status: 500 }); // Stripe retries
    }
  }
  if (event.type === "account.updated") {
    // A seller finished payout setup: send what they're owed.
    const a = event.data.object as Stripe.Account;
    const uid = a.metadata?.user_id;
    if (uid && a.capabilities?.transfers === "active") { try { await payoutSeller(uid); } catch (e) { console.error(e); } }
  }
  return NextResponse.json({ received: true });
}
