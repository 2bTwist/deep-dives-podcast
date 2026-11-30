import { Reveal } from "@/components/site/Reveal";
import { durationSeconds } from "@/lib/seo";
import { youtubeWatchUrl } from "@/lib/youtube";
import type { Episode } from "@/lib/types";

const heading = "font-body text-[12px] uppercase tracking-[0.32em] text-gold";

/**
 * Show notes under the player: takeaways, chapters, questions answered and the
 * transcript. These give search engines and AI assistants text to index and
 * quote; the video alone gives them nothing. Renders nothing for an episode
 * with no notes yet.
 */
export function EpisodeNotes({ episode: ep }: { episode: Episode }) {
  const takeaways = ep.takeaways?.filter(Boolean) ?? [];
  const chapters = ep.chapters ?? [];
  const faqs = ep.faqs ?? [];
  if (!takeaways.length && !chapters.length && !faqs.length && !ep.transcript) return null;

  return (
    <section aria-label="Episode notes" className="relative">
      <div className="mx-auto max-w-3xl space-y-16 px-8 py-20 lg:space-y-20 lg:px-0 lg:py-28">
        {takeaways.length > 0 && (
          <Reveal>
            <h2 className={heading}>Key takeaways</h2>
            <ol className="mt-6 space-y-4">
              {takeaways.map((t, i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] font-body text-paper text-[19px] leading-[1.55]">
                  <span aria-hidden className="font-display text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        )}

        {chapters.length > 0 && (
          <Reveal>
            <h2 className={heading}>Chapters</h2>
            <ol className="mt-6 divide-y divide-rule">
              {chapters.map((c) => {
                const start = durationSeconds(c.time);
                return (
                  <li key={`${c.time}-${c.title}`}>
                    <a
                      href={`${youtubeWatchUrl(ep.youtubeId)}${start !== undefined ? `&t=${start}s` : ""}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid grid-cols-[5rem_1fr] items-baseline py-3 font-body text-[17px] text-sub transition-colors hover:text-paper"
                    >
                      <span className="tabular-nums text-gold">{c.time}</span>
                      <span>{c.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        )}

        {faqs.length > 0 && (
          <Reveal>
            <h2 className={heading}>Questions answered</h2>
            <dl className="mt-6 divide-y divide-rule">
              {faqs.map((f) => (
                <div key={f.question} className="py-6 first:pt-0 last:pb-0">
                  <dt className="font-display text-[22px] leading-[1.25] text-paper lg:text-[26px]">{f.question}</dt>
                  <dd className="mt-4 font-body text-sub text-[17px] leading-[1.7]">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {ep.transcript && (
          <Reveal>
            <details className="group border-t border-rule pt-6">
              <summary className="cursor-pointer list-none font-body text-[12px] uppercase tracking-[0.32em] text-gold">
                <span className="group-open:hidden">Read the full transcript +</span>
                <span className="hidden group-open:inline">Hide transcript −</span>
              </summary>
              <div className="mt-8 space-y-5 font-body text-sub text-[16px] leading-[1.75]">
                {ep.transcript
                  .split(/\n{2,}/)
                  .map((para) => para.trim())
                  .filter(Boolean)
                  .map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
              </div>
            </details>
          </Reveal>
        )}
      </div>
      <div aria-hidden className="mx-auto h-px max-w-content bg-rule" />
    </section>
  );
}
