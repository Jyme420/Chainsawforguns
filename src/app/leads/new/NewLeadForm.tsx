"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createLead } from "@/app/portal/actions";
import { uploadPhotos } from "@/app/portal/upload";

const TYPES: [string, string][] = [["removal", "Tree removal"], ["trim", "Trimming"], ["deadwood", "Deadwood / hanging limbs"], ["storm", "Storm damage"], ["stump", "Stump grinding"], ["other", "Other"]];

export function NewLeadForm({ city, zip }: { city: string; zip: string }) {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    if (!files.length) { setErr("Add at least one photo of the tree or limbs that need to be cut."); return; }
    const f = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const photos = await uploadPhotos(files);
      const id = await createLead({
        title: String(f.get("title")), description: String(f.get("description")), jobType: String(f.get("job_type")),
        address: String(f.get("address")), city: String(f.get("city")), zip: String(f.get("zip")), contact: String(f.get("contact")),
        minBid: Number(f.get("min_bid")), hours: String(f.get("hours")), photos,
      });
      router.push(`/leads/${id}`);
    } catch (x) {
      setErr(x instanceof Error && x.message ? x.message : "That didn't save. Try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="panel lead-form">
      <label htmlFor="l-photos">Photos of the tree or limbs <span className="req">required</span></label>
      <input id="l-photos" type="file" accept="image/*" multiple onChange={(e) => setFiles([...(e.target.files ?? [])].slice(0, 8))} />
      {!!files.length && <div className="thumbs">{files.map((f, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={URL.createObjectURL(f)} alt={`Photo ${i + 1}`} />
      ))}</div>}
      <p className="muted small">Up to 8 photos. Show the whole tree, the problem limbs, and anything nearby like a house, fence or power lines.</p>

      <label htmlFor="l-title">Short title</label>
      <input id="l-title" name="title" type="text" required minLength={3} maxLength={80} placeholder="Dead oak leaning over a garage" />
      <label htmlFor="l-type">Type of job</label>
      <select id="l-type" name="job_type">{TYPES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
      <label htmlFor="l-desc">What needs to be done</label>
      <textarea id="l-desc" name="description" required minLength={10} maxLength={2000} rows={5} placeholder="Size of the tree, what's around it, access for a truck, what the homeowner said…" />

      <div className="two">
        <div><label htmlFor="l-city">City</label><input id="l-city" name="city" type="text" required defaultValue={city} maxLength={60} /></div>
        <div><label htmlFor="l-zip">ZIP</label><input id="l-zip" name="zip" type="text" inputMode="numeric" defaultValue={zip} maxLength={10} /></div>
      </div>
      <label htmlFor="l-addr">Street address <span className="muted small">(hidden until the winner pays)</span></label>
      <input id="l-addr" name="address" type="text" required maxLength={200} />
      <label htmlFor="l-contact">Homeowner name and phone, if you have it <span className="muted small">(hidden until the winner pays)</span></label>
      <input id="l-contact" name="contact" type="text" maxLength={200} />

      <div className="two">
        <div><label htmlFor="l-min">Starting bid ($)</label><input id="l-min" name="min_bid" type="number" min={1} max={100000} step={1} defaultValue={25} required /></div>
        <div><label htmlFor="l-hours">Bidding open for</label>
          <select id="l-hours" name="hours" defaultValue="48"><option value="24">24 hours</option><option value="48">2 days</option><option value="72">3 days</option><option value="168">7 days</option></select></div>
      </div>
      {err && <p className="err" role="alert">{err}</p>}
      <button className="btn" disabled={busy} style={{ marginTop: 18 }}>{busy ? "Posting…" : "Post lead"}</button>
    </form>
  );
}
