import { ButtonLink } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="mx-auto max-w-site px-5 py-16 md:px-8">
      <div className="relative overflow-hidden rounded-[32px] bg-jade px-8 py-16 text-center text-white md:px-16">
        <div className="pointer-events-none absolute inset-0 bg-gold-fade opacity-70" />
        <div className="relative">
          <h2 className="font-serif text-3xl md:text-5xl">
            Bring the next document to a quieter desk.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">
            Convert PDF online, compress PDF, merge PDF online, or open the free
            PDF editor. Start on the Free plan — upgrade when the work does.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/register" variant="gold" size="lg">
              Start using free
            </ButtonLink>
            <ButtonLink
              href="/tools"
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10"
            >
              Explore tools
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
