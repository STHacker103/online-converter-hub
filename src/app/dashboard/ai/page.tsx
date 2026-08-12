"use client";

import Link from "next/link";
import { TOOLS } from "@/lib/tools";
import { ToolGlyph } from "@/components/icons/ToolGlyph";

export default function DashboardAI() {
  const ai = TOOLS.filter((t) => t.category === "ai");
  return (
    <div>
      <h1 className="font-serif text-4xl">AI PDF assistant</h1>
      <p className="mt-2 max-w-xl text-sm text-ink-mute">
        Summarize, ask, translate, extract, and organize — a reading layer on
        top of the files you already have.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ai.map((t) => (
          <Link
            key={t.slug}
            href={`/tools/${t.slug}`}
            className="rounded-3xl border border-line bg-white p-5 hover:shadow-soft"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-jade-mist text-jade">
              <ToolGlyph name={t.icon} />
            </div>
            <h2 className="mt-4 font-medium">{t.name}</h2>
            <p className="mt-1 text-sm text-ink-mute">{t.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
