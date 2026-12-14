import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { ownsGame } from "@/lib/plays";

// Does the logged-in player own the Widowmaker Run app? (The admin always does.)
export async function GET() {
  const me = await getProfile();
  if (!me) return NextResponse.json({ loggedIn: false, owner: false }, { headers: { "cache-control": "no-store" } });
  let owner = me.role === "admin";
  if (!owner) { try { owner = await ownsGame(me.id); } catch {} }
  return NextResponse.json({ loggedIn: true, owner }, { headers: { "cache-control": "no-store" } });
}
