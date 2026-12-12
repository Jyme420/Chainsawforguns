// Settings for running this Next.js site on Cloudflare Workers (via OpenNext).
// Every page reads the visitor's login, so no page cache is needed.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({});
