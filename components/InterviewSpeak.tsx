"use client";

import { useEffect, useRef, useState } from "react";
import { SignInButton, useUser } from "@clerk/nextjs";
import type { AnswerFeedback, Rating } from "@/lib/interviewFeedback";
import { toWav } from "@/components/recordWav";

const MAX_SECONDS = 90;
type Stage = "idle" | "recording" | "ready" | "sending" | "done";

const TONE: Record<Rating, { background: string; color: string }> = {
  Strong: { background: "#dff3ea", color: "#075c40" },
  Fair: { background: "#f8e7c2", color: "#6b4300" },
  "Needs work": { background: "#fbe3e1", color: "#8f241d" },
};

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function InterviewSpeak({ id }: { id: string }) {
  const { isSignedIn, isLoaded } = useUser();
  const [stage, setStage] = useState<Stage>("idle");
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [clip, setClip] = useState<{ blob: Blob; url: string } | null>(null);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ feedback: AnswerFeedback; left: number } | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  // Leaving the page must always switch the microphone off.
  useEffect(
    () => () => {
      stopTimer();
      rec.current?.stream.getTracks().forEach((t) => t.stop());
    },
    []
  );
  useEffect(() => () => void (clip && URL.revokeObjectURL(clip.url)), [clip]);

  async function record() {
    setError("");
    setResult(null);
    setClip(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setTyping(true);
      setError("Recording is not available in this browser. You can type your answer instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const r = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      r.onstop = () => {
        stopTimer();
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: r.mimeType });
        setClip({ blob, url: URL.createObjectURL(blob) });
        setStage("ready");
      };
      rec.current = r;
      r.start();
      setSeconds(0);
      setStage("recording");
      const began = Date.now();
      timer.current = setInterval(() => {
        const s = Math.floor((Date.now() - began) / 1000);
        setSeconds(Math.min(s, MAX_SECONDS));
        if (s >= MAX_SECONDS && r.state === "recording") r.stop();
      }, 250);
    } catch {
      setStage("idle");
      setTyping(true);
      setError("The microphone could not be used. Allow it in your browser settings, or type your answer.");
    }
  }

  async function send() {
    const back: Stage = typing ? "idle" : "ready";
    setError("");
    setStage("sending");
    try {
      const form = new FormData();
      form.set("id", id);
      if (typing) form.set("text", text.trim());
      else form.set("audio", await toWav(clip!.blob, MAX_SECONDS), "answer.wav");
      const res = await fetch("/api/interview-prep/answer", { method: "POST", body: form });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.feedback) {
        setError(data?.error ?? "The feedback did not come through. Please try again.");
        setStage(back);
        return;
      }
      if (!data.feedback.heard) {
        setError("We could not hear an answer. Please speak closer to the phone and try again.");
        setStage(back);
        return;
      }
      setResult(data);
      setStage("done");
      setTimeout(() => heading.current?.focus(), 0);
    } catch {
      setError("The answer could not be sent. Check your connection and try again.");
      setStage(back);
    }
  }

  function again() {
    setResult(null);
    setClip(null);
    setText("");
    setError("");
    setStage("idle");
  }

  const main = "flex w-full min-h-12 items-center justify-center rounded-xl px-4 text-[15.5px] font-bold disabled:opacity-60";
  const gold = { background: "var(--gold-light)", color: "var(--navy)" };
  const link = "min-h-11 text-[14.5px] font-semibold underline underline-offset-4";
  const f = result?.feedback;

  return (
    <section className="mt-5 rounded-2xl p-5" style={{ background: "#f6efdf" }} aria-labelledby="speak-title">
      <h2 id="speak-title" ref={heading} tabIndex={-1} className="font-display text-[21px] leading-tight outline-none">
        {f ? "Your feedback" : "Say it aloud first"}
      </h2>

      {!f && (
        <p className="mt-1.5 text-[14.5px] leading-relaxed">
          Answer as you would to the panel, in up to {MAX_SECONDS} seconds. You will see what was good, what to correct and a better version of your answer.
        </p>
      )}

      {!f && isLoaded && !isSignedIn && (
        <div className="mt-4">
          <SignInButton mode="modal">
            <button type="button" className={main} style={gold}>
              Sign in to answer aloud
            </button>
          </SignInButton>
        </div>
      )}

      {!f && isSignedIn && (
        <div className="mt-4">
          {typing ? (
            <>
              <label className="block text-[14px] font-semibold">
                Your answer
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={2500}
                  rows={6}
                  className="mt-1.5 block w-full rounded-xl border bg-white p-3 text-[16px] font-normal leading-relaxed"
                  style={{ borderColor: "#b9ae94" }}
                />
              </label>
              <button type="button" onClick={send} disabled={stage === "sending" || text.trim().length < 20} className={`${main} mt-3`} style={gold}>
                {stage === "sending" ? "Checking your answer…" : "Get feedback"}
              </button>
              <button type="button" onClick={() => setTyping(false)} disabled={stage === "sending"} className={link}>
                Speak instead
              </button>
            </>
          ) : (
            <>
              {stage === "idle" && (
                <button type="button" onClick={record} className={main} style={gold}>
                  Start recording
                </button>
              )}
              {stage === "recording" && (
                <button type="button" onClick={() => rec.current?.stop()} className={`${main} text-white`} style={{ background: "#a52a22" }}>
                  Stop recording · {clock(seconds)} of {clock(MAX_SECONDS)}
                </button>
              )}
              {(stage === "ready" || stage === "sending") && clip && (
                <>
                  <audio controls src={clip.url} className="w-full" aria-label="Your recording" />
                  <button type="button" onClick={send} disabled={stage === "sending"} className={`${main} mt-3`} style={gold}>
                    {stage === "sending" ? "Listening to your answer…" : "Get feedback"}
                  </button>
                  <button type="button" onClick={record} disabled={stage === "sending"} className={link}>
                    Record again
                  </button>
                </>
              )}
              {stage === "idle" && (
                <button type="button" onClick={() => setTyping(true)} className={link}>
                  Type instead
                </button>
              )}
            </>
          )}
          <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
            Your answer is sent to Google&apos;s Gemini for this check. Why Today does not keep the recording or the text. Do not mention customer names or
            account details.
          </p>
        </div>
      )}

      <p role="alert" className={error ? "mt-3 text-[14.5px] font-semibold" : ""} style={{ color: "#8f241d" }}>
        {error}
      </p>

      {f && (
        <div className="mt-3 space-y-5 text-[15.5px] leading-relaxed">
          <dl className="grid grid-cols-3 gap-2">
            {([["Content", f.content], ["Structure", f.structure], ["Clarity", f.clarity]] as const).map(([k, v]) => (
              <div key={k} className="rounded-xl px-2.5 py-2" style={TONE[v]}>
                <dt className="text-[13px]">{k}</dt>
                <dd className="text-[14.5px] font-bold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
          {f.corrections.length > 0 && (
            <div>
              <h3 className="text-[15.5px] font-bold">Correct this</h3>
              <ul className="mt-1.5 space-y-2.5">
                {f.corrections.map((c) => (
                  <li key={c.said} className="rounded-xl bg-white p-3">
                    <span className="block text-[14.5px] text-[var(--text-secondary)]">You said: &ldquo;{c.said}&rdquo;</span>
                    <span className="block mt-1 font-semibold">{c.correct}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {([["What you did well", f.good], ["Add these points", f.missing]] as const).map(
            ([t, items]) =>
              items.length > 0 && (
                <div key={t}>
                  <h3 className="text-[15.5px] font-bold">{t}</h3>
                  <ul className="mt-1 list-disc space-y-1.5 pl-5">
                    {items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              )
          )}
          <div className="rounded-xl p-4 text-white" style={{ background: "var(--navy)" }}>
            <h3 className="text-[14px] font-bold" style={{ color: "var(--gold-light)" }}>
              Your answer, improved
            </h3>
            <p className="mt-1.5 whitespace-pre-line text-[16px] leading-[1.7]">{f.improved}</p>
          </div>
          {f.tip && (
            <p>
              <strong>Tip: </strong>
              {f.tip}
            </p>
          )}
          <details>
            <summary className="min-h-11 cursor-pointer py-2.5 text-[14.5px] font-semibold">What we heard</summary>
            <p className="whitespace-pre-line text-[15px]">{f.transcript}</p>
          </details>
          <button type="button" onClick={again} className={main} style={gold}>
            Try again
          </button>
          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {result.left} feedback {result.left === 1 ? "answer" : "answers"} left today. This feedback is written by AI and can be wrong; the full explanation
            below is the reference.
          </p>
        </div>
      )}
    </section>
  );
}
