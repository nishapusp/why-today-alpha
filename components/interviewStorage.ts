// Per-device progress for /interview-prep. Storage can be blocked, so every
// call is best effort.
const DONE = "wt_interview_done";
const SCALE = "wt_interview_scale";

export function readDone(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(DONE) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function markDone(id: string) {
  try {
    localStorage.setItem(DONE, JSON.stringify(Array.from(new Set([...readDone(), id]))));
  } catch {
    /* storage unavailable */
  }
}

export function readScale(): number {
  try {
    const n = Number(localStorage.getItem(SCALE));
    return n >= 1 && n <= 5 ? n : 0;
  } catch {
    return 0;
  }
}

export function writeScale(s: number) {
  try {
    localStorage.setItem(SCALE, String(s));
  } catch {
    /* storage unavailable */
  }
}
