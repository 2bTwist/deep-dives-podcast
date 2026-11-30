import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeaturedEpisode } from "@/sanity/lib/queries";
import { LINKS, isLinkKey } from "@/lib/links";
import { Forward } from "./Forward";

export const revalidate = 300;

export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return Object.keys(LINKS).map((key) => ({ key }));
}

/**
 * Counted hop for a /links tap: this page loads (so Vercel Analytics records
 * /go/<key>) and then forwards to the destination.
 */
export default async function GoPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!isLinkKey(key)) notFound();

  let { href, label }: { href: string; label: string } = LINKS[key];
  if (key === "latest") {
    const ep = await getFeaturedEpisode();
    if (ep) ({ href, label } = { href: `/episodes/${ep.slug}`, label: ep.title });
  }

  return (
    <main id="main" className="flex min-h-dvh items-center justify-center bg-ink px-6 text-center">
      <Forward href={href} />
      <p className="font-body text-[15px] text-sub">
        Opening{" "}
        <a href={href} className="text-paper underline decoration-gold/60 underline-offset-4">
          {label}
        </a>
        …
      </p>
    </main>
  );
}
