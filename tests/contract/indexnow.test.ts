import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { INDEXNOW_KEY, pingIndexNow } from "@/lib/indexnow";

const origin = "https://deepdives237.com";

describe("IndexNow ping", () => {
  it("posts the site's own URLs, deduplicated, with a key the site serves", async () => {
    const fetchFake = vi.fn(async () => new Response(null, { status: 202 }));
    const status = await pingIndexNow(
      [`${origin}/episodes/a`, `${origin}/episodes/a`, "https://evil.example/x", `${origin}/`],
      origin,
      fetchFake,
    );
    expect(status).toBe(202);
    const [url, init] = fetchFake.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.indexnow.org/indexnow");
    expect(JSON.parse(String(init.body))).toEqual({
      host: "deepdives237.com",
      key: INDEXNOW_KEY,
      keyLocation: `${origin}/${INDEXNOW_KEY}.txt`,
      urlList: [`${origin}/episodes/a`, `${origin}/`],
    });
    // Engines verify ownership by fetching keyLocation; the file must hold the key.
    expect(readFileSync(`public/${INDEXNOW_KEY}.txt`, "utf8")).toBe(INDEXNOW_KEY);
  });

  it("returns null instead of throwing when the endpoint is unreachable", async () => {
    const fetchFake = vi.fn(async () => {
      throw new Error("ECONNRESET");
    });
    await expect(pingIndexNow([`${origin}/`], origin, fetchFake)).resolves.toBeNull();
  });

  it("skips localhost so dev and preview builds never ping", async () => {
    const fetchFake = vi.fn();
    await expect(pingIndexNow(["http://localhost:3000/"], "http://localhost:3000", fetchFake)).resolves.toBeNull();
    expect(fetchFake).not.toHaveBeenCalled();
  });
});
