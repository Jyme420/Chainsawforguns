import Link from "next/link";
import { getProfile } from "@/lib/auth";
import { getApplication, coursePriceFor } from "@/lib/apply";
import { PRODUCTS, SALE, money } from "@/lib/products";
import { US_STATES } from "@/lib/portal";
import { submitApplication } from "./actions";

export const metadata = { title: "Apply to join · Trees Into Cashflow" };

export default async function Apply({ searchParams }: PageProps<"/apply">) {
  const sp = await searchParams;
  const me = await getProfile();
  const app = me ? await getApplication(me.id) : null;
  const saleOn = Date.now() < SALE.endsAt;
  const price = coursePriceFor(app);

  const Pitch = () => (
    <section className="apply-pitch">
      <p className="eyebrow-sm">By application only</p>
      <h1>Apply to join the crew</h1>
      <p className="lead">Climbing trees is dangerous work, and the crew is only as good as the people in it. That&apos;s why every student is reviewed and approved before they can enroll. We want people who&apos;ll climb safely, show up, and get paid.</p>
      <ol className="steps">
        <li><b>Apply</b> in about 2 minutes. It&apos;s free and there&apos;s no obligation.</li>
        <li><b>Get approved.</b> Every application is read by hand.</li>
        <li><b>Enroll</b> and start climbing: 9 modules, 38 lessons, the crew community, and the student lead board when it opens (coming soon).</li>
      </ol>
      {saleOn && <p className="xmas-note">🎄 <b>Apply by Dec 25 to lock in the {money(SALE.priceCents)} Christmas price</b> (regular {money(PRODUCTS.course.priceCents)}), even if you&apos;re approved after Christmas.</p>}
    </section>
  );

  if (!me) {
    return (
      <main className="page apply-wide">
        <Pitch />
        <div className="panel apply-side">
          <h2>Step 1: create your free account</h2>
          <p className="muted">Your application is saved to your account, so we can let you know when you&apos;re approved.</p>
          <div className="row"><Link className="btn" href="/signup?next=/apply">Create account and apply</Link><Link className="btn ghost" href="/login?next=/apply">I have an account</Link></div>
        </div>
      </main>
    );
  }

  if (app && app.status !== "declined") {
    return (
      <main className="page apply-done">
        {app.status === "approved" ? (<>
          <p className="eyebrow-sm">You&apos;re approved</p>
          <h1>Welcome to the crew 🤠</h1>
          <p className="lead">Your application was approved. Enroll now to unlock all 9 modules and the crew community.</p>
          <a className="btn xl" href="/buy/course">Enroll for {money(price)}</a>
          {price < PRODUCTS.course.priceCents && <p className="muted" style={{ marginTop: 10 }}>Your Christmas price is locked in (regular {money(PRODUCTS.course.priceCents)}).</p>}
        </>) : (<>
          <p className="eyebrow-sm">Application received</p>
          <h1>You&apos;re on the list</h1>
          {sp.sent === "1" && <p className="ok">Thanks for applying! Your application is in.</p>}
          <p className="lead">We review every application by hand. Check back on your <Link href="/dashboard">dashboard</Link>: the Enroll button appears there as soon as you&apos;re approved.</p>
          {price < PRODUCTS.course.priceCents && <p className="xmas-note">🎄 Your {money(SALE.priceCents)} Christmas price is locked in.</p>}
          <p className="muted">While you wait: grab the <a href="/starter-kit.html">free starter gear checklist</a>, or play <a href="/#play">Widowmaker Run</a>.</p>
        </>)}
      </main>
    );
  }

  return (
    <main className="page apply-wide">
      <Pitch />
      <div className="apply-side">
      {app?.status === "declined" && <p className="err">Your last application wasn&apos;t approved. You&apos;re welcome to tell us more and apply again.</p>}
      {sp.error === "why" && <p className="err">Tell us a little more about why you want in (at least a sentence).</p>}
      <form action={submitApplication} className="panel apply-form">
        <h2>Your application</h2>
        <fieldset><legend>What do you want to do?</legend>
          <div className="chips">
            {[["saw", "Climb with a saw"], ["nosaw", "Climb, no saw"], ["sales", "Sell tree jobs"], ["unsure", "Not sure yet"]].map(([v, t], i) => (
              <label key={v}><input type="radio" name="goal" value={v} defaultChecked={i === 3} /><span>{t}</span></label>
            ))}
          </div></fieldset>
        <label htmlFor="ap-exp">Your experience</label>
        <select id="ap-exp" name="experience"><option value="none">Brand new to tree work</option><option value="some">I&apos;ve done some tree work</option><option value="pro">I already work in trees</option></select>
        <label htmlFor="ap-com">How much time can you put in?</label>
        <select id="ap-com" name="commitment"><option value="weekends">Weekends and evenings</option><option value="parttime">Part time</option><option value="fulltime">I want this to be my full-time job</option></select>
        <div className="two">
          <div><label htmlFor="ap-city">City</label><input id="ap-city" name="city" type="text" maxLength={60} /></div>
          <div><label htmlFor="ap-state">State</label><select id="ap-state" name="state" defaultValue=""><option value="">Pick one</option>{US_STATES.map((s) => <option key={s}>{s}</option>)}<option value="Other">Outside the US</option></select></div>
        </div>
        <label htmlFor="ap-phone">Phone <span className="muted small">(optional)</span></label>
        <input id="ap-phone" name="phone" type="text" inputMode="tel" maxLength={30} />
        <label htmlFor="ap-why">Why do you want to get paid to climb?</label>
        <textarea id="ap-why" name="why" rows={4} required minLength={10} maxLength={2000} placeholder="Tell us about yourself, what you do now, and what you want this to turn into." />
        <button className="btn xl" style={{ marginTop: 18, width: "100%" }}>Send my application</button>
        <p className="muted small" style={{ marginTop: 10 }}>Applying is free. You only pay if you&apos;re approved and choose to enroll.</p>
      </form>
      </div>
    </main>
  );
}
