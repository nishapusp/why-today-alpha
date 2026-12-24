"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { InterviewQuestion } from "@/lib/interview";
import { markDone, readScale } from "@/components/interviewStorage";

type Next = { id: string; q: string; scales: number[] };

/** Options first; choosing one (or skipping) opens the full explanation. */
export default function InterviewAnswer({ question, upcoming }: { question: InterviewQuestion; upcoming: Next[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(0);
  const result = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setScale(readScale());
  }, []);

  function reveal(i: number | null) {
    if (open) return;
    setPicked(i);
    setOpen(true);
    markDone(question.id);
    setTimeout(() => result.current?.focus({ preventScroll: true }), 0);
  }

  const next = upcoming.find((n) => scale === 0 || n.scales.includes(scale)) ?? upcoming[0];

  return (
    <>
      <p ref={result} tabIndex={-1} className="mt-5 text-[15px] font-bold outline-none" aria-live="polite">
        {!open && "Which answer would you give?"}
        {open && picked !== null && (question.options[picked].ok ? "Right. Here is the full explanation." : "Not the best answer. See why below.")}
        {open && picked === null && "Here is the full explanation."}
      </p>
      <ul className="mt-3 space-y-2.5">
        {question.options.map((o, i) => {
          const letter = "ABCDE"[i];
          const tone = !open
            ? { borderColor: "#b9ae94", background: "#fff" }
            : o.ok
              ? { borderColor: "#0b7a55", background: "#eef8f3" }
              : i === picked
                ? { borderColor: "#b3372f", background: "#fdf1f0" }
                : { borderColor: "var(--border)", background: "#fff" };
          return (
            <li key={o.t}>
              <button
                type="button"
                disabled={open}
                onClick={() => reveal(i)}
                className="flex w-full min-h-12 items-start gap-3 rounded-xl border-[1.5px] px-4 py-3 text-left text-[15.5px] leading-snug"
                style={{ ...tone, color: "var(--navy)" }}
              >
                <span className="font-bold">{letter}</span>
                <span className="flex-1">
                  <span className={open && o.ok ? "font-semibold" : ""}>{o.t}</span>
                  {open && (
                    <span className="block mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                      <strong style={{ color: o.ok ? "#0b7a55" : "#b3372f" }}>
                        {o.ok ? "Best answer." : i === picked ? "Your answer." : "Why not."}
                      </strong>{" "}
                      {o.why.replace(/^(Correct|No)\. /, "")}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {!open && (
        <button type="button" onClick={() => reveal(null)} className="mt-3 min-h-11 text-[14.5px] font-semibold underline underline-offset-4">
          Show the explanation without answering
        </button>
      )}

      {open && (
        <div className="mt-8 space-y-8">
          <section aria-labelledby="detail-title">
            <h2 id="detail-title" className="font-display text-[22px]">
              Explained in detail
            </h2>
            <div className="mt-2 space-y-3.5">
              {question.detail.map((p) => (
                <p key={p} className="text-[16px] leading-[1.7]">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section className="rounded-2xl p-5 text-white" style={{ background: "var(--navy)" }} aria-labelledby="say-title">
            <h2 id="say-title" className="text-[14px] font-bold" style={{ color: "var(--gold-light)" }}>
              How to say it in the interview
            </h2>
            <p className="mt-2 text-[16px] leading-[1.7]">{question.say}</p>
          </section>

          <section aria-labelledby="follow-title">
            <h2 id="follow-title" className="font-display text-[22px]">
              What they may ask next
            </h2>
            <dl className="mt-2 border-t" style={{ borderColor: "var(--border)" }}>
              {question.followUps.map((f) => (
                <div key={f.q} className="border-b py-3.5" style={{ borderColor: "var(--border)" }}>
                  <dt className="text-[15.5px] font-bold leading-snug">{f.q}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {(question.sources.length > 0 || question.usesBankData) && (
            <section aria-labelledby="source-title">
              <h2 id="source-title" className="text-[15px] font-bold">
                Sources
              </h2>
              <ul className="mt-1.5 space-y-1 text-[14.5px]">
                {question.usesBankData && (
                  <li>
                    <Link href="/interview-prep/banks" className="inline-flex min-h-11 items-center underline underline-offset-4">
                      Bank results used here, with each bank&apos;s sources
                    </Link>
                  </li>
                )}
                {question.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
                      {s.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {next && (
            <Link
              href={`/interview-prep/${next.id}`}
              className="block rounded-xl px-4 py-3.5"
              style={{ background: "var(--gold-light)", color: "var(--navy)" }}
            >
              <span className="block text-[13px] font-semibold">Next question</span>
              <span className="block text-[16px] font-bold leading-snug mt-0.5">{next.q}</span>
            </Link>
          )}
        </div>
      )}
    </>
  );
}
