const QUOTES = [
  {
    quote:
      "We stopped mailing closing sets through three different websites. The merge view alone paid for Pro.",
    name: "Amelia Cho",
    role: "Partner, Northline Legal",
  },
  {
    quote:
      "The AI brief is the first thing I run on a vendor MSA. It does not hallucinate a party that is not there.",
    name: "Jonas Berg",
    role: "General Counsel, Harbor & Co.",
  },
  {
    quote:
      "It looks like a product our designers would ship. That sounds vain. It is why the firm actually uses it.",
    name: "Priya Raman",
    role: "Operations, Lumen Clinics",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-site px-5 py-10 md:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        {QUOTES.map((q) => (
          <figure
            key={q.name}
            className="flex flex-col rounded-3xl border border-line bg-white p-7"
          >
            <blockquote className="flex-1 font-serif text-xl leading-snug text-ink">
              “{q.quote}”
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <div className="font-semibold">{q.name}</div>
              <div className="text-ink-mute">{q.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
