import fs from "node:fs";
import path from "node:path";
import { getStore } from "@netlify/blobs";
import editionDataRaw from "@/data/edition.json";

/**
 * Edition content at request time (2026-12-25, to cut production deploys).
 *
 * The news bots used to publish by committing data/*.json to main, and every
 * push rebuilt and redeployed the whole site (15 Netlify credits each, ~250 a
 * month). Now they upload the same files to the Blobs store below
 * (scripts/sync-edition-blobs.js) and push with "[skip netlify]".
 *
 * Which copy wins: the sync writes meta.syncedAt. If this deploy was built
 * AFTER the last sync, the bundled files are at least as new (every data
 * commit is synced before it is pushed), so they are used; otherwise Blobs.
 * If Blobs is unreachable or a key is missing, the bundled files are used,
 * so the site never goes blank. getStore() throws during the static build
 * pass, which also lands on the bundled files.
 *
 * Keys in store "why-today-edition":
 *   meta                 { syncedAt: ISO, commit?: string }
 *   edition/latest       data/edition.json
 *   glossary/latest      data/glossary.json
 *   archive/index        data/archive/index.json
 *   archive/<date>       data/archive/<date>.json
 *   cards/<file>.png     share cards (served by /api/cards/[file])
 */
export const EDITION_STORE = "why-today-edition";
const BUILD_TIME = Number(process.env.WT_BUILD_TIME || 0);
const TTL_MS = 60_000; // per-instance cache; pages themselves revalidate every 5 minutes

const cache = new Map<string, { at: number; value: unknown }>();

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value as T;
  const value = await load();
  cache.set(key, { at: Date.now(), value });
  return value;
}

async function blobJson(key: string): Promise<unknown | null> {
  try {
    const raw = await getStore(EDITION_STORE).get(key, { type: "text" });
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function fileJson(rel: string): unknown | null {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", rel), "utf8"));
  } catch {
    return null;
  }
}

/** True when Blobs holds a newer sync than this deploy's bundled files. */
async function useBlobs(): Promise<boolean> {
  return cached("meta", async () => {
    const meta = (await blobJson("meta")) as { syncedAt?: string } | null;
    const synced = meta?.syncedAt ? Date.parse(meta.syncedAt) : NaN;
    if (!Number.isFinite(synced)) return false;
    return !BUILD_TIME || synced > BUILD_TIME;
  });
}

async function pick(blobKey: string, fallback: () => unknown | null): Promise<unknown | null> {
  return cached(`k:${blobKey}`, async () => {
    if (await useBlobs()) {
      const b = await blobJson(blobKey);
      if (b !== null) return b;
    }
    return fallback();
  });
}

export async function getEditionRaw(): Promise<Record<string, unknown>> {
  const v = await pick("edition/latest", () => editionDataRaw as unknown);
  return (v && typeof v === "object" ? v : editionDataRaw) as Record<string, unknown>;
}

export async function getGlossaryRaw(): Promise<unknown> {
  return pick("glossary/latest", () => fileJson("glossary.json"));
}

export async function getArchiveIndexRaw(): Promise<unknown> {
  return pick("archive/index", () => fileJson(path.join("archive", "index.json")));
}

export async function getArchiveDayRaw(date: string): Promise<unknown | null> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  return pick(`archive/${date}`, () => fileJson(path.join("archive", `${date}.json`)));
}

/**
 * Admin edits (app/api/admin/story): publish the edited edition to Blobs so it
 * shows without a deploy. Returns false if Blobs could not be written; the
 * caller then commits without "[skip netlify]" so a deploy carries the edit.
 */
export async function publishEditionBlob(json: string): Promise<boolean> {
  try {
    JSON.parse(json);
    const store = getStore(EDITION_STORE);
    await store.set("edition/latest", json);
    await store.setJSON("meta", { syncedAt: new Date().toISOString(), commit: "admin" });
    cache.clear();
    return true;
  } catch {
    return false;
  }
}
