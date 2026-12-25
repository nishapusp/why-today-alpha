import type { Metadata } from "next";
import type { Story } from "./types";

/**
 * Search metadata helpers (2026-12-25): canonical URLs and schema.org
 * markup so Google treats whytoday.in as the original source and can show
 * stories in news results. Used by story, archive and home pages.
 */
export const SITE = "https://whytoday.in";
export const SITE_NAME = "Why Today";
const LOGO = `${SITE}/icons/icon-512.png`;

/** ISO date-time a story was published: generatedAt, else the edition date at 6 AM IST. */
export function publishedAt(story: Story, editionDate: string): string {
  if (story.generatedAt && !Number.isNaN(Date.parse(story.generatedAt))) return story.generatedAt;
  return `${editionDate}T06:00:00+05:30`;
}

/** Page metadata for one story at its canonical path. */
export function storyMetadata(story: Story, path: string, opts: { card?: string; editionDate: string }): Metadata {
  const image = opts.card
    ? { url: opts.card, width: 1080, height: 1350 }
    : story.headlineImage?.url
      ? { url: story.headlineImage.url }
      : { url: "/cards/site-share.png", width: 1080, height: 1350 };
  return {
    title: story.headline,
    description: story.summary,
    alternates: { canonical: path },
    openGraph: {
      title: story.headline,
      description: story.summary,
      type: "article",
      url: path,
      siteName: SITE_NAME,
      publishedTime: publishedAt(story, opts.editionDate),
      section: story.category,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: story.headline, description: story.summary, images: [image.url] },
  };
}

/** schema.org NewsArticle for a story page (rendered as <script type="application/ld+json">). */
export function newsArticleJsonLd(story: Story, path: string, editionDate: string, card?: string) {
  const images = [card ? `${SITE}${card}` : "", story.headlineImage?.url || ""].filter(Boolean);
  const published = publishedAt(story, editionDate);
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: story.headline.slice(0, 110),
    description: story.summary,
    image: images.length ? images : [`${SITE}/cards/site-share.png`],
    datePublished: published,
    dateModified: published,
    articleSection: story.category,
    inLanguage: "en-IN",
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${path}` },
    author: { "@type": "Organization", name: SITE_NAME, url: SITE },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE, logo: { "@type": "ImageObject", url: LOGO } },
  };
}

/** schema.org WebSite + Organization for the home page (site name shown in results). */
export function siteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE,
      inLanguage: "en-IN",
    },
    {
      "@context": "https://schema.org",
      "@type": "NewsMediaOrganization",
      name: SITE_NAME,
      url: SITE,
      logo: LOGO,
      description: "Daily Indian banking, economy and finance news, explained in plain language.",
    },
  ];
}

/** Safe <script type="application/ld+json"> payload (escapes "<" so content can't close the tag). */
export function jsonLd(data: unknown): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
