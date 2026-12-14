"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/app/portal/actions";
import { uploadPhotos } from "@/app/portal/upload";

export function PostForm() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = String(new FormData(e.currentTarget).get("body") ?? "").trim();
    if (!body) return;
    setBusy(true); setErr("");
    try {
      const [photo] = file ? await uploadPhotos([file]) : [null];
      await createPost({ body, photo });
      form.current?.reset(); setFile(null);
      router.refresh();
    } catch (x) {
      setErr(x instanceof Error && x.message ? x.message : "That didn't post. Try again.");
    }
    setBusy(false);
  }

  return (
    <form ref={form} onSubmit={submit} className="panel c-new">
      <label htmlFor="c-body" className="sr">New post</label>
      <textarea id="c-body" name="body" rows={3} maxLength={3000} placeholder="What's going on? Ask a question or share a climb…" required />
      <div className="row" style={{ justifyContent: "space-between", marginTop: 10 }}>
        <label className="c-photo-pick">📷 {file ? file.name : "Add a photo"}
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </label>
        <button className="btn small" disabled={busy}>{busy ? "Posting…" : "Post"}</button>
      </div>
      {err && <p className="err" role="alert">{err}</p>}
    </form>
  );
}
