import { PortalNav } from "@/app/portal/PortalNav";

// Sample cards only. Nothing here is a real lead.
const SAMPLES = [
  { img: "/lessons/photo-canopy.jpg", type: "Removal", where: "Your town", title: "Big dead oak limb over a garage", bid: "High bid $75 · 3 bids", time: "4h left", badges: ["🔥 Ending soon"] },
  { img: "/lessons/photo-ascent.jpg", type: "Pruning", where: "Next town over", title: "Two pines leaning toward a fence", bid: "High bid $30 · 1 bid", time: "1 day left", badges: ["✨ New"] },
  { img: "/lessons/photo-tiedin.jpg", type: "Hazard", where: "Your county", title: "Storm-broken hanger in a maple", bid: "Starts at $40", time: "3 days left", badges: [] },
];

/** The lead board is a future add-on: show students what's coming. */
export function LeadsPreview() {
  return (
    <main className="page">
      <PortalNav on="leads" />
      <section className="portal-hero ph-leads">
        <div><span className="soon-pill">🚧 Coming soon</span><h1>Lead board 🪓</h1>
          <p>Spot a tree that needs work while you&apos;re driving around, snap a photo, and sell the lead to a local climber. Or bid on jobs near you. We&apos;ll let you know the day it opens.</p></div>
      </section>

      <ol className="soon-steps">
        <li><i>1</i><b>📸 Spot it</b><span>See a dead limb or a leaning tree? Take a photo and post it as a lead.</span></li>
        <li><i>2</i><b>💸 Students bid</b><span>Only students in your state can bid. Highest bid wins when time runs out.</span></li>
        <li><i>3</i><b>🤝 Get paid</b><span>The winner pays through the site and gets the address. You get paid for the lead.</span></li>
      </ol>

      <h2 style={{ marginTop: 32 }}>Sneak peek <span className="soon-sample">examples only</span></h2>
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
          </div>
        ))}
      </div>
    </main>
  );
}
