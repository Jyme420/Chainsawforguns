import { NextResponse, type NextRequest } from "next/server";
import { getProfile } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { APP_PRICE_CENTS, ownsGame } from "@/lib/plays";

// /buy/game: $1 for the Widowmaker Run app (unlimited play, install on phone or computer).
export async function GET(request: NextRequest) {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  const me = await getProfile();
  if (!me) return NextResponse.redirect(new URL(`/signup?next=${encodeURIComponent("/buy/game")}`, site));
  if (me.role === "admin" || (await ownsGame(me.id).catch(() => false))) return NextResponse.redirect(new URL("/widowmaker", site));
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.redirect(new URL("/widowmaker?buy=soon", site));
  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: me.email,
    client_reference_id: me.id,
    metadata: { kind: "game_app", user_id: me.id },
    line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: APP_PRICE_CENTS, product_data: { name: "Widowmaker Run app", description: "Unlimited play. Install it on your phone or computer." } } }],
    success_url: `${site}/widowmaker?bought=1`,
    cancel_url: `${site}/widowmaker`,
  });
  return NextResponse.redirect(session.url!, 303);
}
