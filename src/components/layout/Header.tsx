"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { useApp } from "@/components/providers/AppProvider";
import { cn } from "@/lib/utils";
import { CATEGORIES, TOOLS } from "@/lib/tools";

const NAV = [
  { href: "/tools", label: "Tools", mega: true },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
];

export function Header() {
  const pathname = usePathname();
  const { user } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || open ? "glass border-b border-line/70" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-site items-center justify-between px-5 md:px-8">
        <Logo compact />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            item.mega ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setMega(true)}
                onMouseLeave={() => setMega(false)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition",
                    pathname.startsWith("/tools")
                      ? "text-jade"
                      : "text-ink-soft hover:text-ink"
                  )}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {mega && (
                  <div className="absolute left-1/2 top-full z-40 w-[640px] -translate-x-1/2 pt-3">
                    <div className="rounded-3xl border border-line bg-white p-5 shadow-lift">
                      <div className="grid grid-cols-2 gap-4">
                        {CATEGORIES.map((cat) => (
                          <div key={cat.id}>
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                              {cat.label}
                            </p>
                            <ul className="space-y-1">
                              {TOOLS.filter((t) => t.category === cat.id)
                                .slice(0, 3)
                                .map((t) => (
                                  <li key={t.slug}>
                                    <Link
                                      href={`/tools/${t.slug}`}
                                      className="block rounded-lg px-2 py-1.5 text-sm text-ink-soft hover:bg-jade-mist hover:text-jade-deep"
                                    >
                                      {t.name}
                                    </Link>
                                  </li>
                                ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/tools"
                        className="mt-4 block rounded-2xl bg-paper px-4 py-3 text-sm font-medium text-jade hover:bg-jade-mist"
                      >
                        Browse the full toolkit →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm transition",
                  pathname === item.href
                    ? "text-jade"
                    : "text-ink-soft hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <ButtonLink href="/dashboard" size="sm">
              Open workspace
            </ButtonLink>
          ) : (
            <>
              <ButtonLink href="/login" variant="ghost" size="sm">
                Sign in
              </ButtonLink>
              <ButtonLink href="/register" size="sm">
                Start using free
              </ButtonLink>
            </>
          )}
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-paper/95 px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-base font-medium"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="rounded-xl px-3 py-3 text-base">
              Contact
            </Link>
            <div className="mt-3 flex flex-col gap-2">
              {user ? (
                <ButtonLink href="/dashboard">Open workspace</ButtonLink>
              ) : (
                <>
                  <ButtonLink href="/register">Start using free</ButtonLink>
                  <ButtonLink href="/login" variant="secondary">
                    Sign in
                  </ButtonLink>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
