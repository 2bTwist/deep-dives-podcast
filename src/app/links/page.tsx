import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SocialIcons } from "@/components/site/SocialIcons";
import { getFeaturedEpisode } from "@/sanity/lib/queries";
import { youtubeThumb } from "@/lib/youtube";
import { pageMetadata } from "@/lib/seo";
import { SOCIAL } from "@/lib/social";
import { LinksNewsletter } from "./LinksNewsletter";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Links",
  description: "The latest episode, the YouTube channel, the newsletter and how to be a guest on Deep Dives Podcast with Raissa.",
  path: "/links",
});

// Raised surface under one light source: a soft drop shadow plus a faint top highlight.
const raised =
  "rounded-xl bg-card shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_12px_32px_-12px_rgba(0,0,0,0.8)]";

const links = [
  { label: "Subscribe on YouTube", href: `${SOCIAL.youtube}?sub_confirmation=1`, external: true },
  { label: "Every episode", href: "/episodes" },
  { label: "Be a guest on the show", href: "/contact" },
  { label: "Read the blog", href: "/blog" },
];

/**
 * Link-in-bio page for Instagram and TikTok. Standalone (no site header) and
 * phone-first; every link except YouTube keeps the visitor on deepdives237.com.
 */
export default async function LinksPage() {
  const latest = await getFeaturedEpisode();

  return (
    <main id="main" className="min-h-dvh bg-ink px-5 pb-16 pt-14">
      <div className="mx-auto flex max-w-md flex-col gap-4">
        <header className="mb-4 flex flex-col items-center text-center">
          <Image
            src="/brand/raissa-avatar.png"
            alt="Deep Dives logo"
            width={96}
            height={96}
            priority
            className="h-24 w-24 rounded-full ring-1 ring-gold/40"
          />
          <h1 className="mt-5 font-display text-[30px] leading-none tracking-[-0.01em] text-paper">Deep Dives</h1>
          <p className="mt-2 font-display italic text-[17px] text-gold">podcast with Raissa</p>
          <p className="mt-4 max-w-xs font-body text-[15px] leading-[1.5] text-sub">
            Real conversations on faith, love, money and the questions that shape modern life.
          </p>
        </header>

        {latest && (
          <Link href={`/episodes/${latest.slug}`} className={`${raised} group block overflow-hidden`}>
            <div className="relative aspect-video">
              <Image
                src={youtubeThumb(latest.youtubeId, "sd")}
                alt=""
                fill
                sizes="(max-width: 448px) 100vw, 448px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
            <div className="p-5">
              <p className="font-body text-[11px] uppercase tracking-[0.28em] text-gold">Latest episode</p>
              <p className="mt-2 font-display text-[21px] leading-[1.2] text-paper">{latest.title}</p>
            </div>
          </Link>
        )}

        <ul className="flex flex-col gap-3">
          {links.map((l) => {
            const cls = `${raised} flex h-14 items-center justify-between px-5 font-body text-[15px] text-paper transition-colors hover:text-gold`;
            const inner = (
              <>
                <span>{l.label}</span>
                <span aria-hidden className="text-gold">→</span>
              </>
            );
            return (
              <li key={l.href}>
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link href={l.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <section aria-label="Newsletter" className={`${raised} mt-2 p-5`}>
          <p className="mb-4 font-body text-[15px] leading-[1.5] text-sub">
            Get the new episode in your inbox the day it drops.
          </p>
          <LinksNewsletter />
        </section>

        <footer className="mt-6 flex flex-col items-center gap-5">
          <SocialIcons />
          <Link href="/" className="font-body text-[12px] uppercase tracking-[0.24em] text-muted hover:text-paper">
            deepdives237.com
          </Link>
        </footer>
      </div>
    </main>
  );
}
