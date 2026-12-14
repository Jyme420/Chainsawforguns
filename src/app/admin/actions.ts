"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { isProductId } from "@/lib/products";

// Every action re-checks that the caller is the admin: these can be called directly, not just from the page.

export async function grantAccess(fd: FormData) {
  await requireAdmin();
  const userId = String(fd.get("user_id"));
  const product = String(fd.get("product_id"));
  if (!isProductId(product)) return;
  await createAdminClient().from("purchases").insert({ user_id: userId, product_id: product, amount_cents: 0, source: "admin" });
  revalidatePath("/admin");
}

export async function revokeAccess(fd: FormData) {
  await requireAdmin();
  await createAdminClient().from("purchases").update({ revoked_at: new Date().toISOString() })
    .eq("user_id", String(fd.get("user_id"))).eq("product_id", String(fd.get("product_id"))).is("revoked_at", null);
  revalidatePath("/admin");
}

export async function setRole(fd: FormData) {
  const me = await requireAdmin();
  const userId = String(fd.get("user_id"));
  const role = fd.get("role") === "admin" ? "admin" : "student";
  if (userId === me.id) return; // don't lock yourself out
  await createAdminClient().from("profiles").update({ role }).eq("id", userId);
  revalidatePath("/admin");
}

/** Gives the browser a one-time link to upload a video straight to storage (videos are too big to pass through the server). */
export async function videoUploadUrl(fileName: string) {
  await requireAdmin();
  const clean = fileName.toLowerCase().replace(/[^a-z0-9.]+/g, "-").slice(-80);
  const path = `${Date.now()}-${clean}`;
  const { data, error } = await createAdminClient().storage.from("lessons").createSignedUploadUrl(path);
  if (error || !data) throw new Error("Could not start the upload");
  return { path: data.path, token: data.token };
}

export async function saveLesson(input: { id?: number; product_id: string; module: string; position: number; title: string; description: string; body?: string; video_path?: string | null }) {
  await requireAdmin();
  if (!isProductId(input.product_id) || !input.title.trim()) throw new Error("Missing title or product");
  const row = {
    product_id: input.product_id, module: input.module.trim() || "Lessons", position: Number(input.position) || 0,
    title: input.title.trim(), description: input.description.trim() || null,
    ...(input.body !== undefined ? { body: input.body.trim() || null } : {}),
    ...(input.video_path !== undefined ? { video_path: input.video_path } : {}),
  };
  const db = createAdminClient().from("lessons");
  const { error } = input.id ? await db.update(row).eq("id", input.id) : await db.insert(row);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}

export async function deleteLesson(fd: FormData) {
  await requireAdmin();
  await createAdminClient().from("lessons").delete().eq("id", Number(fd.get("id")));
  revalidatePath("/admin");
  redirect("/admin");
}

export async function setSupportHandled(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  if (!Number.isInteger(id)) return;
  await createAdminClient().from("support_messages").update({ handled: fd.get("handled") === "1" }).eq("id", id);
  revalidatePath("/admin");
}

export async function reviewApplication(fd: FormData) {
  await requireAdmin();
  const status = fd.get("status") === "approved" ? "approved" : fd.get("status") === "declined" ? "declined" : "pending";
  await createAdminClient().from("course_applications")
    .update({ status, reviewed_at: status === "pending" ? null : new Date().toISOString() }).eq("user_id", String(fd.get("user_id")));
  revalidatePath("/admin");
}
