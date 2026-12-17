"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getDone, setDone } from "@/lib/progress";

function confetti() {
  const box = document.createElement("div"); box.className = "confetti"; box.setAttribute("aria-hidden", "true");
  const colors = ["#ff6a13", "#ffb703", "#2f9e5b", "#ffffff", "#8bd3a8"];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement("i");
    p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-delay:${Math.random() * 0.3}s;animation-duration:${1.2 + Math.random()}s;transform:rotate(${Math.random() * 360}deg)`;
    box.appendChild(p);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}

/** "Mark complete" button with a small celebration. */
export function MarkComplete({ id, next }: { id: number; next: { id: number; title: string } | null }) {
  const [done, set] = useState(false);
  useEffect(() => set(getDone().has(id)), [id]);
  return (
    <div className={`mark${done ? " is-done" : ""}`}>
      {done ? (<>
        <p>🎉 <b>Lesson complete!</b> Nice work up there.</p>
        <div className="row">
          {next ? <Link className="btn" href={`/learn/${next.id}`}>Next: {next.title} →</Link> : <Link className="btn" href="/dashboard">Back to my courses 🏆</Link>}
          <button className="btn ghost small" onClick={() => { setDone(id, false); set(false); }}>Undo</button>
        </div>
      </>) : (<>
        <p>Finished reading? Check it off to rank up.</p>
        <button className="btn xl" onClick={() => { setDone(id, true); set(true); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) confetti(); }}>✓ Mark lesson complete</button>
      </>)}
    </div>
  );
}
