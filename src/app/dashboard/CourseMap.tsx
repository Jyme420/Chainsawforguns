"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getDone, rankFor } from "@/lib/progress";

type L = { id: number; module: string; title: string };
const ICONS = ["👋", "⛑️", "🪢", "🧗", "🪚", "🚑", "🪵", "💵", "🏗️", "📈", "🌲"];

function useDone() {
  const [done, set] = useState<Set<number>>(new Set());
  useEffect(() => { const up = () => set(getDone()); up(); addEventListener("tic-progress", up); addEventListener("storage", up); return () => { removeEventListener("tic-progress", up); removeEventListener("storage", up); }; }, []);
  return done;
}

/** Colorful module cards with checkmarks and a progress bar for one course. */
export function CourseMap({ lessons, kind }: { lessons: L[]; kind: "course" | "guide" }) {
  const done = useDone();
  const mods: { name: string; items: L[] }[] = [];
  lessons.forEach((l) => { const m = mods[mods.length - 1]; if (m && m.name === l.module) m.items.push(l); else mods.push({ name: l.module, items: [l] }); });
  const n = lessons.filter((l) => done.has(l.id)).length;
  const pct = lessons.length ? Math.round((n / lessons.length) * 100) : 0;
  const next = lessons.find((l) => !done.has(l.id));
  return (
    <div className="cmap">
      <div className="cmap-top">
        <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${pct}%` }} /></div>
        <p><b>{n}</b> of {lessons.length} {kind === "guide" ? "chapters" : "lessons"} done · {pct}%</p>
        {next ? <Link className="btn" href={`/learn/${next.id}`}>{n ? "▶ Keep going" : "▶ Start here"}: {next.title}</Link> : <p className="ok">🏆 You finished every {kind === "guide" ? "chapter" : "lesson"}!</p>}
      </div>
      <div className="mod-cards">{mods.map((m, i) => {
        const k = m.items.filter((l) => done.has(l.id)).length, full = k === m.items.length;
        return (
          <section key={m.name + i} className={`mod-card${full ? " full" : ""}`} style={{ ["--hue" as string]: String((i * 37) % 360) }}>
            <header><span className="mod-ico" aria-hidden="true">{kind === "guide" ? "💰" : ICONS[i % ICONS.length]}</span>
              <span><small>{kind === "guide" ? "Guide" : `Module ${i + 1}`}</small><b>{m.name.replace(/^Welcome: /, "Welcome: ")}</b></span>
              <em>{full ? "✓ Done" : `${k}/${m.items.length}`}</em></header>
            <ul>{m.items.map((l) => (
              <li key={l.id}><Link href={`/learn/${l.id}`} className={done.has(l.id) ? "done" : undefined}><i aria-hidden="true">{done.has(l.id) ? "✓" : ""}</i>{l.title}</Link></li>
            ))}</ul>
          </section>
        );
      })}</div>
    </div>
  );
}

/** Big greeting banner with the student's climber rank. */
export function Hero({ name, lessonIds, best, gameRank, isAdmin }: { name: string; lessonIds: number[]; best: number; gameRank: number | null; isAdmin: boolean }) {
  const done = useDone();
  const n = lessonIds.filter((id) => done.has(id)).length;
  const r = rankFor(n, lessonIds.length);
  const toNext = r.next ? r.next.at - n : 0;
  return (
    <section className="hero-card">
      <div className="hero-txt">
        <p className="hero-hi">Welcome back, climber</p>
        <h1>Hey {name} 🤠</h1>
        <p className="hero-rank"><span className="badge-rank">{r.icon} {r.name}</span>{r.next ? <> {toNext} more lesson{toNext === 1 ? "" : "s"} to <b>{r.next.icon} {r.next.name}</b></> : null}</p>
      </div>
      <div className="hero-stats">
        <div><b>{n}</b><span>lessons done</span></div>
        <div><b>{best ? best.toLocaleString() : "0"}</b><span>game best{gameRank ? ` · #${gameRank}` : ""}</span></div>
        <div><b>{lessonIds.length ? Math.round((n / lessonIds.length) * 100) : 0}%</b><span>{isAdmin ? "of everything" : "complete"}</span></div>
      </div>
    </section>
  );
}
