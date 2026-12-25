import { Category, Edition, Sentiment, Story, Trend } from "./types";
import { getEditionRaw, getArchiveIndexRaw, getArchiveDayRaw } from "./editionStore";

const VALID_TRENDS: Trend[] = ["up", "down", "flat"];
const VALID_SENTIMENTS: Sentiment[] = ["positive", "caution", "critical", "neutral"];
const VALID_CATEGORIES: Category[] = ["Banking", "Economy", "Technology", "World", "Policy", "Corporate", "IPO", "Startups", "AI"];

/**
 * edition.json is generated fresh by Gemini every morning — it's real
 * content from an AI, not hand-written static data, so it won't always
 * perfectly match our strict TypeScript unions (e.g. numberTrend might
 * come back as something other than exactly "up"/"down"/"flat"). Rather
 * than trust a raw `as Edition` cast — which fails the entire production
 * BUILD if any single field is off — we normalize defensively here, so a
 * stray value degrades gracefully to a safe default instead of taking
 * the whole site down.
 */
function normalizeStory(raw: Record<string, unknown>): Story {
  const category = VALID_CATEGORIES.includes(raw.category as Category)
    ? (raw.category as Category)
    : "Economy";
  const sentiment = VALID_SENTIMENTS.includes(raw.sentiment as Sentiment)
    ? (raw.sentiment as Sentiment)
    : "neutral";

  return {
    headline: String(raw.headline ?? "Untitled story"),
    slug: String(raw.slug ?? "untitled"),
    category,
    summary: String(raw.summary ?? ""),
    quickRead: String(raw.quickRead ?? ""),
    understandRead: String(raw.understandRead ?? ""),
    deepDiveRead: String(raw.deepDiveRead ?? ""),
    whatHappened: String(raw.whatHappened ?? ""),
    whyToday: String(raw.whyToday ?? ""),
    whyCare: String(raw.whyCare ?? ""),
    whatNext: String(raw.whatNext ?? ""),
    timeline: Array.isArray(raw.timeline) ? (raw.timeline as Story["timeline"]) : undefined,
    keyNumbers: Array.isArray(raw.keyNumbers) ? (raw.keyNumbers as Story["keyNumbers"]) : [],
    knowledgeChain: Array.isArray(raw.knowledgeChain) ? (raw.knowledgeChain as string[]) : [],
    ifYoureWondering: Array.isArray(raw.ifYoureWondering) ? (raw.ifYoureWondering as Story["ifYoureWondering"]) : [],
    officialSources: Array.isArray(raw.officialSources) ? (raw.officialSources as Story["officialSources"]) : [],
    readMinutes: Number.isFinite(Number(raw.readMinutes)) ? Number(raw.readMinutes) : 3,
    sentiment,
    headlineImage: raw.headlineImage as Story["headlineImage"],
    generatedAt: typeof raw.generatedAt === "string" ? raw.generatedAt : undefined,
    quiz: Array.isArray(raw.quiz) ? (raw.quiz as Story["quiz"]) : undefined,
    // Fields below were once silently stripped here (same bug class that
    // previously ate generatedAt and quiz): anything the generator writes
    // MUST be listed or the UI never sees it, even though it's in the JSON.
    timeMachine:
      raw.timeMachine && typeof raw.timeMachine === "object"
        ? (raw.timeMachine as Story["timeMachine"])
        : undefined,
    chart:
      raw.chart && typeof raw.chart === "object"
        ? (raw.chart as Story["chart"])
        : undefined,
    notificationHeadline:
      typeof raw.notificationHeadline === "string" ? raw.notificationHeadline : undefined,
    whatsappHeadline:
      typeof raw.whatsappHeadline === "string" ? raw.whatsappHeadline : undefined,
  };
}

function normalizeEdition(raw: Record<string, unknown>): Edition {
  const trend = VALID_TRENDS.includes(raw.numberTrend as Trend) ? (raw.numberTrend as Trend) : "flat";
  const stories = Array.isArray(raw.stories) ? raw.stories.map((s) => normalizeStory(s as Record<string, unknown>)) : [];

  return {
    date: String(raw.date ?? ""),
    slug: String(raw.slug ?? raw.date ?? "edition"),
    themeTitle: String(raw.themeTitle ?? ""),
    themeDescription: String(raw.themeDescription ?? ""),
    themeIcon: (raw.themeIcon as Edition["themeIcon"]) ?? "chart",
    numberValue: String(raw.numberValue ?? ""),
    numberLabel: String(raw.numberLabel ?? ""),
    numberTrend: trend,
    wordOfTheDay: raw.wordOfTheDay as Edition["wordOfTheDay"],
    podcastNotes: raw.podcastNotes as string | undefined,
    stories,
    vocabulary: Array.isArray(raw.vocabulary) ? (raw.vocabulary as Edition["vocabulary"]) : [],
    questions: Array.isArray(raw.questions) ? (raw.questions as Edition["questions"]) : [],
  };
}

/**
 * Today's edition. Since 2026-12-25 the bots publish it to Netlify Blobs
 * (no deploy); lib/editionStore.ts falls back to the bundled
 * data/edition.json when Blobs is older or unreachable.
 */
export async function getLatestEdition(): Promise<Edition> {
  return normalizeEdition(await getEditionRaw());
}

export async function getStoryBySlug(slug: string): Promise<Story | undefined> {
  const edition = await getLatestEdition();
  return edition.stories.find((s) => s.slug === slug);
}

/**
 * Homepage feed with yesterday's leftovers filling the gap.
 *
 * Early in the day only a few of the day's ~15 stories have been generated
 * (the pipeline runs in batches), so the feed would otherwise look sparse.
 * Instead we fill remaining slots with yesterday's stories that haven't
 * been replaced yet — same slug appearing in today's edition means it WAS
 * replaced, so it's excluded here to avoid a duplicate.
 *
 * Carried-over stories keep their original `generatedAt`, which is what
 * Top10List already uses to render the "↺ from <date>" badge — no new
 * field needed, and no risk of a carried story being mistaken for new.
 * As later batches land in edition.json, they push carry-overs out
 * automatically once the total reaches 15.
 */
export async function getHomeStories(): Promise<Story[]> {
  const edition = await getLatestEdition();
  const todaysStories = edition.stories.slice(0, 15);
  if (todaysStories.length >= 15) return todaysStories;

  const archiveIndex = await getArchiveIndex();
  const yesterdayEntry = archiveIndex.find((e) => e.date !== edition.date);
  if (!yesterdayEntry) return todaysStories;

  const yesterdayEdition = await getArchivedEdition(yesterdayEntry.date);
  if (!yesterdayEdition) return todaysStories;

  const todaySlugs = new Set(todaysStories.map((s) => s.slug));
  const carryOver = yesterdayEdition.stories.filter((s) => !todaySlugs.has(s.slug));

  return [...todaysStories, ...carryOver].slice(0, 15);
}

// --- Archive -----------------------------------------------------------
// data/archive/index.json + data/archive/YYYY-MM-DD.json are written by
// scripts/roll-date.js at midnight IST (see that script for details) and
// synced to Blobs; read through lib/editionStore.ts (Blobs, else bundled).

export interface ArchiveIndexEntry {
  date: string; // YYYY-MM-DD
  themeTitle: string;
  numberValue: string;
  numberLabel: string;
  storyCount: number;
}

export async function getArchiveIndex(): Promise<ArchiveIndexEntry[]> {
  const parsed = await getArchiveIndexRaw();
  return Array.isArray(parsed) ? (parsed as ArchiveIndexEntry[]) : []; // no archive yet is fine
}

export async function getArchivedEdition(date: string): Promise<Edition | null> {
  // Guard against path traversal — date must be a plain YYYY-MM-DD.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const raw = await getArchiveDayRaw(date);
  return raw && typeof raw === "object" ? normalizeEdition(raw as Record<string, unknown>) : null;
}

export async function getArchivedStoryBySlug(date: string, slug: string): Promise<Story | undefined> {
  const edition = await getArchivedEdition(date);
  return edition?.stories.find((s) => s.slug === slug);
}

export interface CategoryHighlight {
  headline: string;
  slug: string;
  date: string; // archive date this story belongs to — needed for /archive/[date]/[slug]
  summary: string;
}

// Bounded lookback and per-category cap — same reasoning as
// scripts/generate-share-cards.js's ARCHIVE_DAYS_TO_COVER: keeps this
// bounded rather than scanning the whole, ever-growing archive on every
// call. Dates are read newest-first and each category stops accepting
// once full, so this naturally returns each category's most recent
// stories without needing a separate sort step.
const CATEGORY_ARCHIVE_LOOKBACK_DAYS = 30;
const CATEGORY_ARCHIVE_PER_CATEGORY = 4;

/**
 * Groups recent archived stories by category, for the homepage's
 * "Browse by category" section — added 2026-08-07 so the home page still
 * looks full on a day the live edition falls short of its target, and
 * gives readers a way into older coverage in a category they follow.
 * `excludeSlugs` should be today's live slugs, so a story isn't shown
 * twice on the same page.
 */
export async function getCategoryArchiveHighlights(
  excludeSlugs: Set<string> = new Set()
): Promise<Partial<Record<Category, CategoryHighlight[]>>> {
  const index = await getArchiveIndex();
  const recentDates = index
    .map((e) => e.date)
    .sort()
    .reverse()
    .slice(0, CATEGORY_ARCHIVE_LOOKBACK_DAYS);

  const byCategory: Partial<Record<Category, CategoryHighlight[]>> = {};
  for (const date of recentDates) {
    const edition = await getArchivedEdition(date);
    if (!edition) continue;
    for (const story of edition.stories) {
      if (excludeSlugs.has(story.slug)) continue;
      const list = byCategory[story.category] || (byCategory[story.category] = []);
      if (list.length >= CATEGORY_ARCHIVE_PER_CATEGORY) continue;
      list.push({ headline: story.headline, slug: story.slug, date, summary: story.summary });
    }
  }
  return byCategory;
}

// Quick Reads / Pulse feed is served by app/api/quick-reads/route.ts,
// reading from Netlify Blobs — not from a file here, since (per the
// 2026-07-15 redesign) that content updates independently of deploys and
// no longer exists as a committed file. The swipe UI fetches that route
// directly rather than going through getData.ts.
