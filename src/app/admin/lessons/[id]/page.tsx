import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteLesson } from "../../actions";
import { LessonForm, type LessonRow } from "../../LessonForm";

export const metadata = { title: "Edit lesson · Trees Into Cashflow" };

export default async function EditLesson({ params }: PageProps<"/admin/lessons/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  const { data } = Number.isInteger(id)
    ? await createAdminClient().from("lessons").select("id,product_id,module,position,title,description,body,video_path").eq("id", id).maybeSingle()
    : { data: null };
  return (
    <main className="page" style={{ maxWidth: 860 }}>
      <p><Link href="/admin">← Admin</Link></p>
      {data ? (<>
        <h1>{data.title}</h1>
        <p className="muted">{data.product_id === "course" ? "Course" : "Guide"} · {data.module} · <Link href={`/learn/${data.id}`}>View as a student</Link></p>
        <LessonForm lesson={data as LessonRow} />
        <form action={deleteLesson} style={{ marginTop: 16 }}><input type="hidden" name="id" value={data.id} /><button className="btn ghost small">Delete lesson</button></form>
      </>) : <h1>Lesson not found</h1>}
    </main>
  );
}
