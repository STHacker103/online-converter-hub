import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "gold";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-jade text-white shadow-glow hover:bg-jade-bright active:bg-jade-deep",
  secondary:
    "bg-white text-ink hairline hover:border-jade/30 hover:shadow-soft",
  ghost: "bg-transparent text-ink hover:bg-white/60",
  dark: "bg-navy text-paper hover:bg-navy-mid",
  gold: "bg-gold text-ink hover:bg-gold-bright",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

interface Common {
  className?: string;
  variant?: Variant;
  size?: Size;
  children: React.ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  className,
  variant = "primary",
  size = "md",
  children,
}: Common & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
