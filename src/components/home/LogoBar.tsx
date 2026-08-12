export function LogoBar() {
  const names = [
    "Northline Legal",
    "Harbor & Co.",
    "Lumen Clinics",
    "Fieldwork Studio",
    "Arcadia Funds",
    "Paperhouse",
  ];
  return (
    <section className="mx-auto max-w-site px-5 py-12 md:px-8">
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-mute">
        Trusted by teams who send documents that matter
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
        {names.map((n) => (
          <div
            key={n}
            className="flex h-14 items-center justify-center rounded-2xl border border-line bg-white/60 font-serif text-sm text-ink-soft"
          >
            {n}
          </div>
        ))}
      </div>
    </section>
  );
}
