# Putting the site online

You need three free accounts: **Supabase** (logins and videos), **Stripe** (payments) and **Vercel** (hosting).
Do the steps in order. Anything in `code style` gets copied exactly.

## 1. Supabase
1. Sign up at https://supabase.com and click **New project**. Name it `chainsawsforguns`, pick a strong database password, and choose the region closest to you.
2. When it finishes, open **SQL Editor**, paste in everything from `supabase/schema.sql`, and click **Run**.
3. Open **Authentication > URL Configuration**. Set **Site URL** to your site address (for example `https://chainsawsforguns.vercel.app`) and add `https://YOUR-SITE/auth/confirm` under **Redirect URLs**.
4. Open **Project Settings > API** and keep this tab open. You need the Project URL, the `anon` `public` key, and the `service_role` key (keep that one secret).

## 2. Stripe
1. Sign up at https://stripe.com and finish the business details so you can be paid out.
2. Open **Developers > API keys** and copy the **Secret key**.
3. Do the webhook after step 3 below, once you know your site address:
   **Developers > Webhooks > Add endpoint**, URL `https://YOUR-SITE/api/stripe/webhook`,
   events `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
   Copy the **Signing secret** (starts with `whsec_`).

## 3. Vercel
1. Sign up at https://vercel.com with your GitHub account, click **Add New > Project**, and import the `chainsawsforguns` repo.
2. Under **Environment Variables**, add each line from `.env.example` with your real values:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
   `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_SITE_URL`.
3. Click **Deploy**. Then finish the Stripe webhook (step 2.3), paste the signing secret into Vercel, and redeploy.

## 4. Make yourself the admin
1. Go to your site, click **Log in > Create an account**, and sign up with your own email.
2. In Supabase **SQL Editor**, run (with your email):
   `update public.profiles set role = 'admin' where email = 'you@example.com';`
3. Log in again. You'll see an **Admin** button on My courses.

## 5. Test a payment before going live
Use Stripe's **test mode** keys first and pay with card `4242 4242 4242 4242`, any future date, any CVC.
The course should unlock on the dashboard within a few seconds. Then switch to live keys.

## Good to know
- **Video size:** Supabase's free plan limits uploads to 50 MB per file. Compress lessons to 720p MP4, or upgrade to Pro to raise the limit in **Storage > Settings**.
- **Hats:** a demand test. Hats look buyable, but "Buy now" shows "out of stock" and offers to save one by email. Nothing is charged. The Admin page counts every Buy now tap (by style, color, band and size) and lists the emails.
- **Legal:** have a lawyer review the safety disclaimer before you sell.
