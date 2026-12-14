"use client";
import { useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

// Keeps a student's login fresh. Supabase logins expire after an hour; the browser
// client renews them quietly and saves the new login cookie, then we reload the page
// data so the server sees it. (On Cloudflare there is no proxy doing this per request.)
export function SessionKeeper() {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    const sb = createBrowserClient(url, key);
    sb.auth.getSession().then(({ data }) => {
      // Sent to the login page only because the login had expired? Go back where they were.
      if (data.session && path === "/login" && !params.get("error")) {
        const next = params.get("next");
        router.replace(next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard");
      }
    });
    const { data: sub } = sb.auth.onAuthStateChange((event) => {
      if (event === "TOKEN_REFRESHED") router.refresh();
    });
    return () => sub.subscription.unsubscribe();
  }, [router, path, params]);
  return null;
}
