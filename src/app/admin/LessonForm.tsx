"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { saveLesson, videoUploadUrl } from "./actions";

export type LessonRow = { id: number; product_id: string; module: string; position: number; title: string; description: string | null; body?: string | null; video_path: string | null };

export function LessonForm({ lesson, onDone }: { lesson?: LessonRow; onDone?: () => void }) {
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setErr("");
    try {
      let video_path: string | undefined;
      const file = fd.get("video") as File | null;
      if (file && file.size) {
        setBusy("Uploading video… keep this page open");
        const { path, token } = await videoUploadUrl(file.name);
        const sb = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
        const { error } = await sb.storage.from("lessons").uploadToSignedUrl(path, token, file, { contentType: file.type });
        if (error) throw error;
        video_path = path;
      }
      setBusy("Saving…");
      await saveLesson({
        id: lesson?.id, product_id: String(fd.get("product_id")), module: String(fd.get("module")),
        position: Number(fd.get("position")), title: String(fd.get("title")), description: String(fd.get("description")), body: String(fd.get("body") ?? ""), video_path,
      });
      if (!lesson) e.currentTarget?.reset();
      onDone?.();
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong");
    } finally {
      setBusy("");
    }
  }
  return (
    <form onSubmit={submit} className="panel">
      <div className="grid">
        <div><label htmlFor={`p${lesson?.id ?? "n"}`}>For</label>
          <select id={`p${lesson?.id ?? "n"}`} name="product_id" defaultValue={lesson?.product_id ?? "course"}>
            <option value="course">Course</option><option value="guide">Six Figure guide</option>
          </select></div>
        <div><label htmlFor={`m${lesson?.id ?? "n"}`}>Module</label><input id={`m${lesson?.id ?? "n"}`} name="module" type="text" defaultValue={lesson?.module ?? ""} required /></div>
        <div><label htmlFor={`o${lesson?.id ?? "n"}`}>Order</label><input id={`o${lesson?.id ?? "n"}`} name="position" type="text" inputMode="numeric" defaultValue={lesson?.position ?? 1} /></div>
      </div>
      <label htmlFor={`t${lesson?.id ?? "n"}`}>Lesson title</label><input id={`t${lesson?.id ?? "n"}`} name="title" type="text" defaultValue={lesson?.title ?? ""} required />
      <label htmlFor={`d${lesson?.id ?? "n"}`}>Description</label><textarea id={`d${lesson?.id ?? "n"}`} name="description" defaultValue={lesson?.description ?? ""} />
      <label htmlFor={`b${lesson?.id ?? "n"}`}>Lesson text <span className="muted" style={{ fontWeight: 400 }}>(### for a heading, - for a bullet, **bold**, &gt; for a safety note)</span></label>
      <textarea id={`b${lesson?.id ?? "n"}`} name="body" defaultValue={lesson?.body ?? ""} style={{ minHeight: 260 }} />
      <label htmlFor={`v${lesson?.id ?? "n"}`}>Video {lesson?.video_path ? "(uploaded; pick a file to replace it)" : "(MP4)"}</label>
      <input id={`v${lesson?.id ?? "n"}`} name="video" type="file" accept="video/mp4,video/quicktime,video/*" />
      {err && <p className="err">{err}</p>}
      <p style={{ marginTop: 16 }}><button className="btn" disabled={!!busy}>{busy || (lesson ? "Save lesson" : "Add lesson")}</button></p>
    </form>
  );
}
