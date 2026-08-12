"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, TOOLS } from "@/lib/tools";
import { ToolCard } from "@/components/tools/ToolCard";

export default function ToolsPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return TOOLS;
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.description.toLowerCase().includes(s) ||
        t.category.includes(s)
    );
  }, [q]);

  return (
    <div className="mx-auto max-w-site px-5 py-14 md:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
        Online PDF tools
      </p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight md:text-5xl">
        The full desk.
      </h1>
      <p className="mt-4 max-w-2xl text-ink-mute">
        Convert PDF online, compress PDF, merge PDF online, and open a free PDF
        editor — every craft in Converter Hub, in one index.
      </p>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search tools — merge, compress, AI…"
        className="mt-8 w-full max-w-lg rounded-full border border-line bg-white px-5 py-3 text-sm shadow-soft"
      />

      {CATEGORIES.map((cat) => {
        const tools = filtered.filter((t) => t.category === cat.id);
        if (!tools.length) return null;
        return (
          <section key={cat.id} className="mt-14">
            <div className="mb-6">
              <h2 className="font-serif text-2xl">{cat.label}</h2>
              <p className="mt-1 text-sm text-ink-mute">{cat.blurb}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool, i) => (
                <ToolCard key={tool.slug} tool={tool} index={i} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
