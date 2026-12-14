import { NextResponse, type NextRequest } from "next/server";
import { requireStudent } from "@/lib/portal";
import { payoutSeller } from "@/lib/leadpay";

// Stripe sends sellers back here after payout setup; pay them anything they're already owed.
export async function GET(request: NextRequest) {
  const me = await requireStudent();
  try { await payoutSeller(me.id); } catch (e) { console.error(e); }
  return NextResponse.redirect(new URL("/leads?payouts=1", process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin));
}
