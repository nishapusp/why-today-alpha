import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextRequest } from "next/server";
import { parseChallenge, quizCatLabel } from "@/lib/promotionQuizShare";
import { QUIZ_QUESTIONS } from "@/lib/promotionQuiz";

// Share-card image for /promotion-quiz links (WhatsApp/LinkedIn preview).
// No params → invite card. ?s=&n=&c=&by= → "X scored 21/25, can you beat it?"
export const runtime = "nodejs";

const NAVY = "#0b1a33";
const NAVY_DEEP = "#060f21";
const GOLD = "#c8952f";
const GOLD_LIGHT = "#e0b768";

async function fonts() {
  try {
    const dir = join(process.cwd(), "assets", "fonts");
    const [regular, semi, extra] = await Promise.all([
      readFile(join(dir, "Inter-Regular.ttf")),
      readFile(join(dir, "Inter-SemiBold.ttf")),
      readFile(join(dir, "Inter-ExtraBold.ttf")),
    ]);
    return [
      { name: "Inter", data: regular, weight: 400 as const, style: "normal" as const },
      { name: "Inter", data: semi, weight: 600 as const, style: "normal" as const },
      { name: "Inter", data: extra, weight: 800 as const, style: "normal" as const },
    ];
  } catch {
    return undefined; // fall back to the built-in font rather than failing the card
  }
}

export async function GET(req: NextRequest) {
  const sp = Object.fromEntries(req.nextUrl.searchParams.entries());
  const ch = parseChallenge(sp);
  const total = QUIZ_QUESTIONS.length;

  const brand = (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 52, height: 52, borderRadius: 14, background: "#ffffff", color: NAVY,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 800,
        }}
      >
        W
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#ffffff", display: "flex" }}>Why Today</div>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.55)", display: "flex" }}>whytoday.in</div>
      </div>
    </div>
  );

  const pill = (text: string) => (
    <div
      style={{
        display: "flex", alignSelf: "flex-start", background: "rgba(200,149,47,0.18)",
        border: `2px solid ${GOLD}`, color: GOLD_LIGHT, borderRadius: 999, padding: "8px 22px",
        fontSize: 22, fontWeight: 600, letterSpacing: 1,
      }}
    >
      {text}
    </div>
  );

  const cta = (text: string) => (
    <div
      style={{
        display: "flex", alignSelf: "flex-start", background: GOLD, color: NAVY_DEEP,
        borderRadius: 16, padding: "16px 30px", fontSize: 30, fontWeight: 800,
      }}
    >
      {text}
    </div>
  );

  const ring = (big: string, small: string) => (
    <div
      style={{
        width: 280, height: 280, borderRadius: 999, border: `20px solid ${GOLD}`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: "rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ fontSize: 80, fontWeight: 800, color: "#ffffff", display: "flex", lineHeight: 1 }}>{big}</div>
      <div style={{ fontSize: 26, color: "rgba(255,255,255,0.7)", display: "flex", marginTop: 8 }}>{small}</div>
    </div>
  );

  const pct = ch ? Math.round((ch.score / ch.total) * 100) : 0;

  const left = ch ? (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 720 }}>
      {pill(
        ("Promotion mock test · " +
          (ch.cat === "mixed" ? "All topics" : (quizCatLabel(ch.cat) ?? "").replace(/ mock test$/i, ""))
        ).toUpperCase()
      )}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 44, color: "rgba(255,255,255,0.85)", display: "flex" }}>
          {(ch.by ?? "A banker") + " scored"}
        </div>
        <div style={{ fontSize: 136, fontWeight: 800, color: GOLD_LIGHT, display: "flex", lineHeight: 1 }}>
          {`${ch.score}/${ch.total}`}
        </div>
      </div>
      <div style={{ fontSize: 40, fontWeight: 800, color: "#ffffff", display: "flex" }}>Can you beat it?</div>
      {cta("Attempt 25 quick questions →")}
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 720 }}>
      {pill("BANK PROMOTION 2026-27 · QUICK QUIZ")}
      <div style={{ fontSize: 76, fontWeight: 800, color: "#ffffff", display: "flex", lineHeight: 1.02 }}>
        Can you score 20/25?
      </div>
      <div style={{ fontSize: 27, color: "rgba(255,255,255,0.75)", display: "flex", lineHeight: 1.35 }}>
        {"Banking laws · Credit · Risk · Economy & Budget · KYC\u00a0&\u00a0AML · 2026 current affairs"}
      </div>
      {cta("Attempt 25 quick questions →")}
    </div>
  );

  const right = ch ? ring(`${pct}%`, "score") : ring(String(total), "questions");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_DEEP} 100%)`,
          padding: "40px 60px 34px", fontFamily: "Inter", position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute", top: -260, right: -200, width: 700, height: 700, borderRadius: 999,
            background: "radial-gradient(circle, rgba(224,183,104,0.32) 0%, rgba(224,183,104,0) 65%)", display: "flex",
          }}
        />
        {brand}
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between", marginTop: 18, marginBottom: 18 }}>
          {left}
          {right}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "rgba(255,255,255,0.6)" }}>
          <div style={{ display: "flex" }}>Explanation for every answer · No repeats when signed in</div>
          <div style={{ display: "flex", color: GOLD_LIGHT, fontWeight: 600 }}>whytoday.in/promotion-quiz</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: await fonts(),
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" },
    }
  );
}
