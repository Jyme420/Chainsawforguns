import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { PRODUCTS, money, type ProductId } from "@/lib/products";
import { grantAccess, revokeAccess, setRole, setSupportHandled, reviewApplication } from "./actions";
import { deletePost } from "../portal/actions";
import { LiveVisitors } from "./LiveVisitors";
import { LessonForm, type LessonRow } from "./LessonForm";

export const metadata = { title: "Admin · Trees Into Cashflow" };

type P = { id: string; email: string; full_name: string | null; role: string; created_at: string; agreed_disclaimer_at: string | null };
type Hat = { stage: "tried" | "email"; email: string | null; style: string; color: string; band: string; size: string; qty: number; created_at: string };
const NAMES: Record<string, string> = { cattleman: "Cattleman", gambler: "Gambler", pinch: "Pinch front", openroad: "Open road", silverbelly: "Silverbelly", black: "Black", chocolate: "Chocolate", sand: "Sand", granite: "Granite", ribbon: "Plain ribbon", leather: "Leather", rope: "Climbing rope" };
function tally(rows: Hat[], key: "style" | "color" | "band" | "size") {
  const m = new Map<string, number>();
  rows.forEach((r) => m.set(r[key], (m.get(r[key]) ?? 0) + r.qty));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

type App = { user_id: string; status: string; goal: string; experience: string; commitment: string; city: string | null; state: string | null; phone: string | null; why: string; created_at: string };
const COMMIT: Record<string, string> = { weekends: "Weekends/evenings", parttime: "Part time", fulltime: "Full time" };
type Help = { id: number; name: string | null; email: string; topic: string; message: string; page: string | null; handled: boolean; created_at: string };
type Lead = { first_name: string | null; last_name?: string | null; page?: string | null; email: string; phone: string | null; path: string; experience: string; created_at: string };
const PATH: Record<string, string> = { saw: "Climb with a saw", nosaw: "Climb without a saw", sales: "Sales", unsure: "Not sure yet" };
const EXPN: Record<string, string> = { none: "New", some: "Some", pro: "Already in tree work" };
const TOPIC: Record<string, string> = { course: "Course", login: "Login", payment: "Payment", hats: "Hats", other: "Other" };

type Buy = { user_id: string; product_id: ProductId; amount_cents: number; source: string; revoked_at: string | null; created_at: string };

export default async function Admin({ searchParams }: PageProps<"/admin">) {
  const me = await requireAdmin();
  const q = String((await searchParams).q ?? "").toLowerCase().trim();
  const db = createAdminClient();
  const [{ data: people }, { data: buys }, { data: lessons }, { data: hatRows }, { data: helpRows }, { data: leadRows, count: leadCount }, { data: appRows }, { data: postRows, count: postCount }, { count: replyCount }] = await Promise.all([
    db.from("profiles").select("id,email,full_name,role,created_at,agreed_disclaimer_at").order("created_at", { ascending: false }),
    db.from("purchases").select("user_id,product_id,amount_cents,source,revoked_at,created_at"),
    db.from("lessons").select("id,product_id,module,position,title,video_path").order("product_id").order("position").order("id"),
    db.from("hat_interest").select("stage,email,style,color,band,size,qty,created_at").order("created_at", { ascending: false }).limit(5000),
    db.from("support_messages").select("id,name,email,topic,message,page,handled,created_at").order("created_at", { ascending: false }).limit(300),
    db.from("leads").select("*", { count: "exact" }).order("created_at", { ascending: false }).limit(200),
    db.from("course_applications").select("user_id,status,goal,experience,commitment,city,state,phone,why,created_at").order("created_at", { ascending: false }).limit(300),
    db.from("community_posts").select("id,author_id,body,created_at", { count: "exact" }).order("created_at", { ascending: false }).limit(5),
    db.from("community_comments").select("id", { count: "exact", head: true }),
  ]);
  const posts = (postRows ?? []) as { id: number; author_id: string; body: string; created_at: string }[];
  const apps = (appRows ?? []) as App[];
  const pendingApps = apps.filter((a) => a.status === "pending");
  const leads = (leadRows ?? []) as Lead[];
  const weekAgo = Date.now() - 7 * 864e5;
  const help = (helpRows ?? []) as Help[];
  const openHelp = help.filter((h) => !h.handled);
  const hatAll = (hatRows ?? []) as Hat[];
  const tries = hatAll.filter((h) => h.stage === "tried");
  const hats = hatAll.filter((h) => h.stage === "email");
  const hatPeople = new Set(hats.map((h) => h.email)).size;
  const triedHats = tries.reduce((a, h) => a + h.qty, 0);
  const all = (people ?? []) as P[];
  const sales = (buys ?? []) as Buy[];
  const active = sales.filter((b) => !b.revoked_at);
  const ownsBy = (uid: string) => new Set(active.filter((b) => b.user_id === uid).map((b) => b.product_id));
  const revenue = sales.filter((b) => b.source === "stripe").reduce((a, b) => a + b.amount_cents, 0);
  const shown = q ? all.filter((p) => p.email.toLowerCase().includes(q) || (p.full_name ?? "").toLowerCase().includes(q)) : all;
  const day = (s: string) => new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <main className="page">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>Admin</h1>
        <div className="row"><Link className="btn ghost small" href="/dashboard">Student view</Link>
          <form action="/auth/signout" method="post"><button className="btn ghost small">Log out</button></form></div>
      </div>

      <div className="stats">
        <div className="stat"><b>{all.length}</b>accounts</div>
        <div className="stat"><b>{active.filter((b) => b.product_id === "course").length}</b>own the course</div>
        <div className="stat"><b>{active.filter((b) => b.product_id === "guide").length}</b>own the guide</div>
        <div className="stat"><b>{money(revenue)}</b>sales through Stripe</div>
      </div>

      <h2>Live on the site</h2>
      <LiveVisitors />

      <h2 style={{ marginTop: 40 }}>Course applications{pendingApps.length ? ` (${pendingApps.length} waiting)` : ""}</h2>
      <p className="muted">Nobody can buy the course until you approve them. Approved students see an Enroll button on their dashboard. The site doesn&apos;t send emails yet, so use the email link to let them know.</p>
      {apps.length ? (
        <div className="scroll"><table>
          <thead><tr><th>Applicant</th><th>Wants to</th><th>Why</th><th>Applied</th><th>Decision</th></tr></thead>
          <tbody>{apps.map((a) => {
            const p = all.find((x) => x.id === a.user_id);
            const mail = p ? `mailto:${p.email}?subject=${encodeURIComponent("You're approved for Trees Into Cashflow")}&body=${encodeURIComponent(`Hi ${(p.full_name ?? "").split(" ")[0] || "there"},\n\nYou're approved! Log in at https://treesintocashflow.com/dashboard and tap Enroll to get started.\n\nSee you in the trees,\nTrees Into Cashflow`)}` : "";
            return (
              <tr key={a.user_id} style={a.status !== "pending" ? { opacity: 0.6 } : undefined}>
                <td><b>{p?.full_name || "No name"}</b><br /><span className="muted">{p?.email}</span>{a.phone && <><br /><span className="muted">{a.phone}</span></>}<br /><span className="muted">{[a.city, a.state].filter(Boolean).join(", ")}</span></td>
                <td>{PATH[a.goal] ?? a.goal}<br /><span className="muted">{EXPN[a.experience] ?? a.experience} · {COMMIT[a.commitment] ?? a.commitment}</span></td>
                <td style={{ whiteSpace: "pre-wrap", minWidth: 220 }}>{a.why}</td>
                <td style={{ whiteSpace: "nowrap" }}>{day(a.created_at)}</td>
                <td>{a.status === "pending" ? (
                  <div className="row">
                    <form action={reviewApplication}><input type="hidden" name="user_id" value={a.user_id} /><input type="hidden" name="status" value="approved" /><button className="btn small">Approve</button></form>
                    <form action={reviewApplication}><input type="hidden" name="user_id" value={a.user_id} /><input type="hidden" name="status" value="declined" /><button className="btn ghost small">Decline</button></form>
                  </div>
                ) : (<>
                  <span className={`tag${a.status === "approved" ? "" : " admin"}`}>{a.status === "approved" ? "Approved" : "Declined"}</span>
                  {a.status === "approved" && mail && <><br /><a href={mail}>Email them</a></>}
                  <form action={reviewApplication} style={{ marginTop: 6 }}><input type="hidden" name="user_id" value={a.user_id} /><input type="hidden" name="status" value="pending" /><button className="btn ghost small">Undo</button></form>
                </>)}</td>
              </tr>
            );
          })}</tbody>
        </table></div>
      ) : <p className="muted">No applications yet.</p>}

      <div className="row" style={{ justifyContent: "space-between", marginTop: 40 }}>
        <h2 style={{ margin: 0 }}>Community (The Crew)</h2>
        <Link className="btn small" href="/community">Open community</Link>
      </div>
      <div className="stats">
        <div className="stat"><b>{postCount ?? 0}</b>posts</div>
        <div className="stat"><b>{replyCount ?? 0}</b>replies</div>
      </div>
      {posts.length ? (
        <div className="scroll"><table>
          <thead><tr><th>From</th><th>Post</th><th>When</th><th></th></tr></thead>
          <tbody>{posts.map((p) => {
            const who = all.find((x) => x.id === p.author_id);
            return (
              <tr key={p.id}>
                <td>{who?.full_name || who?.email || "Student"}</td>
                <td style={{ whiteSpace: "pre-wrap", minWidth: 240 }}>{p.body.length > 180 ? p.body.slice(0, 180) + "…" : p.body}</td>
                <td style={{ whiteSpace: "nowrap" }}>{day(p.created_at)}</td>
                <td><form action={deletePost}><input type="hidden" name="id" value={p.id} />
                  <button className="btn ghost small">Delete</button></form></td>
              </tr>
            );
          })}</tbody>
        </table></div>
      ) : <p className="muted">No posts yet. Students' posts show up here (newest 5). You can delete any post here or on the community page.</p>}

      <h2 style={{ marginTop: 40 }}>Support messages{openHelp.length ? ` (${openHelp.length} new)` : ""}</h2>
      {help.length ? (
        <div className="scroll"><table>
          <thead><tr><th>From</th><th>Topic</th><th>Message</th><th>When</th><th></th></tr></thead>
          <tbody>{help.map((h) => (
            <tr key={h.id} style={h.handled ? { opacity: 0.55 } : undefined}>
              <td>{h.name ?? ""}<br /><a href={`mailto:${h.email}?subject=${encodeURIComponent("Re: your Trees Into Cashflow question")}`}>{h.email}</a></td>
              <td>{TOPIC[h.topic] ?? h.topic}</td>
              <td style={{ whiteSpace: "pre-wrap", minWidth: 220 }}>{h.message}{h.page ? <><br /><span className="muted" style={{ fontSize: 13 }}>Sent from {h.page}</span></> : null}</td>
              <td style={{ whiteSpace: "nowrap" }}>{day(h.created_at)}</td>
              <td><form action={setSupportHandled}><input type="hidden" name="id" value={h.id} /><input type="hidden" name="handled" value={h.handled ? "0" : "1"} />
                <button className="btn ghost small">{h.handled ? "Reopen" : "Mark done"}</button></form></td>
            </tr>
          ))}</tbody>
        </table></div>
      ) : <p className="muted">No support messages yet. They show up here when someone uses the Need help? button.</p>}

      <h2 style={{ marginTop: 40 }}>Free checklist sign-ups</h2>
      <div className="stats">
        <div className="stat"><b>{leadCount ?? leads.length}</b>people signed up</div>
        <div className="stat"><b>{leads.filter((l) => new Date(l.created_at).getTime() > weekAgo).length}</b>this week</div>
      </div>
      {leads.length ? (
        <details>
          <summary>See the newest {leads.length} · <a href="/admin/leads.csv">Download all as a spreadsheet (CSV)</a></summary>
          <div className="scroll"><table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Interested in</th><th>Experience</th><th>From</th><th>When</th></tr></thead>
            <tbody>{leads.map((l, i) => (
              <tr key={i}><td>{[l.first_name, l.last_name].filter(Boolean).join(" ")}</td><td><a href={`mailto:${l.email}`}>{l.email}</a></td><td>{l.phone ?? ""}</td><td>{PATH[l.path] ?? l.path}</td><td>{EXPN[l.experience] ?? l.experience}</td><td>{l.page === "game" ? "Game" : "Welcome popup"}</td><td style={{ whiteSpace: "nowrap" }}>{day(l.created_at)}</td></tr>
            ))}</tbody>
          </table></div>
        </details>
      ) : <p className="muted">No sign-ups yet. They come from the welcome popup on the home page.</p>}

      <h2 style={{ marginTop: 40 }}>Students</h2>
      <form className="row" style={{ margin: "0 0 12px" }}>
        <input type="text" name="q" defaultValue={q} placeholder="Search name or email" aria-label="Search students" style={{ maxWidth: 320 }} />
        <button className="btn small">Search</button>
      </form>
      <div className="scroll">
        <table>
          <thead><tr><th>Student</th><th>Joined</th><th>Owns</th><th>Give or remove access</th></tr></thead>
          <tbody>
            {shown.map((p) => {
              const owns = ownsBy(p.id);
              return (
                <tr key={p.id}>
                  <td><b>{p.full_name || "No name"}</b>{p.role === "admin" && <> <span className="tag admin">admin</span></>}<br /><span className="muted">{p.email}</span>
                    {!p.agreed_disclaimer_at && <><br /><span className="muted" style={{ fontSize: 13 }}>Hasn&apos;t agreed to disclaimer</span></>}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{day(p.created_at)}</td>
                  <td>{owns.size ? [...owns].map((o) => <span key={o} className="tag">{o === "course" ? "Course" : "Guide"}</span>) : <span className="muted">Nothing yet</span>}</td>
                  <td>
                    <div className="row">
                      {(Object.keys(PRODUCTS) as ProductId[]).map((pid) => (
                        <form key={pid} action={owns.has(pid) ? revokeAccess : grantAccess}>
                          <input type="hidden" name="user_id" value={p.id} /><input type="hidden" name="product_id" value={pid} />
                          <button className="btn ghost small">{owns.has(pid) ? "Remove" : "Give"} {pid === "course" ? "course" : "guide"}</button>
                        </form>
                      ))}
                      {p.id !== me.id && (
                        <form action={setRole}>
                          <input type="hidden" name="user_id" value={p.id} /><input type="hidden" name="role" value={p.role === "admin" ? "student" : "admin"} />
                          <button className="btn ghost small">{p.role === "admin" ? "Remove admin" : "Make admin"}</button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {!shown.length && <tr><td colSpan={4} className="muted">No students {q ? "match that search" : "yet"}.</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 style={{ marginTop: 40 }}>Cowboy hat interest</h2>
      <p className="muted">Demand test: hats show as buyable, &quot;Buy now&quot; says out of stock, and nobody is charged.</p>
      <div className="stats">
        <div className="stat"><b>{tries.length}</b>tapped Buy now</div>
        <div className="stat"><b>{triedHats}</b>hats they tried to buy</div>
        <div className="stat"><b>{hatPeople}</b>left an email</div>
        <div className="stat"><b>{tries.length ? Math.round((hatPeople / tries.length) * 100) : 0}%</b>of tries left an email</div>
      </div>
      {tries.length ? (
        <>
          <div className="grid" style={{ margin: "12px 0 20px" }}>
            {(["style", "color", "band", "size"] as const).map((k) => {
              const rows = tally(tries, k);
              const top = rows[0]?.[1] ?? 1;
              return (
                <div key={k} className="panel">
                  <h3>Tries by {k}</h3>
                  {rows.map(([v, n]) => (
                    <div key={v} style={{ margin: "6px 0" }}>
                      <div className="row" style={{ justifyContent: "space-between" }}><span>{NAMES[v] ?? v}</span><b>{n}</b></div>
                      <div style={{ height: 8, borderRadius: 4, background: "var(--green2)" }}><div style={{ width: `${(n / top) * 100}%`, height: 8, borderRadius: 4, background: "var(--orange)" }} /></div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
          <details>
            <summary>Emails to contact when hats are ready ({hats.length})</summary>
            <div className="scroll"><table>
              <thead><tr><th>Email</th><th>Hat</th><th>Size</th><th>How many</th><th>When</th></tr></thead>
              <tbody>{hats.slice(0, 500).map((h, i) => (
                <tr key={i}><td>{h.email}</td><td>{NAMES[h.color]} {NAMES[h.style]}, {NAMES[h.band]?.toLowerCase()} band</td><td style={{ whiteSpace: "nowrap" }}>{h.size}</td><td>{h.qty}</td><td style={{ whiteSpace: "nowrap" }}>{day(h.created_at)}</td></tr>
              ))}</tbody>
            </table></div>
          </details>
        </>
      ) : <p className="muted">Nobody has tapped Buy now yet.</p>}

      <h2 style={{ marginTop: 40 }}>Lessons</h2>
      <p className="muted">Students only see lessons for what they own. Videos stay private and play through short-lived links.</p>
      {/* Lesson text is long, so each lesson opens on its own page to edit (keeps this page fast). */}
      <ul className="admin-lessons">{((lessons ?? []) as Pick<LessonRow, "id" | "product_id" | "module" | "title" | "video_path">[]).map((l) => (
        <li key={l.id}><Link href={`/admin/lessons/${l.id}`}><b>{l.product_id === "course" ? "Course" : "Guide"} · {l.module}</b> · {l.title}</Link> {l.video_path ? "" : <span className="tag">no video</span>}</li>
      ))}</ul>
      <h3 style={{ marginTop: 24 }}>Add a lesson</h3>
      <LessonForm />
    </main>
  );
}
