"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { QUIZ_LEVELS, QUIZ_UPDATED, QuizLevel, QuizQuestion } from "@/lib/promotionQuiz";

/**
 * Bank promotion mock tests (Scale I→VI + Budget & Economy).
 * Two modes: "learn" (answer + explanation after each question) and
 * "mock" (1 min/question timer, results at the end). Questions and options
 * are shuffled on every attempt. Best scores live in localStorage only —
 * no auth, no API, no Blobs, so this feature adds zero runtime cost.
 */

type Mode = "learn" | "mock";
type Screen = "home" | "quiz" | "result";

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepare(level: QuizLevel): QuizQuestion[] {
  return shuffle(level.qs).map((q) => {
    const p = shuffle([0, 1, 2, 3]);
    return { ...q, o: p.map((k) => q.o[k]), a: p.indexOf(q.a) };
  });
}

function readBest(id: string): number | null {
  try {
    const v = localStorage.getItem("wt_promo_best_" + id);
    return v ? parseInt(v, 10) : null;
  } catch {
    return null;
  }
}

function writeBest(id: string, score: number) {
  try {
    const prev = readBest(id) ?? 0;
    if (score > prev) localStorage.setItem("wt_promo_best_" + id, String(score));
  } catch {
    /* storage unavailable — ignore */
  }
}

export default function PromotionQuiz() {
  const [mode, setMode] = useState<Mode>("learn");
  const [screen, setScreen] = useState<Screen>("home");
  const [level, setLevel] = useState<QuizLevel | null>(null);
  const [qs, setQs] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState<(number | null)[]>([]);
  const [left, setLeft] = useState(0);
  const [armed, setArmed] = useState<"finish" | "quit" | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Best scores come from localStorage; the server snapshot is empty so
  // hydration matches, then the client fills them in.
  const bestJson = useSyncExternalStore(
    () => () => {},
    () => JSON.stringify(Object.fromEntries(QUIZ_LEVELS.map((l) => [l.id, readBest(l.id)]))),
    () => "{}"
  );
  const best = JSON.parse(bestJson) as Record<string, number | null>;

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const start = (l: QuizLevel) => {
    stopTimer();
    const prepared = prepare(l);
    setLevel(l);
    setQs(prepared);
    setIdx(0);
    setAns(new Array(prepared.length).fill(null));
    setArmed(null);
    setScreen("quiz");
    if (mode === "mock") {
      setLeft(prepared.length * 60);
      timer.current = setInterval(() => setLeft((s) => s - 1), 1000);
    }
    window.scrollTo(0, 0);
  };

  const score = () => qs.reduce((s, q, i) => s + (ans[i] === q.a ? 1 : 0), 0);

  const finish = () => {
    stopTimer();
    if (level) writeBest(level.id, score());
    setArmed(null);
    setScreen("result");
    window.scrollTo(0, 0);
  };

  // Auto-submit when the mock timer runs out.
  useEffect(() => {
    if (screen === "quiz" && mode === "mock" && left <= 0 && timer.current) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  // ---------- HOME ----------
  if (screen === "home") {
    return (
      <main className="max-w-2xl mx-auto px-4 py-6 pb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-5"
        >
          ← Back to today
        </Link>

        <div
          className="relative overflow-hidden rounded-2xl px-5 py-5"
          style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-deep) 100%)" }}
        >
          <div
            className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20"
            style={{ background: "var(--gold)", filter: "blur(30px)" }}
          />
          <p className="relative font-mono text-[11px] tracking-wide" style={{ color: "var(--gold-light)" }}>
            Updated {QUIZ_UPDATED}
          </p>
          <h1 className="relative font-display text-[24px] leading-tight text-white mt-1">
            Bank promotion mock tests
          </h1>
          <p className="relative text-[14px] text-white/75 mt-2">
            Scale I to VI, banking laws, Budget &amp; Economy 2026-27 and 2026 banking updates:{" "}
            {QUIZ_LEVELS.reduce((n, l) => n + l.qs.length, 0)} questions with an explanation for every
            answer. Free, no sign-up.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4">
          {(
            [
              ["learn", "Learn mode", "Answer and explanation after each question"],
              ["mock", "Mock test", "1 minute per question, results at the end"],
            ] as const
          ).map(([m, title, sub]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="text-left rounded-xl border-2 p-3 bg-[var(--surface)] min-h-[44px]"
              style={{ borderColor: mode === m ? "var(--gold)" : "var(--border)" }}
            >
              <span className="block text-[14px] font-semibold text-[var(--text-primary)]">{title}</span>
              <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">{sub}</span>
            </button>
          ))}
        </div>

        {(
          [
            ["promotion", "Promotion levels", "Concepts and rules by scale, plus Budget & Economy 2026-27"],
            ["laws", "Banking laws & general banking", "BR Act, RBI Act, NI Act, SARFAESI, IBC, contracts, KYC/AML: 25 each"],
            ["updates", "Banking updates 2026", "Current affairs in sets of 25: RBI circulars, schemes, payments, insurance"],
          ] as const
        ).map(([group, title, blurb]) => {
          const levels = QUIZ_LEVELS.filter((l) => l.group === group);
          return (
            <section key={group}>
              <h2 className="font-display text-lg text-[var(--text-primary)] mt-6">{title}</h2>
              <p className="text-[12px] text-[var(--text-secondary)] mb-3">{blurb}</p>
              <div className="space-y-2.5">
          {levels.map((l) => (
            <button
              key={l.id}
              onClick={() => start(l)}
              className="w-full flex items-center justify-between gap-3 text-left rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-[var(--text-primary)]">{l.name}</span>
                <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">{l.sub}</span>
                <span className="block text-[11px] text-[var(--text-secondary)] mt-1">
                  {l.qs.length} questions
                  {best[l.id] != null && (
                    <span style={{ color: "var(--emerald)" }} className="font-semibold">
                      {" "}· Best {best[l.id]}/{l.qs.length}
                    </span>
                  )}
                </span>
              </span>
              <span
                className="shrink-0 rounded-lg px-3 py-2 text-[13px] font-semibold text-white"
                style={{ background: "var(--navy)" }}
              >
                Start
              </span>
            </button>
          ))}
              </div>
            </section>
          );
        })}

        <p className="text-[12px] text-[var(--text-secondary)] mt-8">
          Practice questions compiled by Why Today from RBI publications, Union Budget 2026-27
          documents, the 16th Finance Commission report and official data as of {QUIZ_UPDATED}.
          Rules change, so check the latest RBI Master Directions and your bank&apos;s circulars before
          the exam. Not an official question paper of any bank.
        </p>
      </main>
    );
  }

  if (!level) return null;
  const n = qs.length;

  // ---------- QUIZ ----------
  if (screen === "quiz") {
    const q = qs[idx];
    const a = ans[idx];
    const revealed = mode === "learn" && a !== null;
    const unanswered = ans.filter((x) => x === null).length;
    const mm = Math.max(0, Math.floor(left / 60));
    const ss = Math.max(0, left % 60);

    const pick = (k: number) => {
      if (revealed) return;
      const next = ans.slice();
      next[idx] = k;
      setAns(next);
      setArmed(null);
    };

    const onNext = () => {
      if (idx < n - 1) {
        setIdx(idx + 1);
        setArmed(null);
        window.scrollTo(0, 0);
        return;
      }
      if (unanswered > 0 && armed !== "finish") {
        setArmed("finish");
        return;
      }
      finish();
    };

    const onQuit = () => {
      if (armed !== "quit") {
        setArmed("quit");
        return;
      }
      stopTimer();
      setScreen("home");
    };

    return (
      <main className="max-w-2xl mx-auto px-4 py-6 pb-16">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex justify-between items-center text-[13px] text-[var(--text-secondary)] mb-2">
            <span>
              {level.name} · Q {idx + 1}/{n}
            </span>
            {mode === "mock" && (
              <span className="font-mono font-semibold" style={{ color: left <= 60 ? "var(--crimson)" : "var(--navy)" }}>
                {mm}:{String(ss).padStart(2, "0")}
              </span>
            )}
          </div>
          <div className="h-1.5 rounded-full bg-[var(--border)] overflow-hidden mb-4">
            <div className="h-full" style={{ width: `${((idx + 1) / n) * 100}%`, background: "var(--gold)" }} />
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--gold)" }}>
            {q.t}
          </p>
          <p className="text-[17px] font-semibold text-[var(--text-primary)] mt-1 mb-4 leading-snug">{q.q}</p>

          <div className="space-y-2">
            {q.o.map((opt, k) => {
              let border = "var(--border)";
              let bg = "transparent";
              if (revealed && k === q.a) {
                border = "var(--emerald)";
                bg = "rgba(14,157,110,0.10)";
              } else if (revealed && k === a) {
                border = "var(--crimson)";
                bg = "rgba(201,59,59,0.08)";
              } else if (!revealed && k === a) {
                border = "var(--navy)";
                bg = "rgba(11,26,51,0.06)";
              }
              return (
                <button
                  key={k}
                  onClick={() => pick(k)}
                  disabled={revealed}
                  className="w-full text-left rounded-xl border-[1.5px] px-3.5 py-3 text-[15px] text-[var(--text-primary)] min-h-[44px]"
                  style={{ borderColor: border, background: bg }}
                >
                  {String.fromCharCode(65 + k)}. {opt}
                </button>
              );
            })}
          </div>

          {revealed && (
            <div
              className="mt-3 rounded-lg p-3 text-[14px] text-[var(--text-primary)]"
              style={{ borderLeft: "4px solid var(--gold)", background: "rgba(200,149,47,0.08)" }}
            >
              <b>{a === q.a ? "Correct. " : `Answer: ${q.o[q.a]}. `}</b>
              {q.e}
            </div>
          )}

          {armed === "finish" && (
            <p className="text-[13px] mt-3" style={{ color: "var(--crimson)" }}>
              {unanswered} question(s) unanswered. Tap Finish again to submit.
            </p>
          )}

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => {
                setIdx(Math.max(0, idx - 1));
                setArmed(null);
              }}
              disabled={idx === 0}
              className="rounded-xl border-[1.5px] py-3 text-[15px] font-semibold disabled:opacity-40"
              style={{ borderColor: "var(--navy)", color: "var(--navy)" }}
            >
              ← Back
            </button>
            <button
              onClick={onNext}
              className="rounded-xl py-3 text-[15px] font-semibold text-white"
              style={{ background: "var(--navy)" }}
            >
              {idx === n - 1 ? "Finish" : "Next →"}
            </button>
          </div>
        </div>

        <button onClick={onQuit} className="mt-3 text-[13px] text-[var(--text-secondary)] px-2 py-2">
          {armed === "quit" ? "Tap again to quit" : "✕ Quit test"}
        </button>
      </main>
    );
  }

  // ---------- RESULT ----------
  const sc = score();
  const pct = Math.round((sc / n) * 100);
  const verdict =
    pct >= 80
      ? `${pct}%. Promotion-ready on this set. Try the next level up.`
      : pct >= 60
        ? `${pct}%. Good base. Go through the explanations below to close the gaps.`
        : `${pct}%. Go through the review below and retry. Each attempt shuffles the questions.`;
  const shareUrl =
    typeof window !== "undefined" ? `${window.location.origin}/promotion-quiz` : "https://whytoday.in/promotion-quiz";
  const shareText = `I scored ${sc}/${n} on the ${level.name} bank promotion mock test on Why Today 🏦\n\nFree practice for Scale I to VI, banking laws, Budget 2026-27 and 2026 updates, with explanations.\nTry it: ${shareUrl}`;

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 pb-16">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--gold)" }}>
          {level.name} · {mode === "mock" ? "Mock test" : "Learn mode"}
        </p>
        <p className="font-display text-[48px] leading-none mt-2" style={{ color: "var(--navy)" }}>
          {sc}/{n}
        </p>
        <p className="text-[14px] text-[var(--text-secondary)] mt-2">{verdict}</p>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl py-3 mt-4 text-[15px] font-semibold text-white"
          style={{ background: "var(--gold)" }}
        >
          Share score on WhatsApp
        </a>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <button
            onClick={() => start(level)}
            className="rounded-xl border-[1.5px] py-3 text-[15px] font-semibold"
            style={{ borderColor: "var(--navy)", color: "var(--navy)" }}
          >
            Retry
          </button>
          <button
            onClick={() => setScreen("home")}
            className="rounded-xl border-[1.5px] py-3 text-[15px] font-semibold"
            style={{ borderColor: "var(--navy)", color: "var(--navy)" }}
          >
            All levels
          </button>
        </div>
      </div>

      <h2 className="font-display text-lg text-[var(--text-primary)] mt-6 mb-3">Answer review</h2>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4">
        {qs.map((q, i) => {
          const a = ans[i];
          const ok = a === q.a;
          return (
            <div key={i} className="py-3 border-t border-[var(--border)] first:border-t-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--gold)" }}>
                {q.t}
              </p>
              <p className="text-[15px] font-semibold text-[var(--text-primary)]">
                {i + 1}. {q.q}
              </p>
              <p className="text-[13px] mt-1" style={{ color: ok ? "var(--emerald)" : "var(--crimson)" }}>
                {a === null ? "Not answered" : `${ok ? "✓" : "✗"} Your answer: ${q.o[a]}`}
              </p>
              {!ok && (
                <p className="text-[13px]" style={{ color: "var(--emerald)" }}>
                  Correct: {q.o[q.a]}
                </p>
              )}
              <p className="text-[13px] text-[var(--text-secondary)] mt-1">{q.e}</p>
            </div>
          );
        })}
      </div>

      <Link
        href="/"
        className="block rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 mt-4 text-[14px] text-[var(--text-primary)]"
      >
        Interviews ask about <b>current</b> policy. Read today&apos;s Why Today stories →
      </Link>
    </main>
  );
}
