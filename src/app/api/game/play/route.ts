import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { ownsGame, playsLeft, usePlay, PACK } from "@/lib/plays";

// The game asks here before each logged-in game. The admin always plays free.
export async function POST() {
  const me = await getProfile();
  if (!me) return NextResponse.json({ loggedIn: false });
  if (me.role === "admin") return NextResponse.json({ loggedIn: true, ok: true, unlimited: true });
  try {
    if (await ownsGame(me.id)) return NextResponse.json({ loggedIn: true, ok: true, unlimited: true });
    const ok = await usePlay(me.id);
    const left = await playsLeft(me.id);
    return NextResponse.json({ loggedIn: true, ok, ...left, pack: PACK, payOn: !!process.env.STRIPE_SECRET_KEY });
  } catch {
    return NextResponse.json({ loggedIn: true, ok: true }); // never block play because of a hiccup
  }
}
