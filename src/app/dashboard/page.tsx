import Link from "next/link";
import { CourseMap, Hero } from "./CourseMap";
import { leaderboard, myStanding, playerName } from "@/lib/game";
import { createAdminClient } from "@/lib/supabase/admin";
import { GameProfile } from "./GameProfile";
import { PortalNav } from "@/app/portal/PortalNav";
import { coursePriceFor, getApplication, needsApproval } from "@/lib/apply";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { PRODUCTS, SALE, isProductId, money, priceFor, saleActive, type ProductId } from "@/lib/products";

export const metadata = { title: "My courses · Trees Into Cashflow" };

type Lesson = { id: number; product_id: ProductId; module: string; position: number; title: string };

export default async function Dashboard({ searchParams }: PageProps<"/dashboard">) {
  const me = await requireUser();
  const sp = await searchParams;
  const supabase = await createClient();
  const [{ data: purchases }, { data: lessons }] = await Promise.all([
    supabase.from("purchases").select("product_id").eq("user_id", me.id).is("revoked_at", null),
    supabase.from("lessons").select("id,product_id,module,position,title").order("position").order("id"),
  ]);
  const [board, standing, { data: gp }] = await Promise.all([
    leaderboard(me.id).catch(() => []),
    myStanding(me.id).catch(() => ({ best: 0, rank: null })),
    // Wrapped so a missing server setting can never take down the whole dashboard.
    Promise.resolve().then(() => createAdminClient().from("profiles").select("display_name,full_name,avatar_url,role").eq("id", me.id).maybeSingle()).catch(() => ({ data: null })),
  ]);
  const app = await getApplication(me.id);
  const owned = new Set((purchases ?? []).map((p) => p.product_id as string));
  if (me.role === "admin") Object.keys(PRODUCTS).forEach((k) => owned.add(k));
  const paid = typeof sp.paid === "string" && isProductId(sp.paid) ? sp.paid : null;

  return (
    <main className="page">
      <PortalNav on="courses" />
      {sp.pay === "unavailable" && <p className="err">Online payment is being set up. Check back soon.</p>}
      {sp.portal === "locked" && <p className="err">The lead board and community are for enrolled students. Get the course or the guide to join.</p>}
      <div className="row" style={{ justifyContent: "flex-end", marginBottom: 10 }}>
        {me.role === "admin" && <Link className="btn small" href="/admin">Admin</Link>}
        <form action="/auth/signout" method="post"><button className="btn ghost small">Log out</button></form>
      </div>
      <Hero name={me.full_name?.split(" ")[0] || "climber"} isAdmin={me.role === "admin"} best={standing.best} gameRank={standing.rank}
        lessonIds={((lessons ?? []) as Lesson[]).filter((l) => owned.has(l.product_id)).map((l) => l.id)} />
      {paid && !owned.has(paid) && <p className="ok">Payment received. Your access unlocks in a few seconds. Refresh this page if you don&apos;t see it yet.</p>}
      <div className="grid dash-grid">
        {(Object.keys(PRODUCTS) as ProductId[]).map((pid) => {
          const p = PRODUCTS[pid];
          const list = ((lessons ?? []) as Lesson[]).filter((l) => l.product_id === pid);
          return (
            <section key={pid} className={`panel prod-panel${owned.has(pid) ? " owned" : " locked"}`}>
              <h2>{p.name}</h2>
              {owned.has(pid) ? (
                list.length ? <CourseMap lessons={list} kind={pid} /> : <p className="muted">Lessons are on the way.</p>
              ) : (
                <>
                  <p className="muted">{p.blurb}</p>
                  {pid === "course" && needsApproval(pid, me.role, app) ? (
                    app?.status === "pending" ? <p className="ok">Application received. The Enroll button shows up here once you&apos;re approved.</p>
                    : <><p className="muted">The course is by application only.{saleActive(pid) ? " Apply by Dec 25 to lock in the Christmas price." : ""}</p><Link className="btn" href="/apply">Apply to join</Link></>
                  ) : (<>
                    {(pid === "course" ? coursePriceFor(app) : priceFor(pid)) < p.priceCents && <p className="muted"><b>{SALE.label}:</b> <s>{money(p.priceCents)}</s> {money(pid === "course" ? coursePriceFor(app) : priceFor(pid))}{app && !saleActive(pid) ? " (locked in)" : " through Dec 25"}.</p>}
                    <a className="btn" href={`/buy/${pid}`}>{pid === "course" && app?.status === "approved" ? "You're approved! Enroll for" : "Get it for"} {money(pid === "course" ? coursePriceFor(app) : priceFor(pid))}</a>
                  </>)}
                </>
              )}
            </section>
          );
        })}
      </div>
      <section className="panel" style={{ marginTop: 24 }} id="leaderboard">
        <h2>Widowmaker Run leaderboard</h2>
        <p className="muted">Play the game on the <a href="/#play">home page</a> while you&apos;re logged in and your best score lands here. {standing.best ? <>Your best: <b>{standing.best.toLocaleString()}</b>{standing.rank ? <> · rank #{standing.rank}</> : null}.</> : "You haven't posted a score yet."}</p>
        <GameProfile name={gp?.display_name ?? playerName(gp ?? null)} avatar={gp?.avatar_url ?? null} />
        {board.length ? (
          <ol className="lb">{board.map((e) => (
            <li key={e.rank} className={e.me ? "me" : undefined}>
              <span className="lb-rank">{e.rank}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {e.avatar ? <img src={e.avatar} alt="" width={36} height={36} /> : <span className="lb-av" aria-hidden="true">🤠</span>}
              <span className="lb-name">{e.name}{e.instructor && <em>Instructor</em>}{e.me && <em>You</em>}</span>
              <b>{e.score.toLocaleString()}</b>
            </li>
          ))}</ol>
        ) : <p className="muted">No scores yet. Be the first.</p>}
      </section>
    </main>
  );
}
