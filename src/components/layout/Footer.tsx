import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CATEGORIES, TOOLS } from "@/lib/tools";

const COLS = [
  {
    title: "Product",
    links: [
      { href: "/tools", label: "All tools" },
      { href: "/pricing", label: "Pricing" },
      { href: "/dashboard", label: "Workspace" },
      { href: "/tools/ai-assistant", label: "AI assistant" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Journal" },
      { href: "/contact", label: "Contact" },
      { href: "/login", label: "Sign in" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms & conditions" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-navy text-paper">
      <div className="mx-auto max-w-site px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Online PDF tools with the restraint of great software. Convert,
              compress, merge, and edit — privately, quickly, beautifully.
            </p>
          </div>
          {COLS.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Popular
            </p>
            <ul className="mt-4 space-y-2.5">
              {TOOLS.filter((t) => t.popular)
                .slice(0, 5)
                .map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/tools/${t.slug}`}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Online Converter Hub. All rights reserved.</p>
          <p className="max-w-md md:text-right">
            Built for people who treat documents as decisions — not downloads.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <span
              key={c.id}
              className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/40"
            >
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
