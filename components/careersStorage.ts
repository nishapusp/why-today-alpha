// Per-phone convenience only (saved openings, document ticks). Storage can be
// missing or blocked, so every read and write degrades quietly.
const SAVED = "wt-careers-saved";

function read(key: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function write(key: string, v: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* storage blocked */
  }
}

export const readSaved = () => read(SAVED);
export const writeSaved = (v: string[]) => write(SAVED, v);
export const readDocs = (slug: string) => read(`wt-careers-docs:${slug}`);
export const writeDocs = (slug: string, v: string[]) => write(`wt-careers-docs:${slug}`, v);
