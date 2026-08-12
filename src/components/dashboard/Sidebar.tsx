"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock3,
  CreditCard,
  FolderOpen,
  Home,
  LogOut,
  Settings,
  Sparkles,
  Star,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useApp } from "@/components/providers/AppProvider";
import { cn, initials } from "@/lib/utils";

const LINKS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/files", label: "My files", icon: FolderOpen },
  { href: "/dashboard/recent", label: "Recent documents", icon: Clock3 },
  { href: "/dashboard/favorites", label: "Favorites", icon: Star },
  { href: "/dashboard/ai", label: "AI assistant", icon: Sparkles },
  { href: "/dashboard/subscription", label: "Subscription", icon: CreditCard },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useApp();

  return (
    <aside className="flex h-full flex-col bg-navy text-paper">
      <div className="px-5 py-6">
        <Logo inverted compact href="/dashboard" />
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {LINKS.map((l) => {
          const active =
            l.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active
                  ? "bg-white/10 text-white"
                  : "text-white/55 hover:bg-white/5 hover:text-white"
              )}
            >
              <l.icon className="h-4 w-4" strokeWidth={1.7} />
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-jade text-xs font-semibold">
            {initials(user?.name || "G")}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user?.name || "Guest"}</p>
            <p className="truncate text-[11px] capitalize text-white/40">
              {user?.plan || "free"} plan
            </p>
          </div>
          <button
            onClick={logout}
            className="rounded-lg p-2 text-white/40 hover:bg-white/10 hover:text-white"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
