"use client";

import { useEffect, useState } from "react";
import { readDocs, writeDocs } from "@/components/careersStorage";

export default function CareerDocs({ slug, documents }: { slug: string; documents: { name: string; spec?: string }[] }) {
  const [ticks, setTicks] = useState<string[]>([]);
  useEffect(() => {
    // Read after hydration: localStorage does not exist during the server render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTicks(readDocs(slug));
  }, [slug]);

  function toggle(name: string) {
    const next = ticks.includes(name) ? ticks.filter((t) => t !== name) : [...ticks, name];
    setTicks(next);
    writeDocs(slug, next);
  }

  return (
    <section aria-labelledby="docs-title">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="docs-title" className="font-display text-[22px]">
          Keep these ready
        </h2>
        <span className="text-[14px] font-semibold text-[var(--text-secondary)]">
          {documents.filter((d) => ticks.includes(d.name)).length} of {documents.length} ready
        </span>
      </div>
      <ul className="mt-2 border-t" style={{ borderColor: "var(--border)" }}>
        {documents.map((d) => (
          <li key={d.name} className="border-b" style={{ borderColor: "var(--border)" }}>
            <label className="flex cursor-pointer items-start gap-3.5 py-3.5">
              <input
                type="checkbox"
                checked={ticks.includes(d.name)}
                onChange={() => toggle(d.name)}
                className="mt-0.5 h-6 w-6 shrink-0"
                style={{ accentColor: "var(--navy)" }}
              />
              <span>
                <span className="block text-[16px] font-semibold leading-snug">{d.name}</span>
                {d.spec && <span className="block text-[13.5px] leading-relaxed text-[var(--text-secondary)] mt-0.5">{d.spec}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
