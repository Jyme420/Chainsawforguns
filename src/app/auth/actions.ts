"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";

export type FormState = { error?: string; message?: string } | undefined;
const site = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(fd.get("email") ?? "").trim(),
    password: String(fd.get("password") ?? ""),
  });
  if (error) return { error: "That email and password don't match. Try again or reset your password." };
  redirect(safeNext(fd.get("next")));
}

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  const fullName = String(fd.get("full_name") ?? "").trim();
  if (fd.get("agree") !== "on") return { error: "Please read and agree to the safety disclaimer." };
  if (password.length < 8) return { error: "Use a password with at least 8 characters." };
  const next = safeNext(fd.get("next"));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, agreed_disclaimer: "true" },
      emailRedirectTo: `${site()}/auth/confirm?next=${encodeURIComponent(next)}`,
    },
  });
  if (error) return { error: error.message };
  if (data.session) redirect(next); // email confirmation turned off in Supabase
  return { message: "Check your email and click the link to finish signing up." };
}

export async function sendReset(_: FormState, fd: FormData): Promise<FormState> {
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(String(fd.get("email") ?? "").trim(), {
    redirectTo: `${site()}/auth/confirm?next=/reset-password`,
  });
  // Same answer whether or not the email exists, so nobody can fish for accounts.
  return { message: "If that email has an account, a reset link is on its way." };
}

export async function updatePassword(_: FormState, fd: FormData): Promise<FormState> {
  const password = String(fd.get("password") ?? "");
  if (password.length < 8) return { error: "Use a password with at least 8 characters." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "That link expired. Ask for a new reset email." };
  redirect("/dashboard");
}
