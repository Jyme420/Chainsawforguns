import Link from "next/link";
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
  const owned = new Set((purchases ?? []).map((p) => p.product_id as string));
  if (me.role === "admin") Object.keys(PRODUCTS).forEach((k) => owned.add(k));
  const paid = typeof sp.paid === "string" && isProductId(sp.paid) ? sp.paid : null;

  return (
    <main className="page">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>Hey {me.full_name?.split(" ")[0] || "climber"}</h1>
        <div className="row">
          {me.role === "admin" && <Link className="btn" href="/admin">Admin</Link>}
          <form action="/auth/signout" method="post"><button className="btn ghost small">Log out</button></form>
        </div>
      </div>
      {paid && !owned.has(paid) && <p className="ok">Payment received. Your access unlocks in a few seconds. Refresh this page if you don&apos;t see it yet.</p>}
      <div className="grid">
        {(Object.keys(PRODUCTS) as ProductId[]).map((pid) => {
          const p = PRODUCTS[pid];
          const list = ((lessons ?? []) as Lesson[]).filter((l) => l.product_id === pid);
          return (
            <section key={pid} className="panel">
              <h2>{p.name}</h2>
              {owned.has(pid) ? (
                list.length ? (
                  <div className="mods">{list.map((l, i) => (
                    <div key={l.id}>
                      {(i === 0 || list[i - 1].module !== l.module) && <p className="eyebrow-sm">{l.module}</p>}
                      <Link className="lesson-link" href={`/learn/${l.id}`}>{l.title}</Link>
                    </div>
                  ))}</div>
                ) : <p className="muted">Lessons are on the way.</p>
              ) : (
                <>
                  <p className="muted">{p.blurb}</p>
                  {saleActive(pid) && <p className="muted"><b>{SALE.label}:</b> <s>{money(p.priceCents)}</s> {money(priceFor(pid))} through Dec 25.</p>}
                  <a className="btn" href={`/buy/${pid}`}>Get it for {money(priceFor(pid))}</a>
                </>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
