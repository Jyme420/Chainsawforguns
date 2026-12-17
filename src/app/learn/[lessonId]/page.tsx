import Link from "next/link";
import { MarkComplete } from "./MarkComplete";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { renderMarkdown } from "@/lib/markdown";

type Row = { id: number; product_id: string; module: string; position: number; title: string };

export default async function Lesson({ params }: PageProps<"/learn/[lessonId]">) {
  const { lessonId } = await params;
  await requireUser(`/learn/${lessonId}`);
  const supabase = await createClient();
  // Row level security only returns the lesson if this student owns it (or is the admin).
  const { data: lesson } = await supabase.from("lessons")
    .select("id,product_id,module,position,title,description,body,video_path").eq("id", Number(lessonId)).maybeSingle();
  if (!lesson) notFound();

  const { data: all } = await supabase.from("lessons").select("id,product_id,module,position,title")
    .eq("product_id", lesson.product_id).order("position").order("id");
  const list = (all ?? []) as Row[];
  const at = list.findIndex((l) => l.id === lesson.id);
  const prev = at > 0 ? list[at - 1] : null;
  const next = at >= 0 && at < list.length - 1 ? list[at + 1] : null;

  let videoUrl: string | null = null;
  if (lesson.video_path) {
    // A link that stops working after 2 hours, so it can't be passed around.
    const { data } = await createAdminClient().storage.from("lessons").createSignedUrl(lesson.video_path, 7200);
    videoUrl = data?.signedUrl ?? null;
  }
  const modNo = Math.floor(lesson.position / 100), lesNo = lesson.position % 100;
  const code = modNo && lesNo ? `${modNo}.${lesNo}` : "";
  const kind = lesson.product_id === "guide" ? "Chapter" : "Lesson";
  return (
    <main className="page textbook">
      <p className="back"><Link href="/dashboard">← My courses</Link></p>
      <header className="chap">
        <p className="chap-no">{lesson.product_id === "guide" ? `The "Six Figure" Guide · Chapter ${lesNo || ""}` : `Module ${modNo} · ${kind} ${code}`}</p>
        <p className="chap-mod">{lesson.module}</p>
        <h1>{lesson.title}</h1>
      </header>
      {lesson.description && <aside className="objectives"><b>In this {kind.toLowerCase()}</b><p>{lesson.description}</p></aside>}
      {videoUrl
        ? <video src={videoUrl} controls playsInline controlsList="nodownload" />
        : !lesson.body && <div className="panel muted">The video for this lesson hasn&apos;t been uploaded yet.</div>}
      {lesson.body && (
        // Escaped by renderMarkdown, so this is safe to insert.
        <article className="lesson" dangerouslySetInnerHTML={{ __html: renderMarkdown(lesson.body, { figPrefix: code }) }} />
      )}
      <MarkComplete id={lesson.id} next={next ? { id: next.id, title: next.title } : null} />
      <nav className="lesson-nav">
        {prev ? <Link className="btn ghost" href={`/learn/${prev.id}`}>← {prev.title}</Link> : <span />}
        {next ? <Link className="btn" href={`/learn/${next.id}`}>Next: {next.title} →</Link> : <Link className="btn" href="/dashboard">Back to my courses</Link>}
      </nav>
    </main>
  );
}
