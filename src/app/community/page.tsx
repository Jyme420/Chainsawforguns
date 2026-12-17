import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { area, nameOf, photoUrls, requireStudent } from "@/lib/portal";
import { addComment, deletePost, toggleLike } from "@/app/portal/actions";
import { PortalNav } from "@/app/portal/PortalNav";
import { PostForm } from "./PostForm";

export const metadata = { title: "Community · Trees Into Cashflow" };

type Person = { id: string; display_name: string | null; full_name: string | null; avatar_url: string | null; role: string; city: string | null; state: string | null; country: string | null };
type Post = { id: number; author_id: string; body: string; photo_path: string | null; created_at: string };
const when = (iso: string) => {
  const m = Math.round((Date.now() - Date.parse(iso)) / 6e4);
  return m < 1 ? "now" : m < 60 ? `${m}m` : m < 1440 ? `${Math.round(m / 60)}h` : new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};
const handle = (p?: Person | null) => "@" + (nameOf(p ?? null) || "climber").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 20);

// Twitter-style feed for students (Jyme, 2026-12-17).
export default async function Community({ searchParams }: PageProps<"/community">) {
  const me = await requireStudent();
  const sp = await searchParams;
  const top = sp.sort === "top";
  const db = createAdminClient();
  const { data: posts } = await db.from("community_posts").select("id,author_id,body,photo_path,created_at").order("created_at", { ascending: false }).limit(100);
  let list = (posts ?? []) as Post[];
  const pids = list.map((p) => p.id);
  const [{ data: comments }, likesRes] = await Promise.all([
    pids.length ? db.from("community_comments").select("id,post_id,author_id,body,created_at").in("post_id", pids).order("created_at") : Promise.resolve({ data: [] }),
    // Likes need setup/community-likes.sql. Until it's run, the feed still works with 0 likes.
    pids.length ? Promise.resolve(db.from("community_likes").select("post_id,user_id").in("post_id", pids)).catch(() => ({ data: [] })) : Promise.resolve({ data: [] }),
  ]);
  const cs = (comments ?? []) as { id: number; post_id: number; author_id: string; body: string; created_at: string }[];
  const likes = ((likesRes as { data: unknown }).data ?? []) as { post_id: number; user_id: string }[];
  const likeCount = new Map<number, number>(), iLiked = new Set<number>();
  likes.forEach((l) => { likeCount.set(l.post_id, (likeCount.get(l.post_id) ?? 0) + 1); if (l.user_id === me.id) iLiked.add(l.post_id); });
  if (top) {
    const weekAgo = Date.now() - 7 * 864e5;
    const score = (p: Post) => (likeCount.get(p.id) ?? 0) * 2 + cs.filter((c) => c.post_id === p.id).length;
    list = list.filter((p) => Date.parse(p.created_at) > weekAgo).sort((a, b) => score(b) - score(a));
  }
  list = list.slice(0, 50);
  const ids = [...new Set([me.id, ...list.map((p) => p.author_id), ...cs.map((c) => c.author_id)])];
  const { data: people } = await db.from("profiles").select("id,display_name,full_name,avatar_url,role,city,state,country").in("id", ids);
  const who = new Map(((people ?? []) as Person[]).map((p) => [p.id, p]));
  const urls = await photoUrls(list.map((p) => p.photo_path).filter(Boolean) as string[]);

  const Avatar = ({ p, size = 48 }: { p?: Person; size?: number }) => p?.avatar_url
    // eslint-disable-next-line @next/next/no-img-element
    ? <img className="tw-av" src={p.avatar_url} alt="" width={size} height={size} />
    : <span className="tw-av" style={{ width: size, height: size, fontSize: size * 0.5 }} aria-hidden="true">🤠</span>;
  const Who = ({ p, at }: { p?: Person; at: string }) => (
    <div className="tw-who"><b>{nameOf(p ?? null)}</b>{p?.role === "admin" && <span className="tw-check" title="Instructor">✔</span>}
      <span className="tw-handle">{handle(p)} · {when(at)}</span></div>
  );
  const Del = ({ id, kind, author }: { id: number; kind: "post" | "comment"; author: string }) => (author === me.id || me.role === "admin") ? (
    <form action={deletePost} className="tw-del"><input type="hidden" name="id" value={id} /><input type="hidden" name="kind" value={kind} /><button aria-label={`Delete ${kind}`} title="Delete">🗑</button></form>
  ) : null;

  return (
    <main className="page tw-page">
      <PortalNav on="community" />
      <div className="tw-layout">
        <div className="tw-col">
          <div className="tw-head">
            <h1>The Crew 💬</h1>
            <nav className="tw-tabs" aria-label="Sort posts">
              <Link href="/community" className={top ? "" : "on"} aria-current={top ? undefined : "page"}>Latest</Link>
              <Link href="/community?sort=top" className={top ? "on" : ""} aria-current={top ? "page" : undefined}>Top this week</Link>
            </nav>
          </div>
          <PostForm avatar={who.get(me.id)?.avatar_url ?? null} />
          <div className="tw-feed">
            {list.length ? list.map((p) => {
              const a = who.get(p.author_id), replies = cs.filter((c) => c.post_id === p.id), liked = iLiked.has(p.id);
              return (
                <article key={p.id} className="tw-post">
                  <Avatar p={a} />
                  <div className="tw-main">
                    <header><Who p={a} at={p.created_at} /><Del id={p.id} kind="post" author={p.author_id} /></header>
                    <p className="tw-body">{p.body}</p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.photo_path && urls[p.photo_path] && <img className="tw-photo" src={urls[p.photo_path]} alt="" />}
                    {a && area(a) && <p className="tw-place">📍 {area(a)}</p>}
                    <details className="tw-thread">
                      <summary className="tw-actions">
                        <span className="tw-act tw-reply" title="Replies">💬 <b>{replies.length || ""}</b></span>
                        <button form={`like-${p.id}`} className={`tw-act tw-like${liked ? " on" : ""}`} aria-pressed={liked} aria-label={liked ? "Unlike" : "Like"}>{liked ? "❤️" : "🤍"} <b>{likeCount.get(p.id) || ""}</b></button>
                        <span className="tw-spacer" />
                      </summary>
                      <div className="tw-replies">
                        {replies.map((c) => {
                          const ca = who.get(c.author_id);
                          return (
                            <div key={c.id} className="tw-r"><Avatar p={ca} size={32} />
                              <div className="tw-main"><header><Who p={ca} at={c.created_at} /><Del id={c.id} kind="comment" author={c.author_id} /></header><p className="tw-body">{c.body}</p></div></div>
                          );
                        })}
                        <form action={addComment} className="tw-replybox">
                          <input type="hidden" name="post_id" value={p.id} />
                          <input name="body" type="text" placeholder={`Reply to ${nameOf(a ?? null)}…`} maxLength={500} required aria-label="Reply" />
                          <button className="tw-btn">Reply</button>
                        </form>
                      </div>
                    </details>
                    <form id={`like-${p.id}`} action={toggleLike} hidden><input type="hidden" name="post_id" value={p.id} /></form>
                  </div>
                </article>
              );
            }) : <p className="muted tw-empty">{top ? "No popular posts this week yet." : "No posts yet. Say hello and tell everyone where you climb. 🌲"}</p>}
          </div>
        </div>
        <aside className="tw-side">
          <section className="panel"><h3>Crew rules 🤠</h3>
            <ul><li>Be helpful. Everyone started on the ground.</li><li>Safety first: no bragging about skipping steps.</li><li>Share wins, climbs, gear and questions.</li><li>No spam or selling. Keep it respectful.</li></ul></section>
          <section className="panel"><h3>Post ideas 💡</h3>
            <ul><li>📸 A photo from your last climb</li><li>❓ A knot or gear question</li><li>💵 Your first paid job</li><li>🪢 Your practice setup</li></ul></section>
        </aside>
      </div>
    </main>
  );
}
