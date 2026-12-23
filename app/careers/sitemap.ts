// Served at /careers/sitemap.xml. Separate from the build-time app/sitemap.ts
// because openings change daily in Netlify Blobs without a deploy.
import type { MetadataRoute } from "next";
import { getOpenCareers } from "@/lib/careers";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { jobs } = await getOpenCareers();
  return [
    { url: "https://whytoday.in/careers", changeFrequency: "daily", priority: 0.8 },
    ...jobs.map((j) => ({ url: `https://whytoday.in/careers/${j.slug}`, lastModified: j.verifiedOn, changeFrequency: "daily" as const, priority: 0.7 })),
  ];
}
