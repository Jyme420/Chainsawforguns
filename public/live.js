/* Tells the site someone is here (for the admin's "live now" map). Random session id only; no personal info. */
(() => {
  if (!/^https?:$/.test(location.protocol)) return;
  let sid = "";
  try { sid = sessionStorage.getItem("tic-sid") || ""; } catch {}
  if (!sid) { sid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()).replace(/-/g, "").slice(0, 32); try { sessionStorage.setItem("tic-sid", sid); } catch {} }
  const ping = () => {
    if (document.visibilityState !== "visible") return;
    fetch("/api/live", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sid, path: location.pathname + location.hash }), keepalive: true }).catch(() => {});
  };
  ping();
  setInterval(ping, 60000);
  document.addEventListener("visibilitychange", ping);
  addEventListener("hashchange", ping);
})();
