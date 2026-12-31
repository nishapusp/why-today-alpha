import { StoryChart as StoryChartData } from "@/lib/types";
import { CategoryStyle } from "@/lib/categoryStyle";

/**
 * "One chart explains everything" — a per-story mini bar chart.
 *
 * Deliberately dependency-free (no recharts/chart.js): 3-6 horizontal bars
 * cost nothing at runtime, render identically in SSR, and can't break on
 * mobile. generate-edition.js validates the data shape before it ever gets
 * here, but we re-guard anyway since archive JSON is hand-editable.
 *
 * Server component. Renders nothing when the story has no chart.
 */
export default function StoryChart({
  chart,
  cat,
}: {
  chart?: StoryChartData;
  cat: CategoryStyle;
}) {
  if (
    !chart ||
    !Array.isArray(chart.labels) ||
    !Array.isArray(chart.values) ||
    chart.labels.length < 2 ||
    chart.labels.length !== chart.values.length ||
    !chart.values.every((v) => typeof v === "number" && Number.isFinite(v))
  ) {
    return null;
  }

  const max = Math.max(...chart.values);
  const min = Math.min(...chart.values);
  // Bars scale from zero when all values are positive (honest proportions);
  // for mixed/negative series fall back to a min-based scale.
  const floor = min >= 0 ? 0 : min;
  const span = max - floor || 1;
  const latest = chart.values.length - 1;

  // "1.6%" not "1.6 %"; other units keep a space ("₹ lakh cr" style units go after the number).
  const formatValue = (v: number) => {
    const s = Math.abs(v) >= 1000 ? v.toLocaleString("en-IN") : String(v);
    if (!chart.unit) return s;
    return /^(%|x)$/i.test(chart.unit.trim()) ? `${s}${chart.unit.trim()}` : `${s} ${chart.unit}`;
  };

  return (
    <section
      aria-label={`Chart: ${chart.title}`}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 mb-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] mb-1.5" style={{ color: cat.accent }}>
        One chart explains it
      </p>
      <h3 className="font-display text-lg leading-snug text-[var(--text-primary)] mb-5 break-words">
        {chart.title}
      </h3>

      <div className="space-y-3.5">
        {chart.labels.map((label, i) => {
          const pct = Math.max(3, ((chart.values[i] - floor) / span) * 100);
          const isLatest = i === latest;
          return (
            <div key={`${label}-${i}`} className="min-w-0">
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span
                  className={`text-[13px] leading-tight break-words ${isLatest ? "font-semibold" : ""}`}
                  style={{ color: isLatest ? cat.deep : "var(--text-secondary)" }}
                >
                  {label}
                </span>
                <span
                  className={`text-sm tabular-nums whitespace-nowrap ${isLatest ? "font-bold" : "font-medium"}`}
                  style={{ color: isLatest ? cat.deep : "var(--text-primary)" }}
                >
                  {formatValue(chart.values[i])}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ background: cat.tint }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, background: isLatest ? cat.accent : `${cat.accent}66` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {chart.takeaway && (
        <p
          className="text-[14px] leading-relaxed mt-5 pt-4 border-t border-[var(--border)] text-[var(--text-primary)]"
        >
          <span className="font-semibold" style={{ color: cat.deep }}>
            Takeaway:{" "}
          </span>
          {chart.takeaway}
        </p>
      )}
    </section>
  );
}
