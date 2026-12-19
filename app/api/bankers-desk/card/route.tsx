import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextRequest } from "next/server";
import { getBankersStory } from "@/lib/bankersDesk";
import { kindColor } from "@/lib/bankersDeskStyle";

// 1200x630 link-preview card for /bankers-desk/[slug] (WhatsApp groups).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NAVY = "#0b1a33";
const NAVY_DEEP = "#060f21";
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
    return undefined;
  }
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") ?? "";
  const s = await getBankersStory(slug);
  const kind = s?.kind ?? "Daily";
  const color = kindColor(kind);
  const headline = s?.headline ?? "Banking news that matters at work, explained daily";
  const nums = (s?.keyNumbers ?? []).slice(0, 2);
  const size = headline.length > 90 ? 46 : headline.length > 60 ? 54 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: `linear-gradient(160deg, ${NAVY} 0%, ${NAVY_DEEP} 100%)`,
          fontFamily: "Inter",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: GOLD_LIGHT, letterSpacing: 4 }}>{"BANKERS' DESK"}</div>
            <div style={{ display: "flex", fontSize: 20, fontWeight: 600, background: color, padding: "6px 16px", borderRadius: 999 }}>
              {kind.toUpperCase()}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>whytoday.in</div>
        </div>
        <div style={{ display: "flex", fontSize: size, fontWeight: 800, lineHeight: 1.12, maxWidth: 1060 }}>{headline}</div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 20 }}>
            {nums.map((n) => (
              <div
                key={n.label}
                style={{ display: "flex", flexDirection: "column", background: "rgba(255,255,255,0.08)", borderRadius: 20, padding: "16px 24px", maxWidth: 360 }}
              >
                <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: GOLD_LIGHT }}>{n.value}</div>
                <div style={{ display: "flex", fontSize: 20, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{n.label.slice(0, 40)}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: GOLD_LIGHT }}>{"What it means for you →"}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: await fonts(),
      headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" },
    }
  );
}
