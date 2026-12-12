import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";
import { stripe, stripeCrypto } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { isProductId } from "@/lib/products";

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
  return NextResponse.json({ received: true });
}
