import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BankersShare from "@/components/BankersShare";
import { BANKS, BANKS_META, METRICS, bankAnswer, changeText, formatMetric, getBank, middle, strengthAndWatch } from "@/lib/interview";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return BANKS.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const b = getBank(id);
  if (!b) return { title: "Bank results — Why Today" };
  const title = `${b.name}: ${BANKS_META.quarterEnded} quarter for your interview`;
  const description = `${b.name}'s profit, margin, NPA, cost and capital compared with public sector and private banks, with a model answer.`;
  const image = `/api/interview-prep/card?bank=${b.id}`;
  return {
    title: `${title} — Why Today`,
    description,
    alternates: { canonical: `/interview-prep/banks/${b.id}` },
    openGraph: { title, description, url: `/interview-prep/banks/${b.id}`, type: "article", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function BankPage({ params }: Props) {
  const { id } = await params;
  const b = getBank(id);
  if (!b) notFound();
  const sw = strengthAndWatch(b);
  const primary = b.sources.some((s) => s.primary);

  return (
    <main className="mx-auto max-w-2xl px-5 pt-5 pb-16" style={{ color: "var(--navy)" }}>
      <Link href="/interview-prep/banks" className="inline-flex min-h-11 items-center text-[13.5px] font-semibold">
        ← All banks
      </Link>
      <h1 className="font-display text-[31px] leading-[1.12] mt-1">{b.name}</h1>
      <p className="text-[15px] text-[var(--text-secondary)] mt-1.5">
        Quarter ended {BANKS_META.quarterEnded}, against {BANKS_META.yearAgo}
      </p>

      <section className="mt-5 rounded-2xl p-5 text-white" style={{ background: "var(--navy)" }} aria-labelledby="say-title">
        <h2 id="say-title" className="text-[14px] font-bold" style={{ color: "var(--gold-light)" }}>
          If they ask: how is your bank doing?
        </h2>
        <p className="mt-2 text-[16px] leading-[1.7]">{bankAnswer(b).join(" ")}</p>
        {(sw.strength || sw.watch) && (
          <dl className="mt-3 border-t border-white/20 pt-3 space-y-2 text-[15px] leading-relaxed">
            {sw.strength && (
              <div>
                <dt className="inline font-bold">Strength to mention: </dt>
                <dd className="inline">{sw.strength}</dd>
              </div>
            )}
            {sw.watch && (
              <div>
                <dt className="inline font-bold">Point to watch: </dt>
                <dd className="inline">{sw.watch}</dd>
              </div>
            )}
          </dl>
        )}
      </section>

      <section className="mt-8" aria-labelledby="why-title">
        <h2 id="why-title" className="font-display text-[22px]">
          What moved the numbers
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-[15.5px] leading-relaxed">
          {b.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8" aria-labelledby="table-title">
        <h2 id="table-title" className="font-display text-[22px]">
          The ratios, against peers
        </h2>
        <p className="mt-1 text-[14px] leading-relaxed text-[var(--text-secondary)]">
          &ldquo;Middle&rdquo; is the bank in the centre when the group is lined up from low to high, leaving out {b.name}.
        </p>
        <dl className="mt-3 border-t" style={{ borderColor: "var(--border)" }}>
          {METRICS.map((m) => {
            const v = b.metrics[m.key];
            const change = changeText(v, m.unit);
            // Rupee totals show size, so only ratios are compared; coverage is defined differently across the two groups.
            const psb = m.unit === "%" && !(m.key === "pcr" && b.group === "private") ? middle(m.key, "psb", b.id) : null;
            const pvt = m.unit === "%" && !(m.key === "pcr" && b.group === "psb") ? middle(m.key, "private", b.id) : null;
            return (
              <div key={m.key} className="border-b py-3.5" style={{ borderColor: "var(--border)" }}>
                <dt className="flex items-baseline justify-between gap-3">
                  <span className="text-[15.5px] font-semibold">{m.name}</span>
                  <span className={`shrink-0 text-[16px] font-bold tabular-nums ${v.now === null ? "text-[var(--text-secondary)]" : ""}`}>{formatMetric(v.now, m.unit)}</span>
                </dt>
                <dd className="mt-0.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {m.what}
                  {v.yearAgo !== null && (
                    <span className="block">
                      Year ago {formatMetric(v.yearAgo, m.unit)}
                      {change && ` · ${change}`}
                    </span>
                  )}
                  {(psb !== null || pvt !== null) && (
                    <span className="block font-semibold" style={{ color: "var(--navy)" }}>
                      {[psb !== null ? `Middle public sector bank ${psb.toFixed(2)}%` : null, pvt !== null ? `middle private bank ${pvt.toFixed(2)}%` : null]
                        .filter(Boolean)
                        .join(" · ")
                        .replace(/^m/, "M")}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="mt-6 rounded-xl p-4" style={{ background: "#f6efdf" }} aria-labelledby="care-title">
        <h2 id="care-title" className="text-[15px] font-bold">
          Before you quote these
        </h2>
        <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed">
          {b.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
          {!primary && <li>These figures come from news reports, as the bank&apos;s own filing could not be opened. Match them with your bank&apos;s press release.</li>}
        </ul>
      </section>

      <section className="mt-6" aria-labelledby="source-title">
        <h2 id="source-title" className="text-[15px] font-bold">
          Sources
        </h2>
        <ul className="mt-1 text-[14.5px]">
          {b.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
                {s.name}
                {s.primary && " (official)"} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6">
        <BankersShare
          title={`${b.name}: ${BANKS_META.quarterEnded} quarter results for your interview`}
          path={`/interview-prep/banks/${b.id}`}
          intro="Compared with public sector and private banks:"
          label="Share with colleagues"
        />
      </div>
    </main>
  );
}
