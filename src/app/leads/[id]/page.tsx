import { redirect } from "next/navigation";
import { LEADS_ENABLED } from "@/lib/portal";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { money } from "@/lib/products";
import { JOB_TYPES, area, closeEndedLeads, nameOf, photoUrls, requireStudent, sameArea, timeLeft } from "@/lib/portal";
import { feeFor, feePercent } from "@/lib/leadpay";
import { cancelLead, passToNextBidder, placeBid } from "@/app/portal/actions";
import { PortalNav } from "@/app/portal/PortalNav";

export const metadata = { title: "Lead · Trees Into Cashflow" };

const BID_MSG: Record<string, [string, string]> = {
  ok: ["ok", "Your bid is in. If someone outbids you, come back and raise it before time runs out."],
  low: ["err", "That bid is too low. It has to beat the current high bid by at least $1."],
  closed: ["err", "Bidding on this lead has ended."],
  own: ["err", "You can't bid on your own lead."],
  area: ["err", "Only students in the same state as the job can bid on it."],
};

export default async function LeadPage({ params, searchParams }: PageProps<"/leads/[id]">) {
  if (!LEADS_ENABLED) redirect("/leads");
  const me = await requireStudent();
  const id = Number((await params).id);
  const sp = await searchParams;
  await closeEndedLeads().catch(() => {});
  const db = createAdminClient();
  const { data: lead } = Number.isInteger(id) ? await db.from("job_leads").select("*").eq("id", id).maybeSingle() : { data: null };

  const isSeller = lead?.seller_id === me.id, isWinner = !!lead && lead.winner_id === me.id, isAdmin = me.role === "admin";
  const local = !!lead && sameArea(me, lead);
  if (!lead || (lead.status === "cancelled" && !isSeller && !isAdmin) || !(isSeller || isWinner || isAdmin || local)) {
    return (
      <main className="page"><PortalNav on="leads" /><h1>Lead not available</h1>
        <p>This lead was removed, or it&apos;s outside your state. Only local students can see and bid on a lead.</p>
        <Link className="btn ghost" href="/leads">Back to the lead board</Link></main>
    );
  }

  const [{ data: photos }, { data: bids }] = await Promise.all([
    db.from("job_lead_photos").select("path").eq("lead_id", id).order("id"),
    db.from("job_bids").select("bidder_id,amount_cents,created_at").eq("lead_id", id).order("amount_cents", { ascending: false }).limit(100),
  ]);
  const urls = await photoUrls((photos ?? []).map((p) => p.path));
  const bidList = (bids ?? []) as { bidder_id: string; amount_cents: number; created_at: string }[];
  const high = bidList[0]?.amount_cents ?? 0;
  const nextMin = Math.max(lead.min_bid_cents, 100, high ? high + 100 : 0) / 100;
  const myBest = bidList.find((b) => b.bidder_id === me.id)?.amount_cents ?? 0;
  const open = lead.status === "open" && Date.parse(lead.ends_at) > Date.now();
  const paid = !!lead.paid_at;
  const unlocked = paid && (isWinner || isSeller) || isAdmin;

  // Names only for the seller/admin bid list, and contact details once the lead is paid.
  const peopleIds = [...new Set([lead.seller_id, lead.winner_id, ...(isSeller || isAdmin ? bidList.map((b) => b.bidder_id) : [])].filter(Boolean))] as string[];
  const { data: people } = await db.from("profiles").select("id,email,display_name,full_name,avatar_url,role").in("id", peopleIds);
  const who = new Map((people ?? []).map((p) => [p.id, p]));
  const seller = who.get(lead.seller_id), winner = lead.winner_id ? who.get(lead.winner_id) : null;
  const msg = typeof sp.bid === "string" ? BID_MSG[sp.bid] : null;
  const payLate = lead.status === "won" && !paid && lead.pay_by && Date.parse(lead.pay_by) < Date.now();

  return (
    <main className="page" style={{ maxWidth: 900 }}>
      <PortalNav on="leads" />
      <p><Link href="/leads">← Lead board</Link></p>
      <p className="eyebrow-sm">{JOB_TYPES[lead.job_type] ?? lead.job_type} · {area(lead)}{lead.zip && unlocked ? ` ${lead.zip}` : ""}</p>
      <h1>{lead.title}</h1>
      {msg && <p className={msg[0]} role="status">{msg[1]}</p>}
      {sp.paid === "1" && !paid && <p className="ok">Payment received. The address unlocks in a few seconds. Refresh this page if you don&apos;t see it yet.</p>}
      {sp.pay === "unavailable" && <p className="err">Online payment isn&apos;t switched on yet. Check back soon.</p>}

      <div className="lead-photos">{(photos ?? []).map((p, i) => urls[p.path] && (
        <a key={p.path} href={urls[p.path]} target="_blank" rel="noopener">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={urls[p.path]} alt={`Photo ${i + 1} of the job`} />
        </a>
      ))}</div>

      <div className="lead-split">
        <section>
          <h2>The job</h2>
          <p style={{ whiteSpace: "pre-wrap" }}>{lead.description}</p>
          <p className="muted small">Posted by {nameOf(seller ?? null)} on {new Date(lead.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}.</p>

          <h2 style={{ marginTop: 24 }}>Address and contact</h2>
          {unlocked ? (
            <div className="panel">
              <p><b>{lead.address}</b><br />{lead.city}, {lead.state} {lead.zip ?? ""}</p>
              {lead.contact && <p>Homeowner: {lead.contact}</p>}
              {isWinner && seller && <p className="muted">Questions about the lead? Contact the student who found it: {nameOf(seller)}, <a href={`mailto:${seller.email}`}>{seller.email}</a></p>}
              {(isSeller || isAdmin) && winner && <p className="muted">Bought by {nameOf(winner)}, <a href={`mailto:${winner.email}`}>{winner.email}</a></p>}
            </div>
          ) : <p className="muted">🔒 Hidden until the winning bidder pays for the lead.</p>}
        </section>

        <aside className="panel bid-box">
          {open ? (<>
            <p className="eyebrow-sm">{timeLeft(lead.ends_at)}</p>
            <div className="bid-high">{high ? money(high) : money(Math.max(100, lead.min_bid_cents))}</div>
            <p className="muted small">{high ? `High bid · ${bidList.length} bid${bidList.length === 1 ? "" : "s"}` : "Starting bid · no bids yet"}{myBest ? ` · your best ${money(myBest)}${myBest === high ? " (winning)" : ""}` : ""}</p>
            {isSeller ? <p className="muted">This is your lead. Students in {lead.state} are bidding on it.</p>
              : local ? (
                <form action={placeBid}>
                  <input type="hidden" name="lead_id" value={lead.id} />
                  <label htmlFor="bid">Your bid ($)</label>
                  <input id="bid" name="amount" type="number" min={nextMin} step={1} defaultValue={nextMin} required />
                  <button className="btn" style={{ width: "100%", marginTop: 10 }}>Place bid</button>
                  <p className="muted small">If you win, you pay this amount through the site to unlock the address. Bids can&apos;t be taken back.</p>
                </form>
              ) : <p className="muted">Only students in {lead.state} can bid on this lead.</p>}
          </>) : lead.status === "won" ? (<>
            <p className="eyebrow-sm">Bidding ended</p>
            <div className="bid-high">{money(lead.winning_bid_cents ?? 0)}</div>
            <p className="muted small">Winning bid{winner && (isSeller || isAdmin || isWinner) ? ` by ${isWinner ? "you" : nameOf(winner)}` : ""}</p>
            {isWinner && !paid && (<>
              <a className="btn" style={{ width: "100%" }} href={`/leads/${lead.id}/pay`}>Pay {money(lead.winning_bid_cents ?? 0)} and unlock</a>
              <p className="muted small">You won! Pay {lead.pay_by ? `by ${new Date(lead.pay_by).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}` : "soon"}, or the lead may go to the next bidder.</p>
            </>)}
            {paid && <p className="ok">Paid. {isSeller ? (lead.paid_out_at ? `You were paid ${money((lead.winning_bid_cents ?? 0) - (lead.fee_cents ?? 0))}.` : `${money((lead.winning_bid_cents ?? 0) - (lead.fee_cents ?? feeFor(lead.winning_bid_cents ?? 0)))} is on its way once your payout account is set up.`) : ""}</p>}
            {isSeller && paid && !lead.paid_out_at && <a className="btn ghost small" href="/leads/payouts">Set up payouts</a>}
            {!paid && (isSeller || isAdmin) && (payLate || isAdmin) && (
              <form action={passToNextBidder} style={{ marginTop: 10 }}>
                <input type="hidden" name="lead_id" value={lead.id} />
                <button className="btn ghost small">Winner didn&apos;t pay: offer to next bidder</button>
              </form>
            )}
            {!paid && isSeller && !payLate && <p className="muted small">Waiting for the winner to pay. You get {money((lead.winning_bid_cents ?? 0) - feeFor(lead.winning_bid_cents ?? 0))} after the {feePercent()}% site fee.</p>}
          </>) : (
            <p className="muted">{lead.status === "no_bids" ? "Bidding ended with no bids." : "This lead was removed."}</p>
          )}
          {lead.status === "open" && (isAdmin || (isSeller && !bidList.length)) && (
            <form action={cancelLead} style={{ marginTop: 14 }}>
              <input type="hidden" name="lead_id" value={lead.id} />
              <button className="btn ghost small">Remove this lead</button>
            </form>
          )}
        </aside>
      </div>

      {(isSeller || isAdmin) && !!bidList.length && (
        <section style={{ marginTop: 28 }}>
          <h2>Bids</h2>
          <ol className="lb">{bidList.map((b, i) => {
            const p = who.get(b.bidder_id);
            return (
              <li key={i}>
                <span className="lb-rank">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p?.avatar_url ? <img src={p.avatar_url} alt="" width={36} height={36} /> : <span className="lb-av" aria-hidden="true">🤠</span>}
                <span className="lb-name">{nameOf(p ?? null)}</span>
                <b>{money(b.amount_cents)}</b>
              </li>
            );
          })}</ol>
        </section>
      )}
    </main>
  );
}
