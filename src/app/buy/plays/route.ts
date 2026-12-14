import { NextResponse, type NextRequest } from "next/server";
import { getProfile } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { PACK } from "@/lib/plays";

// /buy/plays: $1 for 3 more games of Widowmaker Run.
export async function GET(request: NextRequest) {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  const me = await getProfile();
  if (!me) return NextResponse.redirect(new URL(`/login?next=${encodeURIComponent("/buy/plays")}`, site));
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.redirect(new URL("/?plays=soon#play", site));
  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: me.email,
    client_reference_id: me.id,
    metadata: { kind: "plays", user_id: me.id, plays: String(PACK.plays) },
    line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: PACK.cents, product_data: { name: `Widowmaker Run: ${PACK.plays} more games` } } }],
    success_url: `${site}/?plays=added#play`,
    cancel_url: `${site}/#play`,
  });
  return NextResponse.redirect(session.url!, 303);
}
