const STEPS = [
  {
    n: "01",
    title: "Drop the file",
    body: "Drag a PDF, image, or office document onto the workspace. Preview size and page count before anything moves.",
  },
  {
    n: "02",
    title: "Choose the craft",
    body: "Merge, compress, convert, protect, annotate, or ask the AI layer. Options stay honest and few.",
  },
  {
    n: "03",
    title: "Download the result",
    body: "A clean file, a short history entry, and nothing lingering on a server you cannot name.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-site px-5 py-20 md:px-8">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
          The motion
        </p>
        <h2 className="mt-2 font-serif text-3xl md:text-4xl">
          Three steps. No ceremony.
        </h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {STEPS.map((s) => (
          <div
            key={s.n}
            className="rounded-3xl border border-line bg-white p-7"
          >
            <span className="font-mono text-xs text-gold">{s.n}</span>
            <h3 className="mt-4 font-serif text-2xl">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-mute">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
