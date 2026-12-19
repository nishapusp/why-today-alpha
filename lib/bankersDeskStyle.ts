// Colour per Bankers' Desk "kind" label. Unknown kinds fall back to gold.
const KIND_COLORS: [RegExp, string][] = [
  [/rbi|circular|direction/i, "#3767c9"],
  [/compliance|kyc|aml|audit/i, "#c93b3b"],
  [/pay|hr|pension|wage|staff/i, "#0e9d6e"],
  [/exam|career|promotion|iibf/i, "#8b5cf6"],
  [/payment|upi|digital|npci/i, "#0891b2"],
  [/rate|market|liquidity|bond/i, "#d97706"],
  [/credit|loan|msme|npa/i, "#be185d"],
];

export function kindColor(kind: string): string {
  for (const [re, c] of KIND_COLORS) if (re.test(kind)) return c;
  return "#c8952f";
}
