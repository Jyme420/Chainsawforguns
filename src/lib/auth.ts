import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";

export type Profile = { id: string; email: string; full_name: string | null; role: "student" | "admin" };

/** The logged-in user's profile, or null. getUser() checks the token with Supabase, so it can't be faked. */
export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("profiles").select("id,email,full_name,role").eq("id", user.id).single();
  return (data as Profile) ?? null;
}

export async function requireUser(next = "/dashboard"): Promise<Profile> {
  const p = await getProfile();
  if (!p) {
    // Logged in but no readable profile (database not set up yet): say so instead of looping back to the login page.
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    redirect(user ? "/login?error=profile" : `/login?next=${encodeURIComponent(next)}`);
  }
  return p;
}

export async function requireAdmin(): Promise<Profile> {
  const p = await requireUser("/admin");
  if (p.role !== "admin") redirect("/dashboard");
  return p;
}

/** Only allow same-site relative redirects after login. */
export function safeNext(v: unknown, fallback = "/dashboard") {
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") ? v : fallback;
}
