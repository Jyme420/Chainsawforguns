/*! Widowmaker Run. Copyright (c) Jyme Mclaurin / Trees Into Cashflow (treesintocashflow.com). All rights reserved. Not licensed for use on any other website. */
/* Widowmaker Run: a maze game for the Trees Into Cashflow home page.
   The climber collects pine cones and dodges widowmakers (dead limbs). Grab a chainsaw to cut them down for points.
   Mounts into <div id="sawdodge">. No libraries. */
(() => {
  const mount = document.getElementById("sawdodge");
  if (!mount) return;
  // Only runs on the official site (and local previews).
  const host = location.hostname;
  if (!/(^|\.)treesintocashflow\.com$|\.workers\.dev$|^localhost$|^127\.0\.0\.1$|^$/.test(host)) {
    mount.innerHTML = '<p style="color:#fff">Play Widowmaker Run at <a href="https://treesintocashflow.com" style="color:#ff6a13">treesintocashflow.com</a></p>';
    return;
  }

  const MAP = [
    "#####################",
    "#o........#........o#",
    "#.###.###.#.###.###.#",
    "#...................#",
    "#.###.#.#####.#.###.#",
    "#.....#...#...#.....#",
    "#####.###.#.###.#####",
    "#####.#.......#.#####",
    "#####.#.##-##.#.#####",
    "......#.#HHH#.#......",
    "#####.#.#####.#.#####",
    "#####.#.......#.#####",
    "#####.#.#####.#.#####",
    "#.........#.........#",
    "#.###.###.#.###.###.#",
    "#o..#...........#..o#",
    "###.#.#.#####.#.#.###",
    "#.....#...#...#.....#",
    "#.#######.#.#######.#",
    "#...................#",
    "#####################",
  ];
  const W = MAP[0].length, H = MAP.length;
  const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const OPP = { up: "down", down: "up", left: "right", right: "left" };
  const ORDER = ["up", "left", "down", "right"];
  const SHED = { x: 10, y: 9 }, DOOR = { x: 10, y: 7 };
  const START = { x: 10, y: 15 };
  const COLORS = ["#ff6a13", "#ffb703", "#e63946", "#f4a261"];
  
  // ---------- DOM ----------
  mount.innerHTML = `
    <div class="sd-wrap">
      <div class="sd-hud"><span>Score <b id="sd-score">0</b></span><span>Best <b id="sd-best">0</b></span><span>Level <b id="sd-level">1</b></span><span id="sd-lives" aria-label="Lives"></span><button class="sd-fs" id="sd-fs" type="button" aria-label="Full screen">⛶</button></div>
      <div class="sd-stage">
        <canvas id="sd-canvas" width="420" height="420" aria-label="Widowmaker Run game board"></canvas>
        <div class="sd-overlay" id="sd-overlay">
          <h3>Widowmaker Run</h3>
          <p>Collect every pine cone. Dodge the <b>widowmakers</b>, the dead limbs that hunt climbers.<br>Grab a <b>chainsaw</b> and cut them down for big points.</p>
          <button class="sd-play" id="sd-play">Play</button>
          <p class="sd-keys">Arrow keys or WASD on a computer. Swipe or use the buttons on a phone.</p>
        </div>
      </div>
      <div class="sd-pad" aria-hidden="true">
        <button data-d="up">▲</button><button data-d="left">◀</button><button data-d="down">▼</button><button data-d="right">▶</button>
      </div>
      <div class="sd-board" id="sd-board" aria-live="polite"></div>
    </div>`;
  const css = document.createElement("style");
  css.textContent = `
    .sd-wrap{max-width:460px;margin:0 auto;user-select:none;-webkit-user-select:none}
    .sd-hud{display:flex;justify-content:space-between;gap:8px;font:600 15px Inter,sans-serif;color:#d3e4d9;padding:0 4px 8px}
    .sd-hud b{color:#ff6a13;font:400 20px Anton,Impact,sans-serif;margin-left:4px}
    .sd-stage{position:relative;border-radius:14px;overflow:hidden;box-shadow:0 0 0 4px #ff6a13,0 20px 50px rgba(0,0,0,.4)}
    #sd-canvas{display:block;width:100%;height:auto;background:#0b241a;touch-action:none}
    .sd-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;padding:20px;background:rgba(8,26,18,.82);color:#fff}
    .sd-overlay[hidden]{display:none}
    .sd-overlay h3{font:400 44px Anton,Impact,sans-serif;margin:0;color:#ff6a13;text-transform:uppercase}
    .sd-overlay p{margin:0;color:#d3e4d9;max-width:30ch}
    .sd-keys{font-size:13px;opacity:.8}
    .sd-play{background:#ff6a13;color:#1a0d04;border:0;border-radius:12px;font:800 18px Inter,sans-serif;padding:14px 34px;cursor:pointer;box-shadow:0 8px 24px rgba(255,106,19,.4)}
    .sd-pad{display:grid;grid-template-columns:repeat(3,64px);grid-template-areas:". u ." "l d r";gap:8px;justify-content:center;margin-top:14px}
    .sd-pad button{height:54px;border-radius:12px;border:0;background:#1d5a3e;color:#fff;font-size:20px;touch-action:manipulation}
    .sd-pad [data-d=up]{grid-area:u}.sd-pad [data-d=left]{grid-area:l}.sd-pad [data-d=down]{grid-area:d}.sd-pad [data-d=right]{grid-area:r}
    @media (hover:hover) and (pointer:fine){.sd-pad{display:none}}
    .sd-hud{align-items:center}
    .sd-fs{background:#1d5a3e;color:#fff;border:0;border-radius:8px;width:36px;height:32px;font-size:18px;cursor:pointer;line-height:1}
    .sd-fs:hover{background:#ff6a13;color:#1a0d04}
    .sd-wrap.sd-full{position:fixed;inset:0;z-index:10001;max-width:none;margin:0;background:#06140e;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;overflow:auto}
    .sd-full .sd-hud,.sd-full .sd-stage{width:min(96vw,calc(100svh - 120px))}
    .sd-full .sd-board{display:none}
    .sd-wrap.sd-full{padding:calc(10px + env(safe-area-inset-top)) calc(10px + env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) calc(10px + env(safe-area-inset-left))}
    @media (hover:none),(pointer:coarse){.sd-wrap{max-width:min(460px,max(260px,calc(100svh - 210px)))}}
    @media (hover:none),(pointer:coarse){
      .sd-full .sd-hud,.sd-full .sd-stage,.sd-full .sd-pad{width:min(calc(100vw - 16px),calc(100svh - 250px))}
      .sd-wrap.sd-full{padding-left:8px;padding-right:8px}
      .sd-pad{grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px;max-width:100%}
      .sd-pad button{height:64px;font-size:28px;border-radius:14px;-webkit-tap-highlight-color:transparent}
      .sd-pad button:active,.sd-pad button.on{background:#ff6a13;color:#1a0d04}
    }
    .sd-overlay .sd-alt{background:none;border:2px solid #fff;color:#fff;border-radius:12px;font:700 15px Inter,sans-serif;padding:10px 20px;cursor:pointer;text-decoration:none}
    .sd-gate{position:absolute;inset:0;z-index:3;overflow:auto;display:flex;flex-direction:column;justify-content:center;gap:7px;padding:14px 16px;background:rgba(8,26,18,.95);color:#fff;text-align:center;font:14px/1.4 Inter,sans-serif}
    .sd-gate[hidden]{display:none}
    .sd-gate h3{font:400 30px/1 Anton,Impact,sans-serif;margin:0;color:#ff6a13;text-transform:uppercase}
    .sd-gate p{margin:0 auto 2px;color:#d3e4d9;max-width:34ch}
    .sd-gate .r{display:grid;grid-template-columns:1fr 1fr;gap:7px}
    .sd-gate input{width:100%;box-sizing:border-box;border:0;border-radius:9px;padding:9px 11px;font:16px Inter,sans-serif;color:#14201a;background:#fff}
    .sd-gate button{background:#ff6a13;color:#1a0d04;border:0;border-radius:10px;font:800 16px Inter,sans-serif;padding:11px;cursor:pointer}
    .sd-gate small{color:#a9c4b3;font-size:11.5px}
    .sd-gate .err{color:#ffb703;font-weight:700;min-height:1em}
    .sd-gate .hp{position:absolute;left:-9999px}
    .sd-overlay .sd-left{font-size:13px;color:#ffb703;font-weight:700}
    .sd-board{margin-top:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:14px 16px;color:#d3e4d9;font:15px/1.45 Inter,sans-serif}
    .sd-board:empty{display:none}
    .sd-board h4{margin:0 0 10px;font:400 22px Anton,Impact,sans-serif;color:#fff;text-transform:uppercase;letter-spacing:.3px}
    .sd-board ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}
    .sd-board li{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.18)}
    .sd-board li.me{box-shadow:0 0 0 2px #ff6a13}
    .sd-board .rk{width:22px;text-align:center;font:400 18px Anton,Impact,sans-serif;color:#a9b8ae}
    .sd-board li:first-child .rk{color:#ffb703}
    .sd-board img,.sd-board .av{width:32px;height:32px;border-radius:50%;object-fit:cover;flex:none;display:grid;place-items:center;background:#1d5a3e;font-size:18px}
    .sd-board .nm{flex:1;font-weight:600;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .sd-board em{font-style:normal;font-size:11px;font-weight:800;background:#ff6a13;color:#1a0d04;border-radius:999px;padding:2px 7px;margin-left:6px;text-transform:uppercase}
    .sd-board .sc{font:400 20px Anton,Impact,sans-serif;color:#ff6a13}
    .sd-board p{margin:10px 0 0}.sd-board a{color:#ff6a13;font-weight:700}`;
  document.head.appendChild(css);

  const cv = document.getElementById("sd-canvas");
  const ctx = cv.getContext("2d");
  const $ = (id) => document.getElementById(id);
  const overlay = $("sd-overlay");

  // ---------- state ----------
  let grid, cones, T, best = +localStorage.getItem("sd-best") || 0;
  let player, saws, score, lives, level, frightUntil, chain, running = false, last = 0, modeTimer, scatter, deathAt = 0, readyUntil = 0, msg = "";
  $("sd-best").textContent = best;

  function resize() {
    const css = cv.clientWidth || 420;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(css * dpr); cv.height = Math.round(css * dpr * H / W);
    T = cv.width / W;
  }

  const cell = (x, y) => (y < 0 || y >= H ? "#" : MAP[y][(x + W) % W]);
  const openFor = (x, y, saw) => { const c = cell(x, y); return c !== "#" && (saw || (c !== "H" && c !== "-")); };

  function newLevel() {
    grid = MAP.map((r) => r.split(""));
    cones = 0;
    grid.forEach((r, y) => r.forEach((c, x) => { if (c === "." || c === "o") cones++; }));
    // no cones in the shed lane rows around the door
    resetActors();
  }
  function resetActors() {
    player = { x: START.x, y: START.y, dir: "left", next: "left", speed: 6.2 + level * 0.25 };
    saws = [0, 1, 2, 3].map((i) => ({
      i, x: i === 0 ? DOOR.x : SHED.x - 1 + (i % 3), y: i === 0 ? DOOR.y : SHED.y, dir: i === 0 ? "left" : "up",
      state: i === 0 ? "out" : "home", releaseAt: performance.now() + 1500 + i * 2800 / Math.min(level, 3), speed: 5.2 + level * 0.3,
    }));
    frightUntil = 0; chain = 0; scatter = true; modeTimer = performance.now() + 6000;
    readyUntil = performance.now() + 1400; msg = "Ready!";
  }
  function start() {
    // Phones: playing on the page goes full screen so the board is as big as possible (Jyme, 2026-12-16).
    if (matchMedia("(hover:none),(pointer:coarse)").matches && !window.TIC_APP && !window.TIC_GAME_POPUP && !wrap.classList.contains("sd-full")) setFull(true);
    score = 0; lives = 3; level = 1;
    newLevel(); hud();
    overlay.hidden = true; running = true; last = performance.now();
    cv.focus?.();
    requestAnimationFrame(loop);
  }
  function hud() {
    $("sd-score").textContent = score; $("sd-level").textContent = level;
    $("sd-lives").innerHTML = "🤠".repeat(Math.max(0, lives));
    if (score > best) { best = score; localStorage.setItem("sd-best", best); $("sd-best").textContent = best; }
  }

  // ---------- movement ----------
  const atCenter = (e) => Math.abs(e.x - Math.round(e.x)) < 0.001 && Math.abs(e.y - Math.round(e.y)) < 0.001;
  function step(e, dist, saw) {
    while (dist > 0) {
      const cx = Math.round(e.x), cy = Math.round(e.y);
      if (atCenter(e)) {
        e.x = cx; e.y = cy;
        if (saw) chooseSawDir(e); else if (e.next && openFor(cx + DIRS[e.next][0], cy + DIRS[e.next][1], false)) e.dir = e.next;
        const [dx, dy] = DIRS[e.dir];
        if (!openFor(cx + dx, cy + dy, saw)) return;
      }
      const [dx, dy] = DIRS[e.dir];
      // distance to the next tile center along the current direction
      const tx = dx ? (dx > 0 ? Math.floor(e.x) + 1 : Math.ceil(e.x) - 1) : e.x;
      const ty = dy ? (dy > 0 ? Math.floor(e.y) + 1 : Math.ceil(e.y) - 1) : e.y;
      const toNext = Math.abs(tx - e.x) + Math.abs(ty - e.y) || 1;
      const d = Math.min(dist, toNext);
      e.x += dx * d; e.y += dy * d; dist -= d;
      if (Math.abs(e.x - Math.round(e.x)) < 1e-6) e.x = Math.round(e.x);
      if (Math.abs(e.y - Math.round(e.y)) < 1e-6) e.y = Math.round(e.y);
      if (e.x < -0.5) e.x += W; if (e.x > W - 0.5) e.x -= W; // tunnel
    }
  }
  function sawTarget(s) {
    if (s.state === "dead") return SHED;
    if (s.state === "home") return { x: SHED.x, y: SHED.y };
    if (s.state === "leaving") return DOOR;
    if (scatter) return [{ x: 19, y: 0 }, { x: 1, y: 0 }, { x: 19, y: 20 }, { x: 1, y: 20 }][s.i];
    const p = { x: Math.round(player.x), y: Math.round(player.y) };
    const [dx, dy] = DIRS[player.dir];
    if (s.i === 1) return { x: p.x + dx * 4, y: p.y + dy * 4 };
    if (s.i === 2) { const a = saws[0]; return { x: p.x * 2 - Math.round(a.x) + dx * 2, y: p.y * 2 - Math.round(a.y) + dy * 2 }; }
    if (s.i === 3 && Math.hypot(s.x - p.x, s.y - p.y) < 7) return { x: 1, y: 20 };
    return p;
  }
  function chooseSawDir(s) {
    const cx = Math.round(s.x), cy = Math.round(s.y);
    if (s.state === "leaving" && cx === DOOR.x && cy === DOOR.y) s.state = "out";
    if (s.state === "dead" && cx === SHED.x && cy === SHED.y) { s.state = "leaving"; }
    let opts = ORDER.filter((d) => d !== OPP[s.dir] && openFor(cx + DIRS[d][0], cy + DIRS[d][1], s.state !== "out" || false));
    // once out, saws can't go back through the door
    if (s.state === "out") opts = opts.filter((d) => cell(cx + DIRS[d][0], cy + DIRS[d][1]) !== "-");
    if (!opts.length) opts = ORDER.filter((d) => openFor(cx + DIRS[d][0], cy + DIRS[d][1], true));
    if (s.state === "out" && performance.now() < frightUntil && !s.caught) { s.dir = opts[(Math.random() * opts.length) | 0]; return; }
    const t = sawTarget(s);
    opts.sort((a, b) => Math.hypot(cx + DIRS[a][0] - t.x, cy + DIRS[a][1] - t.y) - Math.hypot(cx + DIRS[b][0] - t.x, cy + DIRS[b][1] - t.y));
    s.dir = opts[0];
  }

  // ---------- loop ----------
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (document.hidden) { requestAnimationFrame(loop); return; }
    if (deathAt) { if (now - deathAt > 1400) { deathAt = 0; if (lives <= 0) return gameOver(); resetActors(); } draw(now); requestAnimationFrame(loop); return; }
    if (now < readyUntil) { draw(now); requestAnimationFrame(loop); return; }
    msg = "";
    if (now > modeTimer && now > frightUntil) { scatter = !scatter; modeTimer = now + (scatter ? 5000 : 18000); saws.forEach((s) => { if (s.state === "out") s.dir = OPP[s.dir]; }); }

    step(player, player.speed * dt, false);
    const px = Math.round(player.x), py = Math.round(player.y);
    const c = grid[py]?.[(px + W) % W];
    if (c === "." || c === "o") {
      grid[py][(px + W) % W] = " "; cones--;
      if (c === ".") score += 10;
      else { score += 50; frightUntil = now + Math.max(3000, 8000 - level * 700); chain = 0; saws.forEach((s) => { if (s.state === "out") { s.dir = OPP[s.dir]; s.caught = false; } }); }
      hud();
      if (cones === 0) { level++; hud(); newLevel(); msg = "Level " + level; return requestAnimationFrame(loop); }
    }
    const fright = now < frightUntil;
    for (const s of saws) {
      if (s.state === "home" && now > s.releaseAt) s.state = "leaving";
      if (s.state === "home") continue;
      const sp = s.state === "dead" ? 11 : fright && s.state === "out" && !s.caught ? s.speed * 0.55 : s.x < 1 || s.x > W - 2 ? s.speed * 0.6 : s.speed;
      step(s, sp * dt, true);
      if (s.state === "out" && Math.hypot(s.x - player.x, s.y - player.y) < 0.65) {
        if (fright && !s.caught) { chain++; score += 200 * 2 ** (chain - 1); s.state = "dead"; s.caught = true; hud(); }
        else { lives--; hud(); deathAt = now; msg = lives > 0 ? "Look up! Widowmaker!" : ""; }
      }
    }
    draw(now);
    requestAnimationFrame(loop);
  }
  function gameOver() {
    running = false; draw(performance.now());
    overlay.hidden = false;
    overlay.querySelector("h3").textContent = "Game over";
    overlay.querySelector("p").innerHTML = `You scored <b>${score}</b>. Best: <b>${best}</b>.<br>In real life, always look up for dead limbs before you climb.`;
    $("sd-play").textContent = "Play again";
    const n = loggedIn || unlocked() ? null : Math.max(0, FREE - anonUsed());
    overlay.querySelectorAll(".sd-left,.sd-dl").forEach((x) => x.remove());
    if (n != null) { const sp = el("span", "sd-left", n > 0 ? `${n} free game${n === 1 ? "" : "s"} left` : "Free game used: sign up free to keep playing"); overlay.querySelector("p").after(sp); }
    postScore(score);
  }

  // ---------- drawing ----------
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
  function draw(now) {
    ctx.fillStyle = "#0b241a"; ctx.fillRect(0, 0, cv.width, cv.height);
    // hedges
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = MAP[y][x];
      if (c === "#") {
        ctx.fillStyle = "#1d5a3e"; rr(x * T + 1, y * T + 1, T - 2, T - 2, T * 0.28); ctx.fill();
        ctx.fillStyle = "#2b7a52"; ctx.beginPath(); ctx.arc(x * T + T * 0.35, y * T + T * 0.35, T * 0.16, 0, 7); ctx.fill();
      } else if (c === "-") { ctx.fillStyle = "#8a5a3b"; ctx.fillRect(x * T, y * T + T * 0.42, T, T * 0.16); }
      else if (c === "H") { ctx.fillStyle = "#14301f"; ctx.fillRect(x * T, y * T, T, T); }
      const g = grid?.[y]?.[x];
      if (g === ".") cone(x * T + T / 2, y * T + T / 2, T * 0.16);
      if (g === "o") sawIcon(x * T + T / 2, y * T + T / 2 + Math.sin(now / 200) * T * 0.06, T * 0.36);
    }
    if (!player) return;
    const fright = now < frightUntil, blink = fright && frightUntil - now < 1500 && Math.floor(now / 160) % 2;
    for (const s of saws) saw(s, fright && s.state === "out" && !s.caught, blink, now);
    climber(player, now);
    ctx.font = `${T * 0.42}px Inter, sans-serif`; ctx.textAlign = "right"; ctx.fillStyle = "rgba(255,255,255,.45)";
    ctx.fillText("© Trees Into Cashflow · treesintocashflow.com", cv.width - T * 0.3, cv.height - T * 0.3);
    ctx.textAlign = "left";
    if (msg) {
      ctx.font = `${T * 1.1}px Anton, Impact, sans-serif`; ctx.textAlign = "center"; ctx.fillStyle = "#ff6a13";
      ctx.fillText(msg, cv.width / 2, (DOOR.y + 4.75) * T);
    }
  }
  function cone(x, y, r) {
    ctx.fillStyle = "#b5703a"; ctx.beginPath(); ctx.ellipse(x, y, r * 0.8, r * 1.15, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = "#6e3f1d"; ctx.lineWidth = Math.max(1, r * 0.25);
    ctx.beginPath(); ctx.moveTo(x - r * 0.6, y - r * 0.3); ctx.lineTo(x + r * 0.6, y - r * 0.3); ctx.moveTo(x - r * 0.6, y + r * 0.35); ctx.lineTo(x + r * 0.6, y + r * 0.35); ctx.stroke();
  }
  function sawIcon(x, y, r) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
    ctx.fillStyle = "#cfd4da"; rr(-r * 0.05, -r * 0.18, r * 1.05, r * 0.36, r * 0.18); ctx.fill();
    ctx.fillStyle = "#ff6a13"; rr(-r * 0.85, -r * 0.42, r * 0.85, r * 0.84, r * 0.2); ctx.fill();
    ctx.fillStyle = "#222"; rr(-r * 0.8, -r * 0.6, r * 0.55, r * 0.18, r * 0.08); ctx.fill();
    ctx.restore();
  }
  function climber(p, now) {
    const x = (p.x + 0.5) * T, y = (p.y + 0.5) * T, r = T * 0.42, bob = Math.sin(now / 90) * T * 0.04;
    const face = deathAt ? Math.max(0.2, 1 - (now - deathAt) / 1200) : 1;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(face, face);
    ctx.fillStyle = "#1f2937"; ctx.fillRect(-r * 0.55, r * 0.15, r * 1.1, r * 0.75); // shirt
    ctx.fillStyle = "#6b4226"; ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, 7); ctx.fill(); // face
    const fx = DIRS[p.dir][0] * r * 0.18, fy = DIRS[p.dir][1] * r * 0.12;
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-r * 0.18 + fx, -r * 0.02 + fy, r * 0.11, 0, 7); ctx.arc(r * 0.18 + fx, -r * 0.02 + fy, r * 0.11, 0, 7); ctx.fill();
    ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(-r * 0.18 + fx * 1.3, fy * 1.3, r * 0.055, 0, 7); ctx.arc(r * 0.18 + fx * 1.3, fy * 1.3, r * 0.055, 0, 7); ctx.fill();
    ctx.fillStyle = "#111"; // cowboy hat
    ctx.beginPath(); ctx.ellipse(0, -r * 0.42, r * 0.95, r * 0.2, 0, 0, 7); ctx.fill();
    rr(-r * 0.45, -r * 0.95, r * 0.9, r * 0.55, r * 0.2); ctx.fill();
    ctx.fillStyle = "#ff6a13"; ctx.fillRect(-r * 0.45, -r * 0.55, r * 0.9, r * 0.1);
    if (performance.now() < frightUntil) { ctx.translate(r * 0.75, r * 0.45); ctx.scale(0.7, 0.7); ctx.rotate(Math.sin(now / 40) * 0.1); ctx.translate(-r * 0.2, 0); sawIcon(0, 0, r * 0.7); }
    ctx.restore();
  }
  function saw(s, scared, blink, now) {
    if (s.state === "home" && Math.floor(now / 400) % 2) s.y = SHED.y; // idle
    const x = (s.x + 0.5) * T, y = (s.y + 0.5) * T, r = T * 0.46;
    ctx.save(); ctx.translate(x, y);
    if (s.state === "dead") { // cut into rounds, rolling back to the brush pile
      ctx.fillStyle = "#c08a55"; ctx.strokeStyle = "#6e3f1d"; ctx.lineWidth = r * 0.1;
      [[-0.3, 0.1], [0.3, 0.1], [0, -0.3]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a * r, b * r, r * 0.28, 0, 7); ctx.fill(); ctx.stroke(); });
      ctx.restore(); return;
    }
    const wob = scared ? Math.sin(now / 50) * 0.2 : Math.sin(now / 300 + s.i) * 0.08;
    ctx.rotate(wob);
    const bark = scared ? (blink ? "#fff" : "#9a8f80") : ["#e0a96d", "#d08c5a", "#eec08a", "#c97f4f"][s.i];
    ctx.strokeStyle = bark; ctx.lineCap = "round";
    ctx.strokeStyle = "#2a1709"; ctx.lineWidth = r * 0.7; ctx.beginPath(); ctx.moveTo(-r * 0.75, r * 0.55); ctx.lineTo(r * 0.55, -r * 0.45); ctx.stroke();
    ctx.strokeStyle = bark;
    ctx.lineWidth = r * 0.55; ctx.beginPath(); ctx.moveTo(-r * 0.75, r * 0.55); ctx.lineTo(r * 0.55, -r * 0.45); ctx.stroke(); // main limb
    ctx.lineWidth = r * 0.2; ctx.beginPath();
    ctx.moveTo(-r * 0.15, r * 0.05); ctx.lineTo(-r * 0.55, -r * 0.6); // twigs
    ctx.moveTo(r * 0.25, -r * 0.2); ctx.lineTo(r * 0.85, r * 0.1);
    ctx.moveTo(-r * 0.45, -r * 0.35); ctx.lineTo(-r * 0.85, -r * 0.4); ctx.stroke();
    ctx.rotate(-wob);
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.05, r * 0.17, 0, 7); ctx.arc(r * 0.15, -r * 0.05, r * 0.17, 0, 7); ctx.fill();
    const [dx, dy] = DIRS[s.dir];
    ctx.fillStyle = scared ? "#4a6fa5" : "#111"; ctx.beginPath(); ctx.arc(-r * 0.2 + dx * r * 0.06, -r * 0.05 + dy * r * 0.06, r * 0.08, 0, 7); ctx.arc(r * 0.15 + dx * r * 0.06, -r * 0.05 + dy * r * 0.06, r * 0.08, 0, 7); ctx.fill();
    if (!scared) { ctx.strokeStyle = "#111"; ctx.lineWidth = r * 0.08; ctx.beginPath(); ctx.moveTo(-r * 0.38, -r * 0.32); ctx.lineTo(-r * 0.08, -r * 0.2); ctx.moveTo(r * 0.32, -r * 0.32); ctx.lineTo(r * 0.02, -r * 0.2); ctx.stroke(); }
    else { ctx.fillStyle = "#fff"; ctx.font = `${r * 0.6}px Inter, sans-serif`; ctx.fillText("!", r * 0.45, -r * 0.45); }
    ctx.restore();
  }

  // ---------- leaderboard ----------
  // Logged-in players' scores save to the site. Visitors only see the instructor's score to beat.
  const board = $("sd-board");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  function row(e, rank) {
    const li = el("li", e.me ? "me" : "");
    li.append(el("span", "rk", rank != null ? String(rank) : "🏆"));
    if (e.avatar && /^https:\/\//.test(e.avatar)) { const img = el("img"); img.src = e.avatar; img.alt = ""; img.loading = "lazy"; li.append(img); }
    else li.append(el("span", "av", "🤠"));
    const nm = el("span", "nm", e.name);
    if (e.instructor) nm.append(el("em", "", "Instructor"));
    if (e.me) nm.append(el("em", "", "You"));
    li.append(nm, el("span", "sc", Number(e.score).toLocaleString()));
    return li;
  }
  let loggedIn = false;
  async function loadBoard() {
    let d;
    try { const r = await fetch("/api/game/leaderboard", { credentials: "same-origin" }); if (!r.ok) return; d = await r.json(); } catch { return; }
    loggedIn = !!d.loggedIn;
    board.textContent = "";
    if (d.loggedIn) {
      board.append(el("h4", "", "Leaderboard"));
      if (d.top && d.top.length) { const ol = el("ol"); d.top.slice(0, 10).forEach((e) => ol.append(row(e, e.rank))); board.append(ol); }
      const p = el("p");
      p.append(d.me && d.me.best ? `Your best: ${Number(d.me.best).toLocaleString()}${d.me.rank ? ` · rank #${d.me.rank}` : ""}. ` : "Finish a game to get on the board. ");
      const a = el("a", "", "Add your photo"); a.href = "/dashboard#leaderboard"; p.append(a);
      board.append(p);
    } else if (d.toBeat) {
      board.append(el("h4", "", "Score to beat"));
      const ol = el("ol"); ol.append(row({ ...d.toBeat, instructor: true })); board.append(ol);
      const p = el("p"); const a = el("a", "", "Log in"); a.href = "/login?next=/dashboard%23leaderboard";
      p.append(a, " to save your score, add your photo and see the full leaderboard.");
      board.append(p);
    }
  }
  async function postScore(final) {
    const note = overlay.querySelector("p");
    if (!loggedIn) { note.append(el("br"), el("span", "", "Log in to put your score on the leaderboard.")); return; }
    try {
      const r = await fetch("/api/game/score", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ score: final }) });
      const d = await r.json();
      if (d.saved) note.append(el("br"), el("b", "", d.newBest ? `New personal best! You're #${d.rank} on the leaderboard.` : `Saved. Your best is still ${Number(d.best).toLocaleString()} (#${d.rank}).`));
    } catch {}
    loadBoard();
  }
  if (location.protocol.startsWith("http")) loadBoard();

  // ---------- full screen ----------
  const wrap = mount.querySelector(".sd-wrap");
  function setFull(on) {
    wrap.classList.toggle("sd-full", on);
    document.documentElement.style.overflow = on ? "hidden" : "";
    $("sd-fs").textContent = on ? "✕" : "⛶";
    $("sd-fs").setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
    requestAnimationFrame(() => { resize(); if (!running) draw(performance.now()); });
  }
  $("sd-fs").addEventListener("click", async () => {
    const on = !wrap.classList.contains("sd-full");
    if (on) { try { await wrap.requestFullscreen?.({ navigationUI: "hide" }); } catch {} setFull(true); }
    else { if (document.fullscreenElement) { try { await document.exitFullscreen(); } catch {} } setFull(false); }
  });
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && wrap.classList.contains("sd-full")) setFull(false); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape" && wrap.classList.contains("sd-full") && !document.fullscreenElement) setFull(false); });

  // ---------- 1 free game, then name, email and phone to keep playing (Jyme, 2026-12-14) ----------
  const FREE = 1;
  const anonUsed = () => +(localStorage.getItem("sd-free") || 0);
  const unlocked = () => localStorage.getItem("sd-unlocked") === "1";
  let gateEl = null;
  function paywall() {
    running = false;
    overlay.hidden = true;
    if (!gateEl) {
      gateEl = el("form", "sd-gate");
      gateEl.noValidate = true;
      gateEl.innerHTML = `<h3>Keep climbing</h3><p>That was your free game. Tell us who you are and play as much as you want.</p>
<div class="r"><input name="first" autocomplete="given-name" placeholder="First name" maxlength="60" required><input name="last" autocomplete="family-name" placeholder="Last name" maxlength="60" required></div>
<input name="email" type="email" autocomplete="email" placeholder="Email" maxlength="200" required>
<input name="phone" type="tel" autocomplete="tel" placeholder="Phone number" maxlength="30" required>
<input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<button type="submit">Keep playing free</button><span class="err" role="alert"></span>
<small>We'll send climbing tips and course news. No spam. See our <a href="/#privacy" style="color:#a9c4b3">privacy</a> section.</small>`;
      overlay.parentNode.appendChild(gateEl);
      gateEl.addEventListener("submit", async (e) => {
        e.preventDefault();
        const f = new FormData(gateEl), err = gateEl.querySelector(".err"), btn = gateEl.querySelector("button");
        const d = { first_name: String(f.get("first") || "").trim(), last_name: String(f.get("last") || "").trim(), email: String(f.get("email") || "").trim(), phone: String(f.get("phone") || "").trim(), website: f.get("website") || "", page: "game" };
        if (!d.first_name || !d.last_name) { err.textContent = "Please enter your first and last name."; return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { err.textContent = "Please enter a real email."; return; }
        if (d.phone.replace(/\D/g, "").length < 10) { err.textContent = "Please enter your phone number."; return; }
        btn.disabled = true; err.textContent = "";
        let ok = false;
        try { const r = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) }); ok = r.ok; } catch {}
        btn.disabled = false;
        if (!ok) { err.textContent = "That didn't go through. Please try again."; return; }
        try { localStorage.setItem("sd-unlocked", "1"); localStorage.setItem("tic-welcome", JSON.stringify({ at: Date.now(), done: true })); } catch {}
        gateEl.hidden = true;
        overlay.hidden = false;
        overlay.querySelector("h3").textContent = "You're in";
        overlay.querySelector("p").textContent = "Play as much as you want. Can you beat the instructor?";
        overlay.querySelectorAll(".sd-left,.sd-dl").forEach((x) => x.remove());
        $("sd-play").textContent = "Play";
      });
    }
    gateEl.hidden = false;
    const first = gateEl.querySelector("input"); if (first && matchMedia("(hover:hover)").matches) first.focus();
  }
  // The installable app (/widowmaker): free (Jyme, 2026-12-16: no charge for the game). Same sign-up rule as the website.
  const APP = !!window.TIC_APP;
  let owner = localStorage.getItem("sd-owner") === "1";
  if (APP && location.protocol.startsWith("http")) {
    fetch("/api/game/owner", { credentials: "same-origin", cache: "no-store" }).then((r) => r.json()).then((d) => {
      owner = !!d.owner;
      if (owner) localStorage.setItem("sd-owner", "1"); else if (d.loggedIn) localStorage.removeItem("sd-owner");
      if (owner) { loggedIn = true; }
    }).catch(() => {});
  }
  async function requestPlay() {
    const btn = $("sd-play");
    if (btn.onclick) return; // paywall button handles itself
    if (!location.protocol.startsWith("http")) return start();
    if (owner && loggedIn) return start();
    if (loggedIn || unlocked()) return start();
    if (anonUsed() >= FREE) return paywall();
    localStorage.setItem("sd-free", anonUsed() + 1);
    return start();
  }
  if (/[?&]plays=added/.test(location.search)) setTimeout(() => { overlay.querySelector("p").textContent = "Thanks! 3 more games added. Good luck up there."; }, 50);
  if (/[?&]plays=soon/.test(location.search)) setTimeout(() => { overlay.querySelector("p").textContent = "Buying more games is almost ready. Check back soon!"; }, 50);

  // ---------- input ----------
  const setDir = (d) => { if (player) player.next = d; };
  const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right", W: "up", S: "down", A: "left", D: "right" };
  window.addEventListener("keydown", (e) => {
    if (!running || !KEYS[e.key]) return;
    const r = cv.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return; // only when the game is on screen
    e.preventDefault(); setDir(KEYS[e.key]);
  });
  let touch = null;
  cv.addEventListener("touchstart", (e) => { touch = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  cv.addEventListener("touchmove", (e) => {
    if (!touch || !running) return;
    const dx = e.touches[0].clientX - touch[0], dy = e.touches[0].clientY - touch[1];
    if (Math.hypot(dx, dy) > 18) { setDir(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up")); touch = [e.touches[0].clientX, e.touches[0].clientY]; }
    e.preventDefault();
  }, { passive: false });
  mount.querySelectorAll(".sd-pad button").forEach((b) => {
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); setDir(b.dataset.d); b.classList.add("on"); if (navigator.vibrate) navigator.vibrate(8); });
    ["pointerup", "pointercancel", "pointerleave"].forEach((t) => b.addEventListener(t, () => b.classList.remove("on")));
  });
  $("sd-play").addEventListener("click", requestPlay);

  resize(); grid = MAP.map((r) => r.split("")); draw(0);
  window.addEventListener("resize", () => { resize(); if (!running) draw(0); });
})();
