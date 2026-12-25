import { getGlossaryRaw } from "@/lib/editionStore";

export interface TermDefinition {
  term: string;
  definition: string;
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/\(.*?\)/g, "") // "Offer-for-Sale (OFS)" ≈ "Offer-for-Sale"
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function loadGlossary() {
  const raw = await getGlossaryRaw(); // Blobs (fresh) or bundled data/glossary.json; cached per instance
  if (!Array.isArray(raw)) return [];
  return (raw as { term: string; definition: string }[])
    .filter((e) => e && typeof e.term === "string")
    .map((e) => ({ ...e, key: normalize(e.term) }));
}

/**
 * Server-side: map a story's knowledgeChain term names onto their
 * cumulative-glossary definitions. Terms without a glossary entry are
 * still returned (with an empty definition) so the strip stays complete —
 * the client renders those as plain chips without an expandable panel.
 */
export async function getTermDefinitions(terms: string[]): Promise<TermDefinition[]> {
  const glossary = await loadGlossary();
  return terms.map((term) => {
    const key = normalize(term);
    const hit =
      glossary.find((g) => g.key === key) ??
      glossary.find((g) => g.key.includes(key) || key.includes(g.key));
    return { term, definition: hit?.definition ?? "" };
  });
}
