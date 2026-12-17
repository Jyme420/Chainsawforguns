import { LEADS_ENABLED } from "@/lib/portal";
import { NextResponse, type NextRequest } from "next/server";
import { requireStudent } from "@/lib/portal";
import { payoutSeller } from "@/lib/leadpay";

// Stripe sends sellers back here after payout setup; pay them anything they're already owed.
export async function GET(request: NextRequest) {
  if (!LEADS_ENABLED) return Response.redirect(new URL("/leads", process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin), 303);
  const me = await requireStudent();
  try { await payoutSeller(me.id); } catch (e) { console.error(e); }
  return NextResponse.redirect(new URL("/leads?payouts=1", process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin));
}
