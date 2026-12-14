/* "Need help?" support popup for Trees Into Cashflow. Loaded on every page.
   Messages go to /api/support and show on /admin. If saving fails, it offers an email instead. */
(() => {
  if (document.getElementById("tic-help")) return;
  const EMAIL = "jyme@thearboristgroup.com";
  const css = `
#tic-help-btn{position:fixed;right:18px;bottom:18px;z-index:9998;display:flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:12px 18px;background:#ff6a13;color:#1a0d04;font:800 15px Inter,system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.35);cursor:pointer}
#tic-help-btn:hover{transform:translateY(-1px)}#tic-help-btn svg{width:20px;height:20px}
#tic-help{position:fixed;right:18px;bottom:80px;z-index:9999;width:min(370px,calc(100vw - 24px));max-height:calc(100svh - 110px);overflow:auto;background:#fff;color:#14201a;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.4);font:15px/1.5 Inter,system-ui,sans-serif}
#tic-help[hidden]{display:none}
#tic-help header{background:#14452f;color:#fff;padding:16px 18px;border-radius:16px 16px 0 0;position:relative}
#tic-help header b{display:block;font:400 24px Anton,Impact,sans-serif;letter-spacing:.3px}
#tic-help header span{font-size:14px;color:#d3e4d9}
#tic-help .x{position:absolute;right:10px;top:10px;background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}
#tic-help .body{padding:14px 18px 18px}
#tic-help .quick{display:grid;gap:6px;margin:0 0 14px;padding:0;list-style:none}
#tic-help .quick a{display:block;padding:9px 12px;border:1px solid #d6e0da;border-radius:10px;color:#14201a;text-decoration:none;font-weight:600}
#tic-help .quick a:hover{border-color:#ff6a13}
#tic-help label{display:block;font-weight:600;font-size:14px;margin:10px 0 4px}
#tic-help input,#tic-help select,#tic-help textarea{width:100%;box-sizing:border-box;border:1px solid #c5d2ca;border-radius:9px;padding:9px 11px;font:inherit;font-size:16px;color:#14201a;background:#fff}
#tic-help textarea{min-height:96px;resize:vertical}
#tic-help .send{margin-top:12px;width:100%;border:0;border-radius:10px;padding:12px;background:#ff6a13;color:#1a0d04;font:800 16px Inter,system-ui,sans-serif;cursor:pointer}
#tic-help .send[disabled]{opacity:.6;cursor:wait}
#tic-help .note{font-size:13px;color:#4b5a52;margin:10px 0 0}#tic-help .note a{color:#14452f}
#tic-help .err{color:#c62828;font-size:14px;margin:8px 0 0}
#tic-help .done{text-align:center;padding:10px 0}#tic-help .done b{display:block;font-size:20px;margin-bottom:6px}
#tic-help .hp{position:absolute;left:-9999px}
#tic-help :focus-visible,#tic-help-btn:focus-visible{outline:3px solid #ff6a13;outline-offset:2px}
@media(max-width:600px){#tic-help-btn{right:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:46px;height:46px;padding:0;justify-content:center;opacity:.92}#tic-help-btn .t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}#tic-help{left:8px;right:8px;width:auto;bottom:66px;max-height:calc(100svh - 84px);overscroll-behavior:contain}body{padding-bottom:64px}}
@media print{#tic-help-btn,#tic-help{display:none}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const btn = document.createElement("button");
  btn.id = "tic-help-btn";
  btn.type = "button";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "tic-help");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span class="t">Need help?</span>';

  const box = document.createElement("div");
  box.id = "tic-help";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-labelledby", "tic-help-title");
  box.innerHTML = `
<header><b id="tic-help-title">How can we help?</b><span>Send a message and we'll email you back, usually within a day.</span>
<button class="x" type="button" aria-label="Close">×</button></header>
<div class="body">
<ul class="quick">
<li><a href="/forgot-password">I can't log in or forgot my password</a></li>
<li><a href="/#faq">Common questions about the course</a></li>
<li><a href="/#disclaimer">Safety disclaimer and refunds</a></li>
</ul>
<form novalidate>
<label for="tic-h-name">Your name</label><input id="tic-h-name" name="name" autocomplete="name" maxlength="100">
<label for="tic-h-email">Your email</label><input id="tic-h-email" name="email" type="email" autocomplete="email" required maxlength="200">
<label for="tic-h-topic">What's it about?</label>
<select id="tic-h-topic" name="topic"><option value="course">The course or guide</option><option value="login">Logging in</option><option value="payment">Payment or receipt</option><option value="hats">Cowboy hats</option><option value="other">Something else</option></select>
<label for="tic-h-msg">Message</label><textarea id="tic-h-msg" name="message" required maxlength="4000"></textarea>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="err" role="alert" hidden></div>
<button class="send" type="submit">Send message</button>
<p class="note">Or email <a href="mailto:${EMAIL}">${EMAIL}</a></p>
</form></div>`;

  document.body.append(btn, box);
  const form = box.querySelector("form");
  const err = box.querySelector(".err");
  const send = box.querySelector(".send");
  const bodyEl = box.querySelector(".body");

  // Phones: when the keyboard opens, keep the whole form inside the visible area (it scrolls inside).
  const phone = () => matchMedia("(max-width:600px)").matches;
  const vv = window.visualViewport;
  const fit = () => {
    if (box.hidden || !phone() || !vv) { box.style.top = box.style.bottom = box.style.maxHeight = ""; return; }
    const kb = window.innerHeight - vv.height > 120; // keyboard is up
    if (kb) { box.style.top = vv.offsetTop + 8 + "px"; box.style.bottom = "auto"; box.style.maxHeight = vv.height - 16 + "px"; }
    else { box.style.top = box.style.bottom = box.style.maxHeight = ""; }
  };
  if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); }
  box.addEventListener("focusin", (e) => { if (phone()) setTimeout(() => { fit(); e.target.scrollIntoView({ block: "nearest" }); }, 350); });
  const open = (v) => {
    box.hidden = !v;
    btn.setAttribute("aria-expanded", String(v));
    fit();
    if (v && phone()) return; // don't pop the keyboard open on phones until they tap a field
    if (v) (box.querySelector("#tic-h-email").value ? box.querySelector("#tic-h-msg") : box.querySelector("#tic-h-name")).focus();
    else btn.focus();
  };
  btn.addEventListener("click", () => open(box.hidden));
  box.querySelector(".x").addEventListener("click", () => open(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) open(false); });
  // Any link or button with data-help opens the popup too.
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-help]");
    if (t) { e.preventDefault(); open(true); }
  });

  const showErr = (html) => { err.innerHTML = html; err.hidden = false; };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.hidden = true;
    const d = Object.fromEntries(new FormData(form));
    d.email = String(d.email).trim();
    d.message = String(d.message).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return showErr("Please enter a valid email so we can reply.");
    if (!d.message) return showErr("Please type your message.");
    d.page = location.pathname + location.hash;
    send.disabled = true;
    send.textContent = "Sending…";
    try {
      const r = await fetch("/api/support", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error(String(r.status));
      bodyEl.innerHTML = '<div class="done"><b>Message sent 👍</b>We\'ll email you back at <span></span>.</div>';
      bodyEl.querySelector("span").textContent = d.email;
    } catch {
      const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Help: " + d.topic)}&body=${encodeURIComponent(d.message + "\n\n" + (d.name || "") + "\n" + d.email)}`;
      showErr(`We couldn't send that just now. <a href="${mail}">Email it instead</a>.`);
      send.disabled = false;
      send.textContent = "Send message";
    }
  });
})();
