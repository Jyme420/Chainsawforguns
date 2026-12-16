/* Widowmaker Run pops up as soon as someone lands on the home page (once per visit).
   Moves the game from the #play section into a popup; closing puts it back.
   The welcome popup waits until this one is closed. */
(() => {
  const KEY = "tic-game-pop";
  const mount = document.getElementById("sawdodge");
  if (!mount || /[?&]nopopup\b/.test(location.search)) return;
  try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, "1"); } catch {}
  window.TIC_GAME_POPUP = true;
  const home = mount.parentNode, next = mount.nextSibling;

  const css = `
#tic-g-back{position:fixed;inset:0;z-index:10000;background:rgba(4,12,8,.82);display:grid;place-items:center;padding:10px;animation:ticgf .25s ease}
#tic-g{position:relative;width:min(600px,100%);max-height:calc(100svh - 20px);overflow:auto;background:linear-gradient(160deg,#0b241a,#14452f);color:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.6);padding:16px 14px 12px;font:15px/1.45 Inter,system-ui,sans-serif;animation:ticgu .35s cubic-bezier(.2,1.2,.4,1)}
#tic-g .x{position:absolute;top:8px;right:8px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:20px;cursor:pointer}
#tic-g .tag{display:inline-block;background:#ff6a13;color:#1a0d04;font:800 12px Inter,sans-serif;letter-spacing:.6px;text-transform:uppercase;padding:4px 9px;border-radius:6px;transform:rotate(-2deg)}
#tic-g h2{font:400 30px/1.05 Anton,Impact,sans-serif;text-transform:uppercase;margin:8px 40px 4px 0}
#tic-g h2 em{font-style:normal;color:#ff6a13}
#tic-g .sub{margin:0 0 10px;color:#d3e4d9;font-size:14px}
#tic-g .sd-wrap{max-width:max(280px,min(100%,calc(100svh - 250px)))}
#tic-g .sd-overlay{gap:6px;padding:12px}
#tic-g .sd-overlay h3{font-size:clamp(26px,9vmin,40px);line-height:1}
#tic-g .sd-overlay p{font-size:13.5px;line-height:1.35}
#tic-g .sd-overlay small,#tic-g .sd-overlay .sd-help{font-size:11.5px}
#tic-g .sd-hud{font-size:14px;padding-bottom:6px}
@media (hover:none),(pointer:coarse){
  #tic-g .sd-wrap{max-width:max(280px,min(100%,calc(100svh - 190px)))}
}
@media (max-width:600px){
  #tic-g-back{padding:0}
  #tic-g{width:100%;height:100svh;max-height:none;border-radius:0;padding:calc(10px + env(safe-area-inset-top)) 12px calc(8px + env(safe-area-inset-bottom))}
  #tic-g h2{font-size:23px;margin:6px 44px 2px 0}
  #tic-g .tag{font-size:11px}
  #tic-g .sub{font-size:13px;margin-bottom:6px}
  #tic-g .later{margin-top:6px}
}
#tic-g .sd-board{display:none}
#tic-g .later{display:block;margin:10px auto 0;background:none;border:0;color:#a9c4b3;font:600 14px Inter,sans-serif;text-decoration:underline;cursor:pointer}
#tic-g.playing .tag,#tic-g.playing h2,#tic-g.playing .sub,#tic-g.playing .later{display:none}
#tic-g.playing{display:flex;flex-direction:column;justify-content:center}
@keyframes ticgf{from{opacity:0}}@keyframes ticgu{from{transform:translateY(24px) scale(.96);opacity:0}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const back = document.createElement("div"); back.id = "tic-g-back";
  back.innerHTML = `<div id="tic-g" role="dialog" aria-modal="true" aria-labelledby="tic-g-h">
<button class="x" type="button" aria-label="Close">✕</button>
<span class="tag">Your first game is free</span>
<h2 id="tic-g-h">Can you beat <em>the instructor?</em></h2>
<p class="sub">Dodge the widowmakers, grab the chainsaw. <b class="beat">Score to beat: 12,450.</b></p>
<div class="slot"></div>
<button class="later" type="button">Skip and see the course</button></div>`;
  const box = back.querySelector("#tic-g");
  back.querySelector(".slot").appendChild(mount);
  fetch("/api/game/leaderboard", { credentials: "same-origin" }).then((r) => r.json()).then((d) => {
    const s = d && d.toBeat && d.toBeat.score;
    if (s) back.querySelector(".beat").textContent = "Score to beat: " + Number(s).toLocaleString() + ".";
  }).catch(() => {});

  const kick = () => requestAnimationFrame(() => dispatchEvent(new Event("resize")));
  // Size the board so the whole popup (title, board, arrows, skip link) fits the visible screen, nothing cut off.
  let fitting = false;
  function fitBoard() {
    if (fitting || !back.isConnected) return;
    const wrap = mount.querySelector(".sd-wrap");
    if (!wrap || wrap.classList.contains("sd-full")) return;
    fitting = true;
    wrap.style.maxWidth = "";
    const avail = (window.visualViewport ? visualViewport.height : innerHeight) - (matchMedia("(max-width:600px)").matches ? 0 : 20);
    const over = box.scrollHeight - Math.min(avail, box.clientHeight);
    const stage = wrap.querySelector(".sd-stage");
    if (over > 0 && stage) wrap.style.maxWidth = Math.max(220, stage.getBoundingClientRect().width - over - 2) + "px";
    dispatchEvent(new Event("resize"));
    fitting = false;
  }
  const refit = () => requestAnimationFrame(fitBoard);
  // While a game is on, hide the title so the board can use the whole popup.
  const ov = mount.querySelector("#sd-overlay");
  if (ov) new MutationObserver(() => { box.classList.toggle("playing", ov.hidden && !mount.querySelector(".sd-gate:not([hidden])")); refit(); }).observe(ov, { attributes: true, attributeFilter: ["hidden"] });
  addEventListener("resize", () => { if (!fitting) refit(); });
  if (window.visualViewport) visualViewport.addEventListener("resize", refit);
  function close() {
    if (!back.isConnected) return;
    const full = mount.querySelector(".sd-full"); if (full) { const fs = mount.querySelector("#sd-fs"); if (fs) fs.click(); }
    const w = mount.querySelector(".sd-wrap"); if (w) w.style.maxWidth = "";
    home.insertBefore(mount, next);
    back.remove(); document.documentElement.style.overflow = "";
    window.TIC_GAME_POPUP = false; kick();
    dispatchEvent(new Event("tic-game-closed"));
  }
  back.querySelector(".x").addEventListener("click", close);
  back.querySelector(".later").addEventListener("click", () => { close(); const c = document.getElementById("fit") || document.getElementById("enroll"); if (c) c.scrollIntoView({ behavior: "smooth" }); });
  back.addEventListener("click", (e) => { if (e.target === back) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && back.isConnected && !mount.querySelector(".sd-full")) close(); });

  document.body.appendChild(back);
  document.documentElement.style.overflow = "hidden";
  kick(); setTimeout(refit, 60); setTimeout(refit, 600);
  window.TIC_GAME_CLOSE = close;
})();
