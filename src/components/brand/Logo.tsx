import Link from "next/link";
import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#0F6E56" />
      <path
        d="M12.5 13.2h9.2c1.4 0 2.5 1.1 2.5 2.5v1.1H20c-1.7 0-3 1.3-3 3v7H12.5c-1.4 0-2.5-1.1-2.5-2.5V15.7c0-1.4 1.1-2.5 2.5-2.5z"
        fill="#E7F4EF"
        opacity="0.55"
      />
      <path
        d="M16.2 16.6h11.3c1.4 0 2.5 1.1 2.5 2.5v11.2c0 1.4-1.1 2.5-2.5 2.5H16.2c-1.4 0-2.5-1.1-2.5-2.5V19.1c0-1.4 1.1-2.5 2.5-2.5z"
        fill="#F6F3EC"
      />
      <circle cx="21.8" cy="25.2" r="2.15" fill="#C9A14A" />
      <path
        d="M19.1 25.2h5.4M21.8 22.5v5.4"
        stroke="#0A4F3D"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  compact = false,
  href = "/",
  inverted = false,
}: {
  className?: string;
  compact?: boolean;
  href?: string;
  inverted?: boolean;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)}>
      <Mark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-semibold tracking-tight",
            inverted ? "text-paper" : "text-ink",
            compact ? "text-[15px]" : "text-base"
          )}
        >
          Converter Hub
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 text-[10px] uppercase tracking-[0.18em]",
              inverted ? "text-white/50" : "text-ink-mute"
            )}
          >
            Online
          </span>
        )}
      </span>
    </Link>
  );
}
