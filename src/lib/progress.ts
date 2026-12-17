"use client";
// Lesson progress, kept in the student's browser (no database change needed).
const KEY = "tic-done";
export function getDone(): Set<number> {
  try { return new Set((JSON.parse(localStorage.getItem(KEY) || "[]") as number[]).filter(Number.isFinite)); } catch { return new Set(); }
}
export function setDone(id: number, on = true) {
  const s = getDone(); if (on) s.add(id); else s.delete(id);
  try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch {}
  window.dispatchEvent(new Event("tic-progress"));
}
export const RANKS = [
  { at: 0, name: "Ground Crew", icon: "🪵" },
  { at: 3, name: "Rope Rookie", icon: "🪢" },
  { at: 8, name: "Climber", icon: "🧗" },
  { at: 16, name: "Lead Climber", icon: "🌲" },
  { at: 26, name: "Canopy Boss", icon: "🤠" },
];
export function rankFor(done: number, total: number) {
  if (total > 0 && done >= total) return { name: "Tree Legend", icon: "🏆", next: null as null | { name: string; icon: string; at: number } };
  let i = 0; RANKS.forEach((r, j) => { if (done >= r.at) i = j; });
  return { ...RANKS[i], next: RANKS[i + 1] ?? null };
}
