"use client";
import { createBrowserClient } from "@supabase/ssr";
import { portalUploadUrls } from "./actions";

/** Shrinks a photo to at most `max` px on the long side as a JPEG (also drops phone location data). */
export async function shrink(file: File, max = 1600): Promise<Blob> {
  const img = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("image"))), "image/jpeg", 0.85));
}

/** Uploads photos to the private portal bucket and returns their storage paths. */
export async function uploadPhotos(files: File[]) {
  if (!files.length) return [];
  const slots = await portalUploadUrls(files.length);
  const sb = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const paths: string[] = [];
  for (let i = 0; i < files.length; i++) {
    const blob = await shrink(files[i]);
    const { error } = await sb.storage.from("portal").uploadToSignedUrl(slots[i].path, slots[i].token, blob, { contentType: "image/jpeg" });
    if (error) throw error;
    paths.push(slots[i].path);
  }
  return paths;
}
