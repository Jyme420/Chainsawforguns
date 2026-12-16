import { NextResponse, type NextRequest } from "next/server";

// The Widowmaker Run app is free (Jyme, 2026-12-16). Old /buy/game links just open the app.
export function GET(request: NextRequest) {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  return NextResponse.redirect(new URL("/widowmaker", site));
}
