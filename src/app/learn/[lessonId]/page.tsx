import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export default async function Lesson({ params }: PageProps<"/learn/[lessonId]">) {
  const { lessonId } = await params;
  await requireUser(`/learn/${lessonId}`);
  const supabase = await createClient();
  // Row level security only returns the lesson if this student owns it (or is the admin).
  const { data: lesson } = await supabase.from("lessons")
    .select("id,module,title,description,video_path").eq("id", Number(lessonId)).maybeSingle();
  if (!lesson) notFound();

  let videoUrl: string | null = null;
  if (lesson.video_path) {
    // A link that stops working after 2 hours, so it can't be passed around.
    const { data } = await createAdminClient().storage.from("lessons").createSignedUrl(lesson.video_path, 7200);
    videoUrl = data?.signedUrl ?? null;
  }
  return (
    <main className="page" style={{ maxWidth: 980 }}>
      <p><Link href="/dashboard">← My courses</Link></p>
      <p className="muted">{lesson.module}</p>
      <h1>{lesson.title}</h1>
      {videoUrl
        ? <video src={videoUrl} controls playsInline controlsList="nodownload" />
        : <div className="panel muted">The video for this lesson hasn&apos;t been uploaded yet.</div>}
      {lesson.description && <p style={{ marginTop: 16, maxWidth: "68ch" }}>{lesson.description}</p>}
    </main>
  );
}
