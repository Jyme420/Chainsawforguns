import { PortalNav } from "@/app/portal/PortalNav";

// Sample cards only. Nothing here is a real lead.
const SAMPLES = [
  { img: "/lessons/photo-canopy.jpg", type: "Removal", where: "Your town", title: "Big dead oak limb over a garage", bid: "High bid $75 · 3 bids", time: "4h left", badges: ["🔥 Ending soon", "⚡ Bidding war"] },
  { img: "/lessons/photo-ascent.jpg", type: "Pruning", where: "Next town over", title: "Two pines leaning toward a fence", bid: "High bid $30 · 1 bid", time: "1 day left", badges: ["✨ New"] },
  { img: "/lessons/photo-tiedin.jpg", type: "Hazard", where: "Your county", title: "Storm-broken hanger in a maple", bid: "Starts at $40", time: "3 days left", badges: [] },
];

/** The lead board is a future add-on: show students what's coming. */
export function LeadsPreview() {
  return (
    <main className="page">
      <PortalNav on="leads" />
      <section className="portal-hero ph-leads">
        <div><p className="hero-hi">Coming soon · future add-on</p><h1>Lead board 🪓</h1>
          <p>Spot a tree that needs work while you&apos;re driving around, snap a photo, and sell the lead to a local climber. Or bid on jobs near you. Here&apos;s a sneak peek.</p></div>
        <div className="ph-side"><span className="soon-pill">🚧 Coming soon</span><span>We&apos;ll let you know the day it opens.</span></div>
      </section>

      <ol className="soon-steps">
        <li><b>📸 Spot it</b><span>See a dead limb or a leaning tree? Take a photo and post it as a lead.</span></li>
        <li><b>💸 Students bid</b><span>Only students in your state can bid. Highest bid wins when time runs out.</span></li>
        <li><b>🤝 Get paid</b><span>The winner pays through the site and gets the address. You get paid for the lead.</span></li>
      </ol>

      <h2 style={{ marginTop: 28 }}>Sneak peek</h2>
      <div className="lead-grid soon-grid" aria-label="Sample leads (preview only)">
        {SAMPLES.map((l) => (
          <div key={l.title} className="lead-card" aria-disabled="true">
            <span className="lead-badges">{l.badges.map((b) => <span key={b} className={b.includes("Ending") ? "lb-hot" : b.includes("war") ? "lb-war" : "lb-new"}>{b}</span>)}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.img} alt="" />
            <span className="lead-body">
              <span className="lead-type">{l.type} · {l.where}</span>
              <b>{l.title}</b>
              <span className="lead-meta">{l.bid}</span>
              <span className="lead-time">{l.time}</span>
            </span>
            <span className="soon-ribbon">Preview</span>
          </div>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 14 }}>These are examples to show how it will work. Posting and bidding open soon.</p>
    </main>
  );
}
