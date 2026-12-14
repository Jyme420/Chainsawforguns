"use server";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

/** One-time link for the browser to upload the player's profile picture (already shrunk to a small JPEG). */
export async function avatarUploadUrl() {
  const me = await requireUser();
  const path = `${me.id}/${Date.now()}.jpg`;
  const { data, error } = await createAdminClient().storage.from("avatars").createSignedUploadUrl(path);
  if (error || !data) throw new Error("Could not start the upload");
  return { path: data.path, token: data.token };
}

export async function saveGameProfile(input: { displayName: string; avatarPath?: string | null }) {
  const me = await requireUser();
  const db = createAdminClient();
  const name = input.displayName.replace(/[<>]/g, "").trim().slice(0, 24) || null;
  const update: { display_name: string | null; avatar_url?: string } = { display_name: name };
  if (input.avatarPath) {
    if (!input.avatarPath.startsWith(`${me.id}/`)) throw new Error("bad path");
    update.avatar_url = db.storage.from("avatars").getPublicUrl(input.avatarPath).data.publicUrl;
    // Remove older pictures so each player keeps one.
    const { data: old } = await db.storage.from("avatars").list(me.id);
    const stale = (old ?? []).map((f) => `${me.id}/${f.name}`).filter((p) => p !== input.avatarPath);
    if (stale.length) await db.storage.from("avatars").remove(stale);
  }
  const { error } = await db.from("profiles").update(update).eq("id", me.id);
  if (error) throw new Error("Could not save");
  revalidatePath("/dashboard");
}
