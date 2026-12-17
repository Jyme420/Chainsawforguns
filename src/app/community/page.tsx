import { createAdminClient } from "@/lib/supabase/admin";
import { area, nameOf, photoUrls, requireStudent } from "@/lib/portal";
import { addComment, deletePost } from "@/app/portal/actions";
import { PortalNav } from "@/app/portal/PortalNav";
import { PostForm } from "./PostForm";

export const metadata = { title: "Community · Trees Into Cashflow" };

type Person = { id: string; display_name: string | null; full_name: string | null; avatar_url: string | null; role: string; city: string | null; state: string | null; country: string | null };
const when = (iso: string) => {
  const m = Math.round((Date.now() - Date.parse(iso)) / 6e4);
  return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export default async function Community() {
  const me = await requireStudent();
  const db = createAdminClient();
  const { data: posts } = await db.from("community_posts").select("id,author_id,body,photo_path,created_at").order("created_at", { ascending: false }).limit(50);
  const list = (posts ?? []) as { id: number; author_id: string; body: string; photo_path: string | null; created_at: string }[];
  const { data: comments } = list.length
    ? await db.from("community_comments").select("id,post_id,author_id,body,created_at").in("post_id", list.map((p) => p.id)).order("created_at")
    : { data: [] };
  const cs = (comments ?? []) as { id: number; post_id: number; author_id: string; body: string; created_at: string }[];
  const ids = [...new Set([...list.map((p) => p.author_id), ...cs.map((c) => c.author_id)])];
  const { data: people } = ids.length ? await db.from("profiles").select("id,display_name,full_name,avatar_url,role,city,state,country").in("id", ids) : { data: [] };
  const who = new Map(((people ?? []) as Person[]).map((p) => [p.id, p]));
  const urls = await photoUrls(list.map((p) => p.photo_path).filter(Boolean) as string[]);

  const Avatar = ({ p, size = 40 }: { p?: Person; size?: number }) => p?.avatar_url
    // eslint-disable-next-line @next/next/no-img-element
    ? <img className="c-av" src={p.avatar_url} alt="" width={size} height={size} />
    : <span className="c-av" style={{ width: size, height: size }} aria-hidden="true">🤠</span>;
  const Name = ({ p }: { p?: Person }) => <><b>{nameOf(p ?? null)}</b>{p?.role === "admin" && <em className="c-badge">Instructor</em>}</>;
  const Del = ({ id, kind, author }: { id: number; kind: "post" | "comment"; author: string }) => (author === me.id || me.role === "admin") ? (
    <form action={deletePost} className="c-del"><input type="hidden" name="id" value={id} /><input type="hidden" name="kind" value={kind} /><button aria-label={`Delete ${kind}`}>Delete</button></form>
  ) : null;

  return (
    <main className="page" style={{ maxWidth: 760 }}>
      <PortalNav on="community" />
      <section className="portal-hero ph-comm">
        <div><p className="hero-hi">The crew</p><h1>Community 💬</h1>
          <p>Ask questions, share your climbs and wins, and help each other out. Keep it respectful. No selling leads here: use the lead board for that.</p></div>
        <div className="ph-side"><b>{list.length}</b><span>post{list.length === 1 ? "" : "s"}</span></div>
      </section>
      <PostForm />
      <div className="c-feed">
        {list.length ? list.map((p) => {
          const a = who.get(p.author_id);
          return (
            <article key={p.id} className="panel c-post">
              <header><Avatar p={a} /><div><Name p={a} /><span className="muted small"> · {when(p.created_at)}{a && area(a) ? ` · ${area(a)}` : ""}</span></div><Del id={p.id} kind="post" author={p.author_id} /></header>
              <p className="c-body">{p.body}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.photo_path && urls[p.photo_path] && <img className="c-photo" src={urls[p.photo_path]} alt="" />}
              <div className="c-comments">
                {cs.filter((c) => c.post_id === p.id).map((c) => {
                  const ca = who.get(c.author_id);
                  return (
                    <div key={c.id} className="c-comment"><Avatar p={ca} size={28} />
                      <div><Name p={ca} /> <span className="muted small">{when(c.created_at)}</span><p className="c-body">{c.body}</p></div>
                      <Del id={c.id} kind="comment" author={c.author_id} /></div>
                  );
                })}
                <form action={addComment} className="c-reply">
                  <input type="hidden" name="post_id" value={p.id} />
                  <input name="body" type="text" placeholder="Write a reply…" maxLength={1000} required aria-label="Reply" />
                  <button className="btn small">Reply</button>
                </form>
              </div>
            </article>
          );
        }) : <p className="muted">No posts yet. Say hello and tell everyone where you climb.</p>}
      </div>
    </main>
  );
}
