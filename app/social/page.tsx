import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getStore } from "@netlify/blobs";
import { requireAdmin } from "@/lib/adminAuth";
import SocialCarousel, { type SocialStory } from "@/components/SocialCarousel";

// Private page for the admin: today's social carousels (Instagram images and
// LinkedIn PDFs) rendered by scripts/generate-social-cards.js, ready to share.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Social cards", robots: { index: false, follow: false } };

type SocialIndex = { date: string; generatedAt: string; stories: SocialStory[] };

export default async function SocialPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const admin = await requireAdmin();
  if (!admin) redirect("/");

  const q = (await searchParams).date;
  let date = typeof q === "string" && /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : "";
  let index: SocialIndex | null = null;
  try {
    const store = getStore("why-today-social");
    if (!date) date = ((await store.get("latest", { type: "text" })) || "").trim();
    const raw = date ? await store.get(`${date}/index.json`, { type: "text" }) : null;
    index = raw ? (JSON.parse(raw) as SocialIndex) : null;
  } catch {
    index = null;
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-6 pb-24">
      <h1 className="font-display text-2xl text-[var(--text-primary)] mb-1">Social cards</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6">
        {index ? `${index.stories.length} carousels for ${index.date}` : "No carousels yet. They appear after the morning edition is published."}
      </p>
      {index?.stories.map((s) => (
        <SocialCarousel key={s.slug} date={index!.date} story={s} />
      ))}
    </main>
  );
}
