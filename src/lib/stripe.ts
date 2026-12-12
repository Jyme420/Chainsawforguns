import "server-only";
import Stripe from "stripe";

// fetch-based client so it runs on Cloudflare Workers as well as Node.
export const stripe = () =>
  new Stripe(process.env.STRIPE_SECRET_KEY!, { httpClient: Stripe.createFetchHttpClient() });

export const stripeCrypto = Stripe.createSubtleCryptoProvider();
