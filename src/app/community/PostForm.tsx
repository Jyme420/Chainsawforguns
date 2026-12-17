"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/app/portal/actions";
import { uploadPhotos } from "@/app/portal/upload";

const MAX = 500;

/** Twitter-style compose box. */
export function PostForm({ avatar }: { avatar: string | null }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const left = MAX - text.length;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = text.trim();
    if (!body || left < 0) return;
    setBusy(true); setErr("");
    try {
      const [photo] = file ? await uploadPhotos([file]) : [null];
      await createPost({ body, photo });
      form.current?.reset(); setFile(null); setText("");
      router.refresh();
    } catch (x) {
      setErr(x instanceof Error && x.message ? x.message : "That didn't post. Try again.");
    }
    setBusy(false);
  }

  const pct = Math.min(100, (text.length / MAX) * 100);
  return (
    <form ref={form} onSubmit={submit} className="tw-compose">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {avatar ? <img className="tw-av" src={avatar} alt="" width={48} height={48} /> : <span className="tw-av" style={{ width: 48, height: 48, fontSize: 24 }} aria-hidden="true">🤠</span>}
      <div className="tw-main">
        <label htmlFor="c-body" className="sr">New post</label>
        <textarea id="c-body" name="body" rows={2} placeholder="What's happening in the trees?" value={text} onChange={(e) => setText(e.target.value)} />
        {file && <p className="tw-file">📷 {file.name} <button type="button" onClick={() => setFile(null)} aria-label="Remove photo">✕</button></p>}
        <div className="tw-bar">
          <label className="tw-icon" title="Add a photo">📷<input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></label>
          <span className="tw-spacer" />
          {text.length > 0 && <span className={`tw-ring${left < 0 ? " over" : left < 40 ? " warn" : ""}`} style={{ ["--p" as string]: `${pct}%` }} title={`${left} characters left`}>{left < 40 ? left : ""}</span>}
          <button className="tw-btn" disabled={busy || !text.trim() || left < 0}>{busy ? "Posting…" : "Post"}</button>
        </div>
        {err && <p className="err" role="alert">{err}</p>}
      </div>
    </form>
  );
}
