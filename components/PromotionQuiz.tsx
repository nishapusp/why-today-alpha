"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SignInButton, useUser } from "@clerk/nextjs";
import {
  QUIZ_CATEGORIES,
  QUIZ_QUESTIONS,
  QUIZ_SCALES,
  QUIZ_SET_SIZE,
  QUIZ_UPDATED,
  QuizQuestion,
} from "@/lib/promotionQuiz";
import { challengeQuery, QuizChallenge, quizCatLabel } from "@/lib/promotionQuizShare";

/**
 * Bank promotion mock tests, organised by topic.
 *
 * - Each test is 25 questions drawn from a topic pool (or all topics, or a
 *   promotion scale chosen from the optional dropdown).
 * - Sign-in is optional. Signed-in users' seen questions are stored
 *   (Netlify Blobs via /api/promotion-quiz/progress) so new tests prefer
 *   questions they have not seen; guests get the same on one device only
 *   (localStorage). Once a pool is exhausted, repeats fill
 *   the gap and the user is told.
 * - Two modes: learn (answer + explanation after each question) and timed
 *   (1 minute per question, results at the end).
 * - Share buttons use the native share sheet where available, else
 *   WhatsApp. Score shares carry ?s=&n=&c=&by= so the link preview becomes
 *   a personalised "can you beat it?" card (see app/api/promotion-quiz/card).
 */

type Mode = "learn" | "mock";
type Screen = "home" | "quiz" | "result";
type Test = { key: string; qs: QuizQuestion[]; repeats: number };
type Progress = { seen: string[]; attempts: { cat: string; score: number; total: number; at: string }[] };

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleOptions(q: QuizQuestion): QuizQuestion {
  const p = shuffle([0, 1, 2, 3]);
  return { ...q, o: p.map((k) => q.o[k]), a: p.indexOf(q.a) };
}

/** Pick up to QUIZ_SET_SIZE questions, unseen first, in pool priority order. */
function pick(pools: QuizQuestion[][], seen: Set<string>): { qs: QuizQuestion[]; repeats: number } {
  const chosen: QuizQuestion[] = [];
  const taken = new Set<string>();
  for (const pool of pools) {
    for (const q of shuffle(pool.filter((x) => !seen.has(x.id) && !taken.has(x.id)))) {
      if (chosen.length >= QUIZ_SET_SIZE) break;
      chosen.push(q);
      taken.add(q.id);
    }
  }
  let repeats = 0;
  for (const pool of pools) {
    for (const q of shuffle(pool.filter((x) => !taken.has(x.id)))) {
      if (chosen.length >= QUIZ_SET_SIZE) break;
      chosen.push(q);
      taken.add(q.id);
      repeats++;
    }
  }
  return { qs: shuffle(chosen).map(shuffleOptions), repeats };
}

function poolsFor(key: string): QuizQuestion[][] {
  if (key === "mixed") return [QUIZ_QUESTIONS];
  const sc = /^scale([1-5])$/.exec(key);
  if (sc) {
    const s = Number(sc[1]);
    // The scale's own questions first, then general questions (no scale tag).
    return [QUIZ_QUESTIONS.filter((q) => q.s === s), QUIZ_QUESTIONS.filter((q) => q.s === undefined)];
  }
  return [QUIZ_QUESTIONS.filter((q) => q.cat === key)];
}

async function shareLink(url: string, text: string) {
  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({ title: "Bank promotion mock test — Why Today", text, url });
      return;
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return; // user closed the share sheet
    }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener");
}

// Guests (not signed in) get best-effort no-repeat tracking on this
// device only; signed-in users are tracked server-side across devices.
const GUEST_KEY = "wt_promo_guest_seen";
function readGuestSeen(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(GUEST_KEY) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
function addGuestSeen(ids: string[]) {
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(Array.from(new Set([...readGuestSeen(), ...ids]))));
  } catch {
    /* storage unavailable: nothing to do */
  }
}

const btnPrimary = "rounded-xl py-3 text-[15px] font-semibold text-white min-h-[44px]";
const btnOutline = "rounded-xl border-[1.5px] py-3 text-[15px] font-semibold min-h-[44px] disabled:opacity-40";
const startCls = "shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-semibold text-white min-h-[40px]";

export default function PromotionQuiz({ challenge }: { challenge: QuizChallenge | null }) {
  const { isSignedIn, isLoaded, user } = useUser();
  const [mode, setMode] = useState<Mode>("learn");
  const [scale, setScale] = useState(0);
  const [screen, setScreen] = useState<Screen>("home");
  const [test, setTest] = useState<Test | null>(null);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState<(number | null)[]>([]);
  const [left, setLeft] = useState(0);
  const [armed, setArmed] = useState<"finish" | "quit" | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [saveError, setSaveError] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load this user's progress once signed in.
  useEffect(() => {
    if (!isSignedIn) return;
    let cancelled = false;
    fetch("/api/promotion-quiz/progress")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((p: Progress) => {
        if (!cancelled) setProgress(p);
      })
      .catch(() => {
        if (!cancelled) setProgress({ seen: [], attempts: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [isSignedIn]);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    []
  );

  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const seen = new Set(progress?.seen ?? []);
  // Signed-in users wait for their saved progress; guests can start at once.
  // (If Clerk is slow or blocked, people can still start as guests.)
  const ready = !isSignedIn || progress !== null;

  const start = (key: string) => {
    stopTimer();
    const picked = pick(poolsFor(key), isSignedIn ? seen : new Set(readGuestSeen()));
    setTest({ key, ...picked });
    setIdx(0);
    setAns(new Array(picked.qs.length).fill(null));
    setArmed(null);
    setSaveError(false);
    setScreen("quiz");
    if (mode === "mock") {
      setLeft(picked.qs.length * 60);
      timer.current = setInterval(() => setLeft((s) => s - 1), 1000);
    }
    window.scrollTo(0, 0);
  };

  const score = () => (test ? test.qs.reduce((s, q, i) => s + (ans[i] === q.a ? 1 : 0), 0) : 0);

  const finish = () => {
    stopTimer();
    setArmed(null);
    setScreen("result");
    window.scrollTo(0, 0);
    if (!test) return;
    // Only answered questions count as seen, so quitting early or timing
    // out does not use up the rest of the pool.
    const answeredIds = test.qs.filter((_, i) => ans[i] !== null).map((q) => q.id);
    if (answeredIds.length === 0) return;
    if (!isSignedIn) {
      addGuestSeen(answeredIds);
      return;
    }
    fetch("/api/promotion-quiz/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: answeredIds, cat: test.key, score: score(), total: test.qs.length }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((p: Progress) => setProgress(p))
      .catch(() => setSaveError(true));
  };

  // Auto-submit when the timed test runs out.
  useEffect(() => {
    if (screen === "quiz" && mode === "mock" && left <= 0 && timer.current) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  const siteUrl = () => (typeof window !== "undefined" ? window.location.origin : "https://whytoday.in");

  // A Start button that asks for sign-in first when needed.
  const startButton = (k: string, label = "Start") => {
    return (
      <button
        onClick={() => start(k)}
        disabled={!ready}
        className={startCls + " disabled:opacity-50"}
        style={{ background: "var(--navy)" }}
      >
        {ready ? label : "…"}
      </button>
    );
  };

  const doneCount = (key: string) => {
    const ids = new Set(poolsFor(key).flat().map((q) => q.id));
    let n = 0;
    ids.forEach((id) => {
      if (seen.has(id)) n++;
    });
    return { n, total: ids.size };
  };

  // ---------- HOME ----------
  if (screen === "home" || !test) {
    const lastAttempts = (progress?.attempts ?? []).slice(-3).reverse();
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
          <h1 className="relative font-display text-[24px] leading-tight text-white mt-1">Bank promotion mock tests</h1>
          <p className="relative text-[14px] text-white/75 mt-2">
            {`${QUIZ_QUESTIONS.length} questions in 6 topics. Each test is ${QUIZ_SET_SIZE} quick questions with an explanation for every answer.`}
          </p>
          <button
            onClick={() =>
              shareLink(
                `${siteUrl()}/promotion-quiz`,
                "Free bank promotion mock tests on Why Today: banking laws, credit, risk, economy, KYC/AML and 2026 current affairs."
              )
            }
            className="relative mt-4 inline-flex items-center rounded-xl px-4 py-2.5 text-[14px] font-semibold min-h-[44px]"
            style={{ background: "var(--gold)", color: "var(--navy-deep)" }}
          >
            Share with colleagues
          </button>
        </div>

        {challenge && (
          <div
            className="mt-4 rounded-2xl border-2 p-4"
            style={{ borderColor: "var(--gold)", background: "rgba(200,149,47,0.08)" }}
          >
            <p className="text-[15px] text-[var(--text-primary)]">
              <b>{challenge.by ?? "A colleague"}</b> scored{" "}
              <b>
                {challenge.score}/{challenge.total}
              </b>{" "}
              in {quizCatLabel(challenge.cat)}. Can you beat it?
            </p>
            <div className="mt-3 flex">{startButton(challenge.cat, "Take the same test")}</div>
          </div>
        )}

        {isLoaded && !isSignedIn && (
          <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-[14px] text-[var(--text-primary)]">
              You can start without signing in, but your progress may not be saved and questions may repeat.
            </p>
            <SignInButton mode="modal">
              <button
                className={btnOutline + " w-full mt-3"}
                style={{ borderColor: "var(--navy)", color: "var(--navy)" }}
              >
                Sign in to track progress
              </button>
            </SignInButton>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <label className="col-span-2 sm:col-span-1 text-[12px] text-[var(--text-secondary)]">
            <span className="block mb-1">Preparing for (optional)</span>
            <select
              id="promo-scale"
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[16px] text-[var(--text-primary)] min-h-[44px]"
            >
              <option value={0}>Any scale: practise by topic</option>
              {QUIZ_SCALES.map((s) => (
                <option key={s.s} value={s.s}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <div className="col-span-2 sm:col-span-1 text-[12px] text-[var(--text-secondary)]">
            <span className="block mb-1">Mode</span>
            <div className="grid grid-cols-2 rounded-xl border border-[var(--border)] overflow-hidden min-h-[44px]">
              {(
                [
                  ["learn", "Learn"],
                  ["mock", "Timed test"],
                ] as const
              ).map(([m, modeLabel]) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className="text-[14px] font-semibold py-2.5"
                  style={
                    mode === m
                      ? { background: "var(--navy)", color: "#fff" }
                      : { background: "var(--surface)", color: "var(--text-primary)" }
                  }
                >
                  {modeLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="text-[12px] text-[var(--text-secondary)] mt-1.5">
          {mode === "learn"
            ? "Learn: see the right answer and why after each question."
            : "Timed test: 1 minute per question, results at the end."}
        </p>

        {scale > 0 && (
          <div
            className="mt-4 flex items-center justify-between gap-3 rounded-2xl border-2 p-4"
            style={{ borderColor: "var(--gold)" }}
          >
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold text-[var(--text-primary)]">
                {QUIZ_SCALES.find((s) => s.s === scale)?.name} mock test
              </span>
              <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
                {`${QUIZ_SET_SIZE} questions: those written for this scale first, then general topics`}
              </span>
            </span>
            {startButton(`scale${scale}`)}
          </div>
        )}

        <h2 className="font-display text-lg text-[var(--text-primary)] mt-6 mb-3">Pick a topic</h2>
        <div className="space-y-2.5">
          {[{ id: "mixed", name: "Mixed: all topics", blurb: "A full mock across every topic" }, ...QUIZ_CATEGORIES].map(
            (c) => {
              const d = doneCount(c.id);
              const pct = d.total ? Math.round((d.n / d.total) * 100) : 0;
              return (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold text-[var(--text-primary)]">{c.name}</span>
                    <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">{c.blurb}</span>
                    {isSignedIn ? (
                      <span className="block mt-2">
                        <span className="block h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                          <span className="block h-full" style={{ width: `${pct}%`, background: "var(--gold)" }} />
                        </span>
                        <span className="block text-[11px] text-[var(--text-secondary)] mt-1">
                          {`${d.n} of ${d.total} done`}
                        </span>
                      </span>
                    ) : (
                      <span className="block text-[11px] text-[var(--text-secondary)] mt-1">{`${d.total} questions`}</span>
                    )}
                  </span>
                  {startButton(c.id)}
                </div>
              );
            }
          )}
        </div>

        {lastAttempts.length > 0 && (
          <>
            <h2 className="font-display text-lg text-[var(--text-primary)] mt-6 mb-2">Your recent tests</h2>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4">
              {lastAttempts.map((a, i) => (
                <div
                  key={i}
                  className="flex justify-between py-2.5 border-t border-[var(--border)] first:border-t-0 text-[14px]"
                >
                  <span className="text-[var(--text-primary)]">{quizCatLabel(a.cat)}</span>
                  <span className="font-semibold" style={{ color: "var(--navy)" }}>
                    {a.score}/{a.total}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        <p className="text-[12px] text-[var(--text-secondary)] mt-8">
          Practice questions compiled by Why Today from RBI publications, Union Budget 2026-27 documents, the 16th
          Finance Commission report, official data and standard banking law, as of {QUIZ_UPDATED}. Rules change, so
          check the latest RBI Master Directions and your bank&apos;s circulars before the exam. Not an official
          question paper of any bank.
        </p>
      </main>
    );
  }

  const n = test.qs.length;
  const label = quizCatLabel(test.key) ?? "Mock test";

  // ---------- QUIZ ----------
  if (screen === "quiz") {
    const q = test.qs[idx];
    const a = ans[idx];
    const revealed = mode === "learn" && a !== null;
    const unanswered = ans.filter((x) => x === null).length;
    const mm = Math.max(0, Math.floor(left / 60));
    const ss = Math.max(0, left % 60);

    const choose = (k: number) => {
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
        {idx === 0 && test.repeats > 0 && (
          <p className="mb-3 text-[13px] text-[var(--text-secondary)]">
            {`You’ve covered almost every question here, so ${test.repeats} of these are repeats.`}
          </p>
        )}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex justify-between items-center text-[13px] text-[var(--text-secondary)] mb-2">
            <span>
              {label} · Q {idx + 1}/{n}
            </span>
            {mode === "mock" && (
              <span
                className="font-mono font-semibold"
                style={{ color: left <= 60 ? "var(--crimson)" : "var(--navy)" }}
              >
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
                  onClick={() => choose(k)}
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
              {`${unanswered} question(s) unanswered. Tap Finish again to submit.`}
            </p>
          )}

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => {
                setIdx(Math.max(0, idx - 1));
                setArmed(null);
              }}
              disabled={idx === 0}
              className={btnOutline}
              style={{ borderColor: "var(--navy)", color: "var(--navy)" }}
            >
              ← Back
            </button>
            <button onClick={onNext} className={btnPrimary} style={{ background: "var(--navy)" }}>
              {idx === n - 1 ? "Finish" : "Next →"}
            </button>
          </div>
        </div>

        <button onClick={onQuit} className="mt-3 text-[13px] text-[var(--text-secondary)] px-2 py-2 min-h-[44px]">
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
      ? `${pct}%. Promotion-ready on this set.`
      : pct >= 60
        ? `${pct}%. Good base. Go through the explanations below to close the gaps.`
        : `${pct}%. Go through the review below, then take the next set.`;
  const firstName = (user?.firstName ?? "").trim() || null;
  const shareScore = () =>
    shareLink(
      `${siteUrl()}/promotion-quiz?${challengeQuery({ score: sc, total: n, cat: test.key, by: firstName })}`,
      `I scored ${sc}/${n} in the ${label} on Why Today. Can you beat it?`
    );

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 pb-16">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--gold)" }}>
          {label} · {mode === "mock" ? "Timed test" : "Learn mode"}
        </p>
        <p className="font-display text-[48px] leading-none mt-2" style={{ color: "var(--navy)" }}>
          {sc}/{n}
        </p>
        <p className="text-[14px] text-[var(--text-secondary)] mt-2">{verdict}</p>
        {isLoaded && !isSignedIn && (
          <p className="text-[12px] text-[var(--text-secondary)] mt-1">
            Not signed in: this result is saved only on this device.{" "}
            <SignInButton mode="modal">
              <button className="underline font-semibold" style={{ color: "var(--navy)" }}>
                Sign in to track progress
              </button>
            </SignInButton>
          </p>
        )}
        {saveError && (
          <p className="text-[12px] mt-1" style={{ color: "var(--crimson)" }}>
            Couldn&apos;t save this result. Check your connection; the next test may repeat some questions.
          </p>
        )}

        <button
          onClick={shareScore}
          className={btnPrimary + " w-full mt-4"}
          style={{ background: "var(--gold)", color: "var(--navy-deep)" }}
        >
          Challenge colleagues with my score
        </button>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <button onClick={() => start(test.key)} className={btnPrimary} style={{ background: "var(--navy)" }}>
            {`Next ${QUIZ_SET_SIZE} questions`}
          </button>
          <button
            onClick={() => setScreen("home")}
            className={btnOutline}
            style={{ borderColor: "var(--navy)", color: "var(--navy)" }}
          >
            All topics
          </button>
        </div>
      </div>

      <h2 className="font-display text-lg text-[var(--text-primary)] mt-6 mb-3">Answer review</h2>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4">
        {test.qs.map((q, i) => {
          const a = ans[i];
          const ok = a === q.a;
          return (
            <div key={q.id} className="py-3 border-t border-[var(--border)] first:border-t-0">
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
