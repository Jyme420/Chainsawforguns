"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { avatarUploadUrl, saveGameProfile } from "./actions";

/** Shrinks a photo to a 256px square JPEG in the browser before upload. */
async function toSquareJpeg(file: File): Promise<Blob> {
  const img = await createImageBitmap(file);
  const s = Math.min(img.width, img.height);
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  c.getContext("2d")!.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("image"))), "image/jpeg", 0.85));
}

export function GameProfile({ name, avatar }: { name: string; avatar: string | null }) {
  const [displayName, setDisplayName] = useState(name);
  const [preview, setPreview] = useState<string | null>(avatar);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Saving…");
    try {
      let avatarPath: string | null = null;
      if (file) {
        const blob = await toSquareJpeg(file);
        const { path, token } = await avatarUploadUrl();
        const sb = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
        const { error } = await sb.storage.from("avatars").uploadToSignedUrl(path, token, blob, { contentType: "image/jpeg" });
        if (error) throw error;
        avatarPath = path;
      }
      await saveGameProfile({ displayName, avatarPath });
      setFile(null);
      setStatus("Saved. Your picture and name now show on the leaderboard.");
    } catch {
      setStatus("That didn't save. Try a different photo or try again.");
    }
  }

  return (
    <form onSubmit={save} className="gp">
      <label className="gp-pic">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preview ? <img src={preview} alt="Your profile picture" /> : <span aria-hidden="true">🤠</span>}
        <input type="file" accept="image/*" onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          setFile(f); setPreview(URL.createObjectURL(f)); setStatus("");
        }} />
        <small>{preview ? "Change photo" : "Add photo"}</small>
      </label>
      <div style={{ flex: 1 }}>
        <label htmlFor="gp-name">Leaderboard name</label>
        <input id="gp-name" type="text" value={displayName} maxLength={24} onChange={(e) => setDisplayName(e.target.value)} placeholder="Climber" />
        <button className="btn small" style={{ marginTop: 10 }}>Save</button>
        {status && <p className="muted" role="status" style={{ margin: "8px 0 0" }}>{status}</p>}
      </div>
    </form>
  );
}
