// app/sitemap.ts — from the edition + archive data (Blobs, else bundled files;
// see lib/editionStore.ts). Next.js serves this at https://whytoday.in/sitemap.xml
import type { MetadataRoute } from "next";
import { BANKS, QUESTIONS } from "@/lib/interview";
import { getEditionRaw, getArchiveIndexRaw, getArchiveDayRaw } from "@/lib/editionStore";

const BASE = "https://whytoday.in";
// Slugs are encoded: one archive slug ("l&t-…") contained "&", which made the whole XML invalid.
export const revalidate = 3600; // editions now arrive without a deploy

type DayLike = { date?: string; stories?: { slug?: string }[] } | null;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/archive`, changeFrequency: "daily", priority: 0.7 },
    { url: `${BASE}/glossary`, changeFrequency: "daily", priority: 0.5 },
    { url: `${BASE}/bankers-desk`, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE}/promotion-quiz`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/interview-prep`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/interview-prep/banks`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/interview-prep/changes`, changeFrequency: "monthly", priority: 0.6 },
    ...BANKS.map((b) => ({ url: `${BASE}/interview-prep/banks/${b.id}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...QUESTIONS.map((q) => ({ url: `${BASE}/interview-prep/${q.id}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];

  // Today's stories
  const edition = (await getEditionRaw()) as DayLike;
  for (const s of edition?.stories ?? []) {
    if (s?.slug) {
      entries.push({
        url: `${BASE}/story/${encodeURIComponent(s.slug)}`,
        ...(edition?.date ? { lastModified: edition.date } : {}),
        changeFrequency: "daily",
        priority: 0.9,
      });
    }
  }

  // Archived editions and their stories
  const index = await getArchiveIndexRaw();
  const dates: string[] = (Array.isArray(index) ? index : [])
    .map((e: { date?: string }) => e?.date || "")
    .filter((d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d));
  for (const date of dates) {
    entries.push({
      url: `${BASE}/archive/${date}`,
      lastModified: date,
      changeFrequency: "monthly",
      priority: 0.6,
    });
    const day = (await getArchiveDayRaw(date)) as DayLike;
    for (const s of day?.stories ?? []) {
      if (s?.slug) {
        entries.push({
          url: `${BASE}/archive/${date}/${encodeURIComponent(s.slug)}`,
          lastModified: date,
          changeFrequency: "monthly",
          priority: 0.5,
        });
      }
    }
  }
  return entries;
}
