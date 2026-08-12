import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <Logo />
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">This page was never bound.</h1>
      <p className="mt-4 max-w-md text-ink-mute">
        The sheet you asked for is not in the packet. Return to the desk or open
        the toolkit.
      </p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/tools" variant="secondary">
          Explore tools
        </ButtonLink>
      </div>
    </div>
  );
}
