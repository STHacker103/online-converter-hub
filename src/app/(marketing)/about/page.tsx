import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Online Converter Hub",
  description:
    "The studio behind Online Converter Hub — a calmer, more private home for online PDF tools, built like serious software.",
};

const VALUES = [
  {
    title: "Restraint",
    body: "Every screen earns its keep. No banners beside a contract. No surprise upsells mid-download.",
  },
  {
    title: "Privacy",
    body: "Documents are decisions. The default is on-device processing and automatic deletion — not a silent archive.",
  },
  {
    title: "Craft",
    body: "Type, spacing, and motion are not decoration. They are how professionals decide to trust a tool.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-site px-5 py-16 md:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
        About
      </p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
        We built the PDF desk we wanted to sit at.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-mute">
        Online Converter Hub started as a refusal: stop sending sensitive files
        through loud, interchangeable utility sites. The work deserved software
        with a point of view — jade, paper, and quiet confidence.
      </p>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {VALUES.map((v) => (
          <div key={v.title} className="rounded-3xl border border-line bg-white p-7">
            <h2 className="font-serif text-2xl">{v.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-mute">{v.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid items-center gap-10 rounded-[32px] border border-line bg-white p-8 md:grid-cols-2 md:p-12">
        <div>
          <h2 className="font-serif text-3xl">A studio, then infrastructure.</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-mute">
            We are designers and engineers who have watched legal, clinical, and
            finance teams tape together five websites to finish one packet. The
            Hub is the opposite of that: one workspace, honest tools, and an AI
            layer that reads without retaining.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-mute">
            The name is deliberate. Converter, because format is often the only
            thing standing between a file and a decision. Hub, because the work
            never ends at a single action.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Write to the studio</ButtonLink>
          </div>
        </div>
        <div className="rounded-3xl bg-navy p-8 text-paper">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold-bright">
            In numbers
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-6">
            {[
              ["28", "Tools on the desk"],
              ["0", "Files kept by default"],
              ["3", "Plans, no tricks"],
              ["1", "Workspace"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-serif text-4xl">{n}</dt>
                <dd className="mt-1 text-sm text-white/55">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
