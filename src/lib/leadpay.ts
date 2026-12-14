import "server-only";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

// Paying for won leads. The winner pays the site through Stripe Checkout; the site keeps its fee and
// transfers the rest to the seller's Stripe Connect account as soon as they have one set up.

/** The site's cut of each lead sale, in percent. Change it with the LEAD_FEE_PERCENT setting in Cloudflare. */
export const feePercent = () => Math.max(0, Math.min(50, Number(process.env.LEAD_FEE_PERCENT ?? 10) || 0));
export const feeFor = (cents: number) => Math.round((cents * feePercent()) / 100);
/** Hours the winner has to pay before the seller can pass the lead to the next bidder. */
export const PAY_HOURS = 48;

/** Sends the seller their share of a paid lead, if their payout account is ready. Safe to call again. */
export async function payoutLead(leadId: number) {
  const db = createAdminClient();
  const { data: lead } = await db.from("job_leads").select("id,seller_id,winning_bid_cents,fee_cents,charge_id,paid_at,paid_out_at")
    .eq("id", leadId).maybeSingle();
  if (!lead || !lead.paid_at || lead.paid_out_at || !lead.charge_id || !lead.winning_bid_cents) return false;
  const { data: seller } = await db.from("profiles").select("stripe_account_id").eq("id", lead.seller_id).maybeSingle();
  if (!seller?.stripe_account_id) return false;
  const acct = await stripe().accounts.retrieve(seller.stripe_account_id);
  if (acct.capabilities?.transfers !== "active") return false;
  const amount = lead.winning_bid_cents - (lead.fee_cents ?? feeFor(lead.winning_bid_cents));
  if (amount <= 0) return false;
  const t = await stripe().transfers.create(
    { amount, currency: "usd", destination: seller.stripe_account_id, source_transaction: lead.charge_id, metadata: { lead_id: String(lead.id) } },
    { idempotencyKey: `lead-payout-${lead.id}` },
  );
  await db.from("job_leads").update({ paid_out_at: new Date().toISOString(), transfer_id: t.id }).eq("id", lead.id).is("paid_out_at", null);
  return true;
}

/** Pays out everything a seller is owed (after they finish setting up payouts). */
export async function payoutSeller(sellerId: string) {
  const { data } = await createAdminClient().from("job_leads").select("id").eq("seller_id", sellerId)
    .not("paid_at", "is", null).is("paid_out_at", null);
  for (const { id } of data ?? []) { try { await payoutLead(id); } catch (e) { console.error("payout failed", id, e); } }
}
