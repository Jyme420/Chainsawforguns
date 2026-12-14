# Trees Into Cashflow

Website for Jyme's tree climbing course, the "Six Figure" Tree Climber Guide, and cowboy hats.

- `/` landing page (served from `public/site.html`) with the viral video, hat demand test (looks buyable, shows out of stock) and safety disclaimer (`public/site.html`)
- `/signup`, `/login`, `/forgot-password` student accounts (must agree to the disclaimer to sign up)
- `/buy/course` ($750) and `/buy/guide` ($197) Stripe checkout; payment unlocks access through the Stripe webhook
- `/dashboard` what a student owns, and their lessons
- `/learn/[id]` lesson video, streamed from private storage with a 2-hour link
- `/admin` Jyme's page: all students, sales, give or remove access, make admins, add lessons and upload videos

Built with Next.js 16 on Cloudflare Workers (OpenNext), Supabase (logins, database, video storage) and Stripe (payments).
See **SETUP.md** for putting it online.
