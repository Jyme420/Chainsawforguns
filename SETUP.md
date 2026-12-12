# Putting the site online (Cloudflare)

The site runs on **Cloudflare Workers**. It also needs **Supabase** (logins, database, videos) and **Stripe** (payments).
Anything in `code style` gets copied exactly. Never paste secret keys anywhere except the Cloudflare dashboard.

## 1. Supabase (already done if you set it up before)
1. At https://supabase.com create a project, open **SQL Editor**, paste all of `supabase/schema.sql`, and click **Run**.
2. **Project Settings > API Keys**: keep the Project URL, the Publishable (anon) key and the Secret (service_role) key handy.

## 2. Cloudflare: connect GitHub and deploy
1. Sign up or log in at https://dash.cloudflare.com.
2. Go to **Workers & Pages > Create > Import a repository**. Connect GitHub and pick **Jyme420/Chainsawforguns**.
3. Fill in:
   - **Project name:** `chainsawforguns` (must match `name` in `wrangler.jsonc`)
   - **Build command:** `npx opennextjs-cloudflare build`
   - **Deploy command:** `npx opennextjs-cloudflare deploy`
4. Under **Advanced settings > Build variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` = `https://treesintocashflow.com` (or the workers.dev address until the domain is connected)
5. Click **Deploy**. When it finishes, open the Worker, go to **Settings > Variables and Secrets**, and add all six. Use type **Secret** for the last three:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
6. Every push to `main` on GitHub now rebuilds the live site in a few minutes (see the Worker's **Deployments** tab).

## 3. Your domain
1. The domain must be on Cloudflare: buy it in **Domain Registration > Register Domains**, or add one you own elsewhere with **Add a domain** and change its nameservers to the two Cloudflare gives you.
2. Open the Worker, go to **Settings > Domains & Routes > Add > Custom domain**, and enter `treesintocashflow.com`. Add `www.treesintocashflow.com` the same way.

## 4. Point Supabase and Stripe at the domain
- **Supabase > Authentication > URL Configuration:** Site URL `https://treesintocashflow.com`; Redirect URL `https://treesintocashflow.com/auth/confirm`.
- **Stripe > Developers > Webhooks > Add endpoint:** `https://treesintocashflow.com/api/stripe/webhook`, events `checkout.session.completed` and `checkout.session.async_payment_succeeded` (Snapshot payload). Put its signing secret in `STRIPE_WEBHOOK_SECRET`.

## 5. Make yourself the admin
Sign up on the site, then in Supabase **SQL Editor** run (with your email):
`update public.profiles set role = 'admin' where email = 'you@example.com';`

## 6. Test, then go live
Use Stripe **test mode** keys and card `4242 4242 4242 4242`. The course should unlock within seconds. Then swap in live keys and a live webhook.

## Good to know
- **Video size:** files in `public/` must be under 25 MB on Cloudflare. Lesson videos go through the Admin page into Supabase storage instead (50 MB per file on Supabase's free plan).
- **Hats:** demand test only. "Buy now" shows out of stock and collects emails; the Admin page counts the taps.
- **Legal:** have a lawyer review the safety disclaimer before you sell.
- **Try it locally (developers):** copy `.env.example` to `.dev.vars`, then run `npm run preview`.
