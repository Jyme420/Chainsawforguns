import { redirect } from "next/navigation";
import { LEADS_ENABLED } from "@/lib/portal";
import { area, hasArea, requireStudent } from "@/lib/portal";
import { PortalNav } from "@/app/portal/PortalNav";
import { NewLeadForm } from "./NewLeadForm";

export const metadata = { title: "Post a lead · Trees Into Cashflow" };

export default async function NewLead() {
  if (!LEADS_ENABLED) redirect("/leads");
  const me = await requireStudent();
  if (!hasArea(me)) redirect("/leads");
  return (
    <main className="page" style={{ maxWidth: 760 }}>
      <PortalNav on="leads" />
      <h1>Post a lead</h1>
      <p className="muted">Found a tree job while driving for dollars? Post it here. Students in {area(me)} can bid on it, and the highest bidder pays for it through the site. The street address and homeowner contact stay hidden until the winner pays.</p>
      <NewLeadForm city={me.city ?? ""} zip={me.zip ?? ""} />
    </main>
  );
}
