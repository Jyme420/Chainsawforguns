import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { leaderboard, myStanding, scoreToBeat } from "@/lib/game";

// Widowmaker Run board. Visitors see only the instructor's score to beat; logged-in students see everyone.
export async function GET() {
  const headers = { "cache-control": "private, no-store" };
  try {
    const me = await getProfile();
    if (!me) return NextResponse.json({ loggedIn: false, toBeat: await scoreToBeat() }, { headers });
    const [top, standing] = await Promise.all([leaderboard(me.id), myStanding(me.id)]);
    return NextResponse.json({ loggedIn: true, top, me: standing }, { headers });
  } catch {
    return NextResponse.json({ loggedIn: false, toBeat: null }, { headers });
  }
}
