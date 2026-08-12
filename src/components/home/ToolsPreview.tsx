"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, TOOLS, type ToolCategory } from "@/lib/tools";
import { ToolCard } from "@/components/tools/ToolCard";
import { cn } from "@/lib/utils";

export function ToolsPreview() {
  const [cat, setCat] = useState<ToolCategory | "all">("all");
  const list =
    cat === "all" ? TOOLS.filter((t) => t.popular || t.category === "conversion") : TOOLS.filter((t) => t.category === cat);

  return (
    <section id="tools" className="mx-auto max-w-site px-5 py-20 md:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
            The toolkit
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">
            Online PDF tools, arranged with intent.
          </h2>
          <p className="mt-3 max-w-xl text-ink-mute">
            Conversion, management, optimization, security, editing, and an AI
            reading layer — a complete free PDF editor when you need it, a
            serious suite when you don&apos;t.
          </p>
        </div>
        <Link
          href="/tools"
          className="text-sm font-medium text-jade hover:text-jade-deep"
        >
          View all {TOOLS.length} tools →
        </Link>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        <Chip active={cat === "all"} onClick={() => setCat("all")}>
          Featured
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </Chip>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, 9).map((tool, i) => (
          <ToolCard key={tool.slug} tool={tool} index={i} />
        ))}
      </div>
    </section>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "whitespace-nowrap rounded-full border px-4 py-2 text-sm transition",
        active
          ? "border-jade bg-jade text-white"
          : "border-line bg-white text-ink-soft hover:border-jade/30"
      )}
    >
      {children}
    </button>
  );
}
