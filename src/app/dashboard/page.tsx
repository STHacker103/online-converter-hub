"use client";

import Link from "next/link";
import { ArrowUpRight, Upload } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { ButtonLink } from "@/components/ui/Button";
import { getPopularTools } from "@/lib/tools";
import { ToolGlyph } from "@/components/icons/ToolGlyph";
import { formatBytes, formatDate } from "@/lib/utils";

export default function DashboardHome() {
  const { user, files, usageCount, dailyLimit } = useApp();
  const recent = files.slice(0, 5);
  const used = dailyLimit === Infinity ? usageCount : usageCount;
  const cap = dailyLimit === Infinity ? 0 : dailyLimit;
  const pct = cap ? Math.min(100, Math.round((used / cap) * 100)) : 12;

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm text-ink-mute">Welcome back</p>
          <h1 className="font-serif text-4xl">{user?.name?.split(" ")[0]}</h1>
        </div>
        <ButtonLink href="/tools/merge-pdf">
          <Upload className="h-4 w-4" /> Upload a document
        </ButtonLink>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Stat label="Files in history" value={String(files.length)} hint="Names only — never the bytes" />
        <Stat
          label="Usage today"
          value={dailyLimit === Infinity ? `${used}` : `${used}/${cap}`}
          hint={dailyLimit === Infinity ? "Unlimited on Pro+" : "Resets at midnight"}
          bar={pct}
        />
        <Stat
          label="Current plan"
          value={user?.plan === "free" ? "Free" : user?.plan === "pro" ? "Pro" : "Business"}
          hint="Manage in Subscription"
          href="/dashboard/subscription"
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl">Recent files</h2>
            <Link href="/dashboard/recent" className="text-sm text-jade">
              View all
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="mt-8 text-sm text-ink-mute">
              Process a document and it will appear here.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-line">
              {recent.map((f) => (
                <li key={f.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium">{f.name}</p>
                    <p className="text-xs text-ink-mute">
                      {f.tool} · {formatBytes(f.size)} · {formatDate(f.createdAt)}
                    </p>
                  </div>
                  <Link href={`/tools/${f.toolSlug}`} className="text-ink-mute hover:text-jade">
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl border border-line bg-white p-6">
          <h2 className="font-serif text-2xl">Quick tools</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {getPopularTools().slice(0, 6).map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="rounded-2xl border border-line bg-paper p-3 text-sm hover:border-jade/30"
              >
                <ToolGlyph name={t.icon} className="mb-2 text-jade" />
                {t.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
  bar,
  href,
}: {
  label: string;
  value: string;
  hint: string;
  bar?: number;
  href?: string;
}) {
  const inner = (
    <>
      <p className="text-xs uppercase tracking-[0.14em] text-ink-mute">{label}</p>
      <p className="mt-2 font-serif text-3xl">{value}</p>
      <p className="mt-1 text-xs text-ink-mute">{hint}</p>
      {typeof bar === "number" && (
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-paper-deep">
          <div className="h-full rounded-full bg-jade" style={{ width: `${bar}%` }} />
        </div>
      )}
    </>
  );
  if (href) {
    return (
      <Link href={href} className="rounded-3xl border border-line bg-white p-5 hover:shadow-soft">
        {inner}
      </Link>
    );
  }
  return <div className="rounded-3xl border border-line bg-white p-5">{inner}</div>;
}
