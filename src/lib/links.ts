import { SOCIAL } from "@/lib/social";

/**
 * Every destination the /links page offers, keyed by a short name. Taps go
 * through /go/<key>, which records a page view in Vercel Analytics and then
 * forwards, so per-link taps show up as /go/<key> visits. Only keys in this map
 * resolve, which keeps /go from being an open redirect.
 * "latest" resolves at request time to the newest episode.
 */
export const LINKS = {
  youtube: { label: "YouTube", href: SOCIAL.youtube },
  subscribe: { label: "Subscribe on YouTube", href: `${SOCIAL.youtube}?sub_confirmation=1` },
  instagram: { label: "Instagram", href: SOCIAL.instagram },
  tiktok: { label: "TikTok", href: SOCIAL.tiktok },
  episodes: { label: "Every episode", href: "/episodes" },
  guest: { label: "Be a guest on the show", href: "/contact" },
  blog: { label: "Read the blog", href: "/blog" },
  latest: { label: "Latest episode", href: "/episodes" },
} as const;

export type LinkKey = keyof typeof LINKS;

export const goHref = (key: LinkKey) => `/go/${key}`;

export function isLinkKey(key: string): key is LinkKey {
  return Object.hasOwn(LINKS, key);
}
