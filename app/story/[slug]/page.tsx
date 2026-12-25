import { notFound, permanentRedirect } from "next/navigation";
import { getLatestEdition, getStoryBySlug, getArchiveIndex, getArchivedEdition } from "@/lib/getData";
import StoryDetailView from "@/components/StoryDetailView";
import { getTermDefinitions } from "@/lib/glossaryLookup";
import { storyMetadata, newsArticleJsonLd, jsonLd } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  if (!story) return {};
  const edition = await getLatestEdition();
  return storyMetadata(story, `/story/${slug}`, { card: `/cards/${slug}.png`, editionDate: edition.date });
}

export async function generateStaticParams() {
  const edition = await getLatestEdition();
  return edition.stories.map((story) => ({ slug: story.slug }));
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) {
    // Yesterday's shared links must never die: when the date rolls, a
    // story's canonical home moves to /archive/[date]/[slug]. Search the
    // archive (newest first) and redirect — WhatsApp shares and Google
    // index entries keep working forever.
    const index = await getArchiveIndex();
    const dates = index
      .map((e) => e.date)
      .sort()
      .reverse();
    for (const date of dates) {
      const archived = await getArchivedEdition(date);
      if (archived?.stories.some((s) => s.slug === slug)) {
        permanentRedirect(`/archive/${date}/${slug}`);
      }
    }
    notFound();
  }

  // Left/right story connect: neighbors within today's edition order.
  const edition = await getLatestEdition();
  const idx = edition.stories.findIndex((s) => s.slug === slug);
  const prevStory = idx > 0 ? edition.stories[idx - 1] : undefined;
  const nextStory =
    idx >= 0 && idx < edition.stories.length - 1 ? edition.stories[idx + 1] : undefined;

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLd(newsArticleJsonLd(story, `/story/${slug}`, edition.date, `/cards/${slug}.png`))}
    />
    <StoryDetailView
      story={story}
      backHref="/"
      backLabel="Back to today"
      prev={prevStory && { href: `/story/${prevStory.slug}`, headline: prevStory.headline }}
      next={nextStory && { href: `/story/${nextStory.slug}`, headline: nextStory.headline }}
      terms={await getTermDefinitions(story.knowledgeChain)}
      position={idx >= 0 ? { index: idx + 1, total: edition.stories.length } : undefined}
    />
    </>
  );
}
