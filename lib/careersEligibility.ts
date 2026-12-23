import type { CareerCheck } from "@/lib/careers";

export type CareerCategory = "gen" | "obc" | "sc";
export type CheckResult = { ok: boolean; title: string; text: string };

/** Completed years on `asOn` for a YYYY-MM-DD birth date. */
export function ageOn(dob: string, asOn: string): number {
  const [y, m, d] = dob.split("-").map(Number);
  const [Y, M, D] = asOn.split("-").map(Number);
  return Y - y - (M < m || (M === m && D < d) ? 1 : 0);
}

/**
 * Quick guide only. Notices differ on whether someone who has already
 * completed the maximum age still qualifies, so that one year is reported as
 * borderline instead of a yes or no.
 */
export function checkEligibility(c: CareerCheck, dob: string, cat: CareerCategory, option: number | null): CheckResult {
  const hasAge = c.minAge !== undefined || c.maxAge !== undefined;
  if (hasAge && !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return { ok: false, title: "Add your date of birth", text: "It is needed to check the age limit." };
  if (hasAge) {
    const age = ageOn(dob, c.asOn);
    const max = c.maxAge === undefined ? Infinity : c.maxAge + (cat === "obc" ? c.relax?.obc ?? 0 : cat === "sc" ? c.relax?.sc ?? 0 : 0);
    if (c.minAge !== undefined && age < c.minAge)
      return { ok: false, title: "Below the minimum age", text: `The minimum is ${c.minAge}. You were ${age} on the date they count from.` };
    if (age > max) return { ok: false, title: "Above the age limit", text: `The limit in this category is ${max}. You were ${age} on the date they count from.` };
    if (age === max)
      return { ok: false, title: "Borderline on age", text: `You had already turned ${max}, which is the limit. Check the birth dates given in the official notice.` };
  }
  const o = option === null ? undefined : c.options[option];
  if (!o) return { ok: false, title: "One more answer needed", text: "Choose the option that fits you best." };
  if (!o.ok) return { ok: false, title: "This may not fit", text: "The main requirement does not match. Read the official notice before ruling it out." };
  return { ok: true, title: "You look eligible", text: "You fit the main rules checked here. Confirm in the official notice before you apply." };
}
