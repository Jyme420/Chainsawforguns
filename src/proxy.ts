import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Keeps the Supabase login fresh on every request, and sends logged-out visitors
// away from members-only pages. Real permission checks happen again on each page.
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error("Supabase settings missing: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel, then redeploy.");
    return response;
  }
  const supabase = createServerClient(
    url,
    key,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );
  let user = null;
  try {
    ({ data: { user } } = await supabase.auth.getUser());
  } catch (e) {
    console.error("Could not reach Supabase", e); // never take the whole site down over this
  }
  const path = request.nextUrl.pathname;
  if (!user && (path.startsWith("/dashboard") || path.startsWith("/admin") || path.startsWith("/learn") || path.startsWith("/leads") || path.startsWith("/community"))) {
    const dest = request.nextUrl.clone();
    dest.pathname = "/login";
    dest.search = `?next=${encodeURIComponent(path)}`;
    return NextResponse.redirect(dest);
  }
  return response;
}

export const config = {
  // Only pages that use logins. The landing page never goes through here, so it stays up no matter what.
  matcher: ["/dashboard/:path*", "/admin/:path*", "/learn/:path*", "/leads/:path*", "/community/:path*", "/apply", "/login", "/signup", "/reset-password", "/buy/:path*"],
};
