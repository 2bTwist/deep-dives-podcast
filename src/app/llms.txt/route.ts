import { getAllArticles, getAllEpisodes, getAllGuests } from "@/sanity/lib/queries";
import { SITE_DESCRIPTION, metaDescription, siteUrl } from "@/lib/seo";

export const revalidate = 300;

/**
 * llms.txt (llmstxt.org): a plain-markdown map of the site for AI assistants.
 * Built from Sanity so every new episode, guest and post appears without a
 * hand edit, which is how the old static file fell out of date.
 */
export async function GET() {
  const base = siteUrl();
  const [episodes, articles, guests] = await Promise.all([getAllEpisodes(), getAllArticles(), getAllGuests()]);
  const line = (title: string, url: string, note?: string) =>
    `- [${title}](${url})${note ? `: ${metaDescription(note, 220)}` : ""}`;

  const body = `# Deep Dives Podcast with Raissa

> ${SITE_DESCRIPTION} Long-form video interviews hosted by Raissa on YouTube (@DeepDives237). Each episode page has a summary, chapters, key takeaways and, where available, a full transcript.

Topics include faith, relationships and marriage, careers, money, mental health, entrepreneurship and immigrant journeys.

## Episodes

${episodes.map((e) => line(e.title, `${base}/episodes/${e.slug}`, e.description)).join("\n")}

## Blog

${articles.map((a) => line(a.title, `${base}/blog/${a.slug}`, a.excerpt)).join("\n")}

## Guests

${guests.map((g) => line(g.name, `${base}/guests/${g.slug}`)).join("\n")}

## About

${line("About Raissa and the show", `${base}/about`)}
${line("Be a guest or contact the show", `${base}/contact`)}
${line("YouTube channel", "https://www.youtube.com/@DeepDives237", "every episode and short")}
${line("RSS feed", `${base}/feed.xml`)}
`;

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
