import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { money } from "@/lib/products";
import { LEADS_ENABLED, JOB_TYPES, US_STATES, area, closeEndedLeads, hasArea, photoUrls, requireStudent, timeLeft } from "@/lib/portal";
import { feePercent } from "@/lib/leadpay";
import { saveArea } from "@/app/portal/actions";
import { PortalNav } from "@/app/portal/PortalNav";
import { LeadsPreview } from "./Preview";

export const metadata = { title: "Lead board · Trees Into Cashflow" };

type L = { id: number; seller_id: string; title: string; job_type: string; city: string; state: string; country: string; min_bid_cents: number; ends_at: string; status: string; winner_id: string | null; winning_bid_cents: number | null; paid_at: string | null; paid_out_at: string | null; created_at: string };
const COLS = "id,seller_id,title,job_type,city,state,country,min_bid_cents,ends_at,status,winner_id,winning_bid_cents,paid_at,paid_out_at,created_at";

function AreaForm({ me }: { me: { city: string | null; state: string | null; country: string | null; zip: string | null } }) {
  return (
    <form action={saveArea} className="area-form">
      <div><label htmlFor="a-city">City</label><input id="a-city" name="city" type="text" defaultValue={me.city ?? ""} required maxLength={60} /></div>
      <div><label htmlFor="a-state">State</label>
        <select id="a-state" name="state" defaultValue={me.state ?? ""} required>
          <option value="" disabled>Pick one</option>
          {US_STATES.map((s) => <option key={s}>{s}</option>)}
        </select></div>
      <div><label htmlFor="a-zip">ZIP</label><input id="a-zip" name="zip" type="text" inputMode="numeric" defaultValue={me.zip ?? ""} maxLength={10} /></div>
      <input type="hidden" name="country" value="US" />
      <button className="btn">Save my area</button>
    </form>
  );
}

export default async function Leads({ searchParams }: PageProps<"/leads">) {
  const me = await requireStudent();
  if (!LEADS_ENABLED) return <LeadsPreview />;
  const sp = await searchParams;
  await closeEndedLeads().catch(() => {});
  const db = createAdminClient();

  if (!hasArea(me)) {
    return (
      <main className="page">
        <PortalNav on="leads" />
        <h1>Lead board</h1>
        <p>Post jobs you find while driving for dollars, and bid on jobs other students post. Only students in the same state can bid on a lead, so first tell us where you work.</p>
        <section className="panel"><h2>Your area</h2><AreaForm me={me} /></section>
      </main>
    );
  }

  const [{ data: open }, { data: mine }, { data: won }, { data: prof }] = await Promise.all([
    db.from("job_leads").select(COLS).eq("status", "open").eq("state", me.state!).eq("country", me.country!).gt("ends_at", new Date().toISOString()).order("ends_at").limit(60),
    db.from("job_leads").select(COLS).eq("seller_id", me.id).order("created_at", { ascending: false }).limit(50),
    db.from("job_leads").select(COLS).eq("winner_id", me.id).order("created_at", { ascending: false }).limit(50),
    db.from("profiles").select("stripe_account_id").eq("id", me.id).maybeSingle(),
  ]);
  const openLeads = (open ?? []) as L[];
  const ids = [...new Set([...openLeads, ...((mine ?? []) as L[]), ...((won ?? []) as L[])].map((l) => l.id))];
  const [{ data: bids }, { data: photos }] = await Promise.all([
    ids.length ? db.from("job_bids").select("lead_id,amount_cents").in("lead_id", ids) : Promise.resolve({ data: [] }),
    ids.length ? db.from("job_lead_photos").select("lead_id,path").in("lead_id", ids).order("id") : Promise.resolve({ data: [] }),
  ]);
  const high = new Map<number, number>(), count = new Map<number, number>(), cover = new Map<number, string>();
  (bids ?? []).forEach((b: { lead_id: number; amount_cents: number }) => { high.set(b.lead_id, Math.max(high.get(b.lead_id) ?? 0, b.amount_cents)); count.set(b.lead_id, (count.get(b.lead_id) ?? 0) + 1); });
  (photos ?? []).forEach((p: { lead_id: number; path: string }) => { if (!cover.has(p.lead_id)) cover.set(p.lead_id, p.path); });
  const urls = await photoUrls([...cover.values()]);
  const statusText = (l: L) =>
    l.status === "open" ? timeLeft(l.ends_at)
    : l.status === "won" ? (l.paid_at ? (l.seller_id === me.id ? (l.paid_out_at ? "Sold · paid out" : "Sold · payout pending") : "Paid · unlocked") : "Won · waiting for payment")
    : l.status === "no_bids" ? "Ended with no bids" : "Removed";

  const Card = ({ l }: { l: L }) => (
    <Link className="lead-card" href={`/leads/${l.id}`}>
      <span className="lead-badges">
        {l.status === "open" && new Date(l.ends_at).getTime() - Date.now() < 6 * 36e5 && <span className="lb-hot">🔥 Ending soon</span>}
        {l.status === "open" && (count.get(l.id) ?? 0) >= 2 && <span className="lb-war">⚡ Bidding war</span>}
        {l.status === "open" && Date.now() - new Date(l.created_at).getTime() < 12 * 36e5 && <span className="lb-new">✨ New</span>}
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {urls[cover.get(l.id) ?? ""] ? <img src={urls[cover.get(l.id)!]} alt="" /> : <span className="lead-noimg" aria-hidden="true">🌲</span>}
      <span className="lead-body">
        <span className="lead-type">{JOB_TYPES[l.job_type] ?? l.job_type} · {area(l)}</span>
        <b>{l.title}</b>
        <span className="lead-meta">
          {l.status === "won" ? <>Winning bid {money(l.winning_bid_cents ?? 0)}</> : high.get(l.id) ? <>High bid {money(high.get(l.id)!)} · {count.get(l.id)} bid{count.get(l.id) === 1 ? "" : "s"}</> : <>Starts at {money(Math.max(100, l.min_bid_cents))}</>}
        </span>
        <span className="lead-time">{statusText(l)}</span>
      </span>
    </Link>
  );

  return (
    <main className="page">
      <PortalNav on="leads" />
      <section className="portal-hero ph-leads">
        <div><p className="hero-hi">Driving for dollars</p><h1>Lead board 🪓</h1>
          <p>Spot a tree that needs work, snap a photo, and sell the lead to a local climber. Or win jobs near you.</p></div>
        <div className="ph-side"><b>{openLeads.length}</b><span>open lead{openLeads.length === 1 ? "" : "s"} in {me.state}</span><Link className="btn" href="/leads/new">+ Post a lead</Link></div>
      </section>
      <p className="muted">Showing leads in <b>{area(me)}</b>. Only students in the same state can bid. When bidding ends, the highest bidder pays through the site, and the full address and contact unlock for them. The seller gets the winning bid minus a {feePercent()}% site fee.</p>
      {sp.payouts === "1" && <p className="ok">Payout setup saved. Money from leads you sell goes to your Stripe account.</p>}
      {sp.payouts === "unavailable" && <p className="err">Payouts aren&apos;t switched on yet. Check back soon.</p>}

      <h2 style={{ marginTop: 28 }}>Open leads near you</h2>
      {openLeads.length ? <div className="lead-grid">{openLeads.map((l) => <Card key={l.id} l={l} />)}</div>
        : <p className="muted">No open leads in {me.state} right now. Be the first to post one.</p>}

      {!!(won ?? []).length && (<><h2 style={{ marginTop: 36 }}>Leads you won</h2><div className="lead-grid">{(won as L[]).map((l) => <Card key={l.id} l={l} />)}</div></>)}

      <h2 style={{ marginTop: 36 }}>Your posted leads</h2>
      {(mine ?? []).length ? <div className="lead-grid">{(mine as L[]).map((l) => <Card key={l.id} l={l} />)}</div> : <p className="muted">You haven&apos;t posted a lead yet.</p>}
      <div className="panel" style={{ marginTop: 16 }}>
        <h3>Getting paid for your leads</h3>
        <p className="muted" style={{ margin: "8px 0 12px" }}>{prof?.stripe_account_id ? "Your payout account is connected. You can update your bank details any time." : "Connect a payout account so the money from leads you sell goes straight to your bank. Stripe handles it securely."}</p>
        <a className="btn ghost small" href="/leads/payouts">{prof?.stripe_account_id ? "Update payout details" : "Set up payouts"}</a>
      </div>

      <details style={{ marginTop: 24 }}>
        <summary>Change my area ({area(me)})</summary>
        <AreaForm me={me} />
      </details>
    </main>
  );
}
