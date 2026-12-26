import { NextResponse, type NextRequest } from "next/server";
import { getProfile } from "@/lib/auth";
import { PRODUCTS, isProductId } from "@/lib/products";
import { stripe } from "@/lib/stripe";
import { coursePriceFor, getApplication, needsApproval } from "@/lib/apply";
import { createClient } from "@/lib/supabase/server";

// /buy/course and /buy/guide: make sure the buyer has an account, then send them to Stripe to pay.
export async function GET(request: NextRequest, ctx: RouteContext<"/buy/[product]">) {
  const { product } = await ctx.params;
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  if (!isProductId(product)) return NextResponse.redirect(new URL("/", site));

  const profile = await getProfile();
  if (!profile) return NextResponse.redirect(new URL(`/signup?next=/buy/${product}`, site));

  const supabase = await createClient();
  const { data: owned } = await supabase.from("purchases").select("id")
    .eq("user_id", profile.id).eq("product_id", product).is("revoked_at", null).limit(1);
  if (owned?.length) return NextResponse.redirect(new URL("/dashboard", site));

  // The course needs an approved application first.
  const app = product === "course" ? await getApplication(profile.id) : null;
  if (needsApproval(product, profile.role, app)) return NextResponse.redirect(new URL("/apply", site));

  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.redirect(new URL("/dashboard?pay=unavailable", site));
  const p = PRODUCTS[product];
  // Admin-only $1 test purchase (/buy/guide?test=1) to prove live payments + the webhook work end to end.
  const test = profile.role === "admin" && request.nextUrl.searchParams.get("test") === "1";
  const amount = test ? 100 : product === "course" ? coursePriceFor(app) : PRODUCTS[product].priceCents;
  const onSale = !test && amount < p.priceCents;
  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: profile.email,
    client_reference_id: profile.id,
    metadata: { user_id: profile.id, product_id: product },
    line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: amount, product_data: { name: test ? `${p.name} (TEST $1, admin only)` : onSale ? `${p.name} (Christmas price, locked in)` : p.name, description: p.blurb } } }],
    success_url: `${site}/dashboard?paid=${product}`,
    cancel_url: `${site}/`,
  });
  return NextResponse.redirect(session.url!, 303);
}
