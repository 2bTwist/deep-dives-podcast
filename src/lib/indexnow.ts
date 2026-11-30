/**
 * IndexNow tells Bing (and through it ChatGPT search, Copilot and DuckDuckGo),
 * Yandex, Seznam and Naver that a URL changed, so they recrawl in hours instead
 * of weeks. Google does not use IndexNow; it reads the sitemap.
 *
 * The key is public by design: search engines verify it by fetching
 * /<key>.txt from this site, so it must match the file in /public.
 */
export const INDEXNOW_KEY = "4f7086cad953eb2b4a7cb651f7c7c7d8";
const ENDPOINT = "https://api.indexnow.org/indexnow";

/**
 * Submit absolute URLs on this site. Returns the endpoint's status, or null when
 * the request itself failed. Never throws: a missed ping only delays a recrawl,
 * so it must not fail the webhook that triggered it.
 */
export async function pingIndexNow(
  urls: string[],
  origin: string,
  fetchImpl: typeof fetch = fetch,
): Promise<number | null> {
  const host = new URL(origin).host;
  const urlList = [...new Set(urls)].filter((u) => new URL(u).host === host);
  if (!urlList.length || host.startsWith("localhost")) return null;
  try {
    const res = await fetchImpl(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${origin}/${INDEXNOW_KEY}.txt`, urlList }),
    });
    if (!res.ok) console.error("IndexNow ping rejected", res.status);
    return res.status;
  } catch (err) {
    console.error("IndexNow ping failed", err instanceof Error ? err.message : "unknown");
    return null;
  }
}
