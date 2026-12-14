import { getCloudflareContext } from "@opennextjs/cloudflare";

// The installable Widowmaker Run app page is the static file public/widowmaker.html.
export async function GET(request: Request) {
  const { env } = getCloudflareContext();
  const assets = (env as unknown as { ASSETS: { fetch: (r: Request | URL) => Promise<Response> } }).ASSETS;
  const page = await assets.fetch(new URL("/widowmaker.html", request.url));
  return new Response(page.body, { status: page.status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" } });
}
