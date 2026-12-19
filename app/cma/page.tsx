import type { Metadata } from "next";
import Link from "next/link";
import CmaPilot from "@/components/CmaPilot";

export const metadata: Metadata = {
  title: "CMA preparation (pilot) — Why Today",
  robots: { index: false, follow: false },
};

export default function CmaPage() {
  return (
    <main className="mx-auto max-w-2xl pb-20">
      <header className="relative overflow-hidden px-5 pt-6 pb-7" style={{ background: "linear-gradient(165deg, var(--navy) 0%, var(--navy-deep) 100%)" }}>
        <Link href="/" className="text-[12.5px] font-semibold" style={{ color: "var(--gold-light)" }}>
          ← Home
        </Link>
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase mt-4" style={{ color: "var(--gold-light)" }}>
          Banker&apos;s toolkit · Pilot
        </p>
        <h1 className="font-display text-[28px] leading-tight text-white mt-1">CMA preparation</h1>
        <p className="text-[14.5px] leading-relaxed text-white/70 mt-2">
          Upload the financial statements and your assumptions. We prepare the CMA in the bank&apos;s break-up format or a general format,
          with live formulas, check rows and notes on anything unclear.
        </p>
      </header>
      <CmaPilot />
    </main>
  );
}
