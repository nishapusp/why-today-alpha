import Link from "next/link";

/**
 * Seasonal home-page entry point for /promotion-quiz (promotion season,
 * Dec 2026 onwards). Remove from app/page.tsx when the season ends; the
 * page itself stays reachable from the hamburger menu.
 */
export default function PromotionQuizPromo() {
  return (
    <Link
      href="/promotion-quiz"
      className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5"
    >
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--gold)" }}>
          Promotion season
        </span>
        <span className="block font-display text-[16px] text-[var(--text-primary)] leading-snug">
          Bank promotion mock tests: 425 questions, Scale I–VI, banking laws, 2026 updates
        </span>
      </span>
      <span
        className="shrink-0 rounded-lg px-3 py-2 text-[13px] font-semibold text-white"
        style={{ background: "var(--navy)" }}
      >
        Start
      </span>
    </Link>
  );
}
