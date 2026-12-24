import type { Metadata } from "next";
import Link from "next/link";
import BankCompare from "@/components/BankCompare";
import BankersShare from "@/components/BankersShare";
import { BANKS, BANKS_META, METRICS, changeText, formatMetric } from "@/lib/interview";

const title = `Bank results compared: ${BANKS_META.quarterEnded} quarter`;
const description = `Margin, return on assets, cost to income, NPA, CASA and capital of ${BANKS.length} public sector and private banks, side by side.`;

export const metadata: Metadata = {
  title: `${title} — Why Today`,
  description,
  alternates: { canonical: "/interview-prep/banks" },
  openGraph: { title, description, url: "/interview-prep/banks", type: "website", images: [{ url: "/api/interview-prep/card?page=banks", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/api/interview-prep/card?page=banks"] },
};

export default function BanksPage() {
  const banks = BANKS.map((b) => ({
    id: b.id,
    name: b.name,
    group: b.group,
    values: Object.fromEntries(
      METRICS.map((m) => [m.key, { now: b.metrics[m.key].now, text: formatMetric(b.metrics[m.key].now, m.unit), change: changeText(b.metrics[m.key], m.unit) }])
    ),
  }));
  return (
    <main className="mx-auto max-w-2xl px-5 pt-5 pb-16" style={{ color: "var(--navy)" }}>
      <div className="flex items-center justify-between gap-3">
        <Link href="/interview-prep" className="inline-flex min-h-11 items-center text-[13.5px] font-semibold">
          ← Interview preparation
        </Link>
        <BankersShare compact="light" label="Share" title={title} intro="Public sector and private banks side by side:" path="/interview-prep/banks" />
      </div>
      <h1 className="font-display text-[31px] leading-[1.12] mt-1">Compare bank results</h1>
      <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] mt-2 mb-5">
        Quarter ended {BANKS_META.quarterEnded}, against {BANKS_META.yearAgo}. Tap a bank for its full picture and sources.
      </p>
      <BankCompare banks={banks} metrics={METRICS} />
      <p className="text-[13px] leading-relaxed text-[var(--text-secondary)] mt-6">
        Banks do not always define a ratio in the same way. Some figures come from news reports because the bank&apos;s own filing could not be opened; each
        bank&apos;s page says which. IndusInd Bank&apos;s figures are for the group. Next update: {BANKS_META.nextUpdate}. For study, not investment advice.
      </p>
    </main>
  );
}
