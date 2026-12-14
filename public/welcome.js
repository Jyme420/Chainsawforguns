/* Welcome popup for the Trees Into Cashflow home page.
   Offers the free Starter Climbing Gear Checklist for a name and email, then points to the course.
   Saves to /api/leads (shown on /admin). Shows when they scroll to the course, once per visitor; if closed, not again for 7 days. */
(() => {
  const KEY = "tic-welcome";
  // Christmas special (must match SALE in src/lib/products.ts). Ends on its own.
  const XMAS_ON = Date.now() < Date.parse("2026-12-26T05:00:00Z");
  let seen = null;
  try { seen = JSON.parse(localStorage.getItem(KEY) || "null"); } catch {}
  if (seen && (seen.done || Date.now() - seen.at < 7 * 864e5)) return;
  if (/[?&]nopopup\b/.test(location.search)) return;
  const remember = (done) => { try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), done })); } catch {} };

  const css = `
#tic-w-back{position:fixed;inset:0;z-index:10000;background:rgba(6,14,10,.72);display:grid;place-items:center;padding:14px;animation:ticwf .25s ease}
#tic-w{position:relative;width:min(820px,100%);max-height:calc(100svh - 28px);overflow:auto;display:grid;grid-template-columns:5fr 6fr;background:#fff;color:#14201a;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.5);font:15px/1.5 Inter,system-ui,sans-serif;animation:ticwu .35s cubic-bezier(.2,1.2,.4,1)}
#tic-w .pic{position:relative;background:#14452f url(/poster-2.jpg) center 30%/cover;min-height:100%}
#tic-w .pic::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,69,47,0) 45%,rgba(20,69,47,.92))}
#tic-w .pic span{position:absolute;z-index:1;left:16px;right:16px;bottom:18px;color:#fff;font:400 26px/1.05 Anton,Impact,sans-serif;text-transform:uppercase}
#tic-w .pic span b{color:#ff6a13;font-weight:400;display:block}
#tic-w .main{padding:22px 24px 16px}
#tic-w .tag{display:inline-block;background:#ff6a13;color:#1a0d04;font:800 12px Inter,sans-serif;letter-spacing:.6px;text-transform:uppercase;padding:5px 10px;border-radius:6px;transform:rotate(-2deg)}
#tic-w h2{font:400 32px/1.05 Anton,Impact,sans-serif;text-transform:uppercase;margin:10px 0 6px;color:#14201a}
#tic-w h2 em{font-style:normal;color:#ff6a13}
#tic-w .lead{margin:0 0 12px;color:#33433a}
#tic-w ul.get{margin:0 0 14px;padding:0;list-style:none;display:grid;gap:4px}
#tic-w ul.get li{padding-left:24px;position:relative;font-weight:600;font-size:14px}
#tic-w ul.get li::before{content:"✓";position:absolute;left:0;color:#14452f;font-weight:900}
#tic-w .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#tic-w label{display:block;font-weight:600;font-size:13px;margin:6px 0 3px}
#tic-w input,#tic-w select{width:100%;box-sizing:border-box;border:1px solid #c5d2ca;border-radius:9px;padding:8px 11px;font:inherit;font-size:16px;color:#14201a;background:#fff}
#tic-w fieldset{border:0;padding:0;margin:8px 0 0}
#tic-w legend{font-weight:600;font-size:13px;margin-bottom:5px;padding:0}
#tic-w .chips{display:flex;flex-wrap:wrap;gap:6px}
#tic-w .chips label{margin:0;font-weight:600;font-size:14px;cursor:pointer}
#tic-w .chips input{position:absolute;opacity:0;width:1px;height:1px}
#tic-w .chips span{display:inline-block;padding:7px 11px;border:1.5px solid #c5d2ca;border-radius:999px}
#tic-w .chips input:checked+span{border-color:#ff6a13;background:#fff1e8}
#tic-w .chips input:focus-visible+span{outline:3px solid #ff6a13;outline-offset:2px}
#tic-w .go{margin-top:14px;width:100%;border:0;border-radius:11px;padding:14px;background:#ff6a13;color:#1a0d04;font:800 17px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 20px rgba(255,106,19,.35)}
#tic-w .go:hover{filter:brightness(1.05)}#tic-w .go[disabled]{opacity:.6;cursor:wait}
#tic-w a.go{display:block;text-align:center;text-decoration:none;box-sizing:border-box}
#tic-w .alt{display:block;margin-top:8px;text-align:center;color:#14452f;font-weight:700}
#tic-w .fine{font-size:12px;color:#5d6b63;margin:10px 0 0}#tic-w .fine a{color:#14452f}
#tic-w .no{display:block;margin:8px auto 0;background:none;border:0;color:#5d6b63;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer}
#tic-w .err{color:#c62828;font-size:14px;margin:8px 0 0}
#tic-w .x{position:absolute;z-index:2;right:10px;top:8px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.9);color:#14201a;font-size:24px;line-height:1;cursor:pointer}
#tic-w .hp{position:absolute;left:-9999px}
#tic-w .tic-price{margin:14px 0 0;padding:12px 14px;border-radius:12px;background:#e8f1ec;color:#14201a}
#tic-w .tic-price b{font-size:18px;color:#14201a}
#tic-w :focus-visible{outline:3px solid #ff6a13;outline-offset:2px}
@keyframes ticwf{from{opacity:0}}@keyframes ticwu{from{transform:translateY(24px) scale(.97);opacity:0}}
@media(max-width:700px){#tic-w{grid-template-columns:1fr}#tic-w .pic{min-height:110px;background-position:center 22%}#tic-w .lead{font-size:14px}#tic-w .pic span{font-size:22px}#tic-w .main{padding:18px 18px 16px}#tic-w h2{font-size:27px}#tic-w ul.get{display:none}}
@media(prefers-reduced-motion:reduce){#tic-w-back,#tic-w{animation:none}}`;

  function build() {
    if (document.getElementById("tic-w-back")) return;
    // Only on the landing page view, and not while the help box is open.
    if (/^#(hats|disclaimer|privacy|copyright)/.test(location.hash)) return;
    const help = document.getElementById("tic-help");
    if (help && !help.hidden) return;

    const st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    const back = document.createElement("div");
    back.id = "tic-w-back";
    back.innerHTML = `
<div id="tic-w" role="dialog" aria-modal="true" aria-labelledby="tic-w-h">
<button class="x" type="button" aria-label="Close">×</button>
<div class="pic" aria-hidden="true"><span>Climbing trees.<b>Get paid.</b></span></div>
<div class="main">
<span class="tag">Free download</span>
<h2 id="tic-w-h">Your starter <em>climbing gear</em> checklist</h2>
<p class="lead">Before you spend a dollar on gear, know exactly what to buy first, what to never buy used, and what can wait.</p>
<ul class="get"><li>The full starter kit, item by item</li><li>Saw gear for when you're ready to cut aloft</li><li>Money-saving tips from a working climber</li></ul>
<form novalidate>
<div class="row2">
<div><label for="tic-w-name">First name</label><input id="tic-w-name" name="first_name" autocomplete="given-name" maxlength="60"></div>
<div><label for="tic-w-email">Email</label><input id="tic-w-email" name="email" type="email" autocomplete="email" required maxlength="200"></div>
</div>
<label for="tic-w-phone">Phone <span style="font-weight:400;color:#5d6b63">(optional)</span></label><input id="tic-w-phone" name="phone" type="tel" autocomplete="tel" maxlength="30">
<fieldset><legend>What do you want to do?</legend><div class="chips">
<label><input type="radio" name="path" value="saw"><span>Climb with a saw</span></label>
<label><input type="radio" name="path" value="nosaw"><span>Climb, no saw</span></label>
<label><input type="radio" name="path" value="sales"><span>Sales</span></label>
<label><input type="radio" name="path" value="unsure" checked><span>Not sure yet</span></label>
</div></fieldset>
<label for="tic-w-exp">Your experience</label>
<select id="tic-w-exp" name="experience"><option value="none">Brand new to tree work</option><option value="some">I've done some tree work</option><option value="pro">I already work in trees</option></select>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="err" role="alert" hidden></div>
<button class="go" type="submit">Get my free checklist →</button>
<p class="fine">By signing up you agree to get emails from Trees Into Cashflow about tree climbing and the course. Unsubscribe anytime. We never sell your info. <a href="/#privacy">Privacy</a></p>
<button class="no" type="button">No thanks, just looking</button>
</form></div></div>`;
    document.body.appendChild(back);
    const box = back.querySelector("#tic-w");
    const main = box.querySelector(".main");
    const form = box.querySelector("form");
    const err = box.querySelector(".err");
    const go = box.querySelector(".go");
    const before = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const close = (done) => {
      remember(!!done);
      back.remove();
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      if (before && before.focus) before.focus();
    };
    const onKey = (e) => {
      if (e.key === "Escape") close(false);
      if (e.key === "Tab") { // keep focus inside the popup
        const f = [...box.querySelectorAll("a[href],button,input:not(.hp),select")].filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    box.querySelector(".x").addEventListener("click", () => close(false));
    box.querySelector(".no").addEventListener("click", () => close(false));
    back.addEventListener("click", (e) => { if (e.target === back) close(false); });
    box.querySelector("#tic-w-name").focus({ preventScroll: true });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true;
      const d = Object.fromEntries(new FormData(form));
      d.email = String(d.email).trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { err.textContent = "Please enter a valid email to get your checklist."; err.hidden = false; return; }
      d.page = location.pathname + location.search;
      go.disabled = true;
      go.textContent = "One sec…";
      try {
        const r = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error(String(r.status));
      } catch {
        err.textContent = "That didn't go through. Please try again in a moment.";
        err.hidden = false;
        go.disabled = false;
        go.textContent = "Get my free checklist →";
        return;
      }
      remember(true);
      const name = String(d.first_name || "").trim();
      main.innerHTML = `
<span class="tag">You're in</span>
<h2 id="tic-w-h">Nice work<span class="nm"></span>!</h2>
<p class="lead">Your checklist is ready. Open it now, or print it and take it to the gear shop.</p>
<a class="go" href="/starter-kit.html" target="_blank" rel="noopener">Open my free checklist</a>
<div class="tic-price"><b>Ready to get paid to climb?</b><br>The full course takes you from the ground to paid work: 9 modules and 38 lessons, with or without a chainsaw. ${XMAS_ON ? "<b>🎄 Apply by Dec 25 to lock in <s>$750</s> $597.</b>" : "<b>$750</b>, one time."}</div>
<a class="alt" href="/apply">Apply to join the course →</a>
<button class="no" type="button">Keep looking around</button>`;
      if (name) main.querySelector(".nm").textContent = ", " + name;
      main.querySelector(".no").addEventListener("click", () => close(true));
      main.querySelector(".go").focus();
    });
  }

  // Shows only once the visitor scrolls down to the course section (Jyme, 2026-12-14),
  // and never on top of the game popup or while a game is being played.
  const target = document.getElementById("course") || document.getElementById("fit");
  const busy = () => window.TIC_GAME_POPUP || document.querySelector("#sd-overlay[hidden]") || document.querySelector(".sd-full");
  let shown = false;
  const tryShow = () => {
    if (shown) return;
    if (busy()) { setTimeout(tryShow, 3000); return; }
    shown = true; build();
  };
  const start = () => {
    if (!target) return;
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(tryShow, 1200); }
    }, { rootMargin: "0px 0px -35% 0px" });
    io.observe(target);
  };
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
