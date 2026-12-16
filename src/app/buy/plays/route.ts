import { NextResponse, type NextRequest } from "next/server";

// The game is free (Jyme, 2026-12-16). Old /buy/plays links go back to the game.
export function GET(request: NextRequest) {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  return NextResponse.redirect(new URL("/#play", site));
}
