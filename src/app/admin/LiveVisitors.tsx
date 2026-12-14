"use client";
import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

type V = { path: string | null; city: string | null; region: string | null; country: string | null; lat: number | null; lon: number | null };
type L = typeof import("leaflet");
type LeafletMap = import("leaflet").Map;

/** Loads the map library only on the admin page (OpenStreetMap tiles). */
const loadLeaflet = () => import("leaflet").then((m) => (m.default ?? m) as unknown as L);

const place = (v: V) => [v.city, v.region, v.country && v.country !== "US" ? v.country : null].filter(Boolean).join(", ") || "Unknown";
const page = (p: string | null) => {
  if (!p) return "?";
  if (p === "/" || p.startsWith("/#home") || p === "/#") return "Home";
  if (p.startsWith("/#hats")) return "Cowboy hats";
  if (p.startsWith("/#")) return "Home · " + p.slice(2);
  return p;
};

export function LiveVisitors() {
  const [data, setData] = useState<{ live: V[]; today: number } | null>(null);
  const [err, setErr] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<{ map: LeafletMap; layer: import("leaflet").LayerGroup; L: L } | null>(null);

  useEffect(() => {
    let stop = false;
    const load = async () => {
      try {
        const r = await fetch("/api/admin/live", { cache: "no-store" });
        if (!r.ok) throw new Error();
        if (!stop) { setData(await r.json()); setErr(false); }
      } catch { if (!stop) setErr(true); }
    };
    load();
    const t = setInterval(load, 20000);
    return () => { stop = true; clearInterval(t); };
  }, []);

  useEffect(() => {
    if (!data || !box.current) return;
    let cancelled = false;
    loadLeaflet().then((L) => {
      if (cancelled || !box.current) return;
      if (!mapRef.current) {
        const map = L.map(box.current, { scrollWheelZoom: false, worldCopyJump: true });
        map.setView([38, -96], 3);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 12, attribution: "© OpenStreetMap" }).addTo(map);
        mapRef.current = { map, layer: L.layerGroup().addTo(map), L };
      }
      const { layer } = mapRef.current;
      layer.clearLayers();
      const groups = new Map<string, { v: V; n: number }>();
      data.live.filter((v) => v.lat != null && v.lon != null).forEach((v) => {
        const k = `${v.lat},${v.lon}`;
        const g = groups.get(k);
        if (g) g.n++; else groups.set(k, { v, n: 1 });
      });
      groups.forEach(({ v, n }) => {
        const m = L.circleMarker([v.lat!, v.lon!], { radius: 7 + Math.min(14, n * 2), color: "#14452f", weight: 2, fillColor: "#ff6a13", fillOpacity: 0.85 });
        m.bindTooltip(`${place(v)}: ${n} ${n === 1 ? "person" : "people"}`);
        layer.addLayer(m);
      });
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [data]);

  useEffect(() => () => { mapRef.current?.map.remove(); mapRef.current = null; }, []);

  const live = data?.live ?? [];
  const byPlace = new Map<string, number>(), byPage = new Map<string, number>();
  live.forEach((v) => { byPlace.set(place(v), (byPlace.get(place(v)) ?? 0) + 1); byPage.set(page(v.path), (byPage.get(page(v.path)) ?? 0) + 1); });
  const top = (m: Map<string, number>) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);

  return (
    <div className="live">
      <div className="stats">
        <div className="stat"><b><span className="live-dot" aria-hidden="true" />{data ? live.length : "…"}</b>on the site right now</div>
        <div className="stat"><b>{data ? data.today : "…"}</b>visits in the last 24 hours</div>
      </div>
      {err && <p className="err">Couldn&apos;t load live visitors. Make sure the setup SQL has been run.</p>}
      <div ref={box} className="live-map" role="img" aria-label="Map of where people on the site are right now" />
      {!!live.length && (
        <div className="live-lists">
          <div><h3>Where</h3><ul>{top(byPlace).map(([k, n]) => <li key={k}>{k} <b>{n}</b></li>)}</ul></div>
          <div><h3>Looking at</h3><ul>{top(byPage).map(([k, n]) => <li key={k}>{k} <b>{n}</b></li>)}</ul></div>
        </div>
      )}
      <p className="muted small">Updates every 20 seconds. Locations are approximate (city level).</p>
    </div>
  );
}
