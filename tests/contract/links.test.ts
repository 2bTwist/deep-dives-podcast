import { describe, expect, it } from "vitest";
import { LINKS, goHref, isLinkKey } from "@/lib/links";
import { SOCIAL } from "@/lib/social";

describe("/go link allowlist", () => {
  it("resolves only known keys, so /go cannot forward to an arbitrary URL", () => {
    expect(isLinkKey("youtube")).toBe(true);
    for (const bad of ["https://evil.example", "//evil.example", "toString", "constructor", "__proto__", ""]) {
      expect(isLinkKey(bad)).toBe(false);
    }
  });

  it("points every destination at this site or the show's own social profiles", () => {
    const socialOrigins = new Set(Object.values(SOCIAL).map((u) => new URL(u).origin));
    for (const { href } of Object.values(LINKS)) {
      if (href.startsWith("/")) expect(href.startsWith("//")).toBe(false);
      else expect(socialOrigins.has(new URL(href).origin)).toBe(true);
    }
  });

  it("builds the counted path for a key", () => {
    expect(goHref("guest")).toBe("/go/guest");
  });
});
