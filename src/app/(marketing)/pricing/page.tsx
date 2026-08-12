import type { Metadata } from "next";
import { PricingPreview } from "@/components/home/PricingPreview";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Pricing — Free, Pro & Business PDF Plans",
  description:
    "Simple SaaS pricing for Online Converter Hub. Free daily PDF tools, Pro unlimited conversions, and Business team collaboration with API access.",
};

const FAQ = [
  {
    q: "Is there a free PDF editor?",
    a: "Yes. The Free plan includes core online PDF tools with a daily action limit. Edit, merge, compress, and convert without a card.",
  },
  {
    q: "Do my files stay private?",
    a: "Management and security tools run in the browser. We do not keep a document archive. Temporary processing, when needed, is deleted automatically.",
  },
  {
    q: "Can I switch plans later?",
    a: "Anytime. Upgrade to Pro for unlimited conversions and larger files, or to Business when the team needs roles and an API.",
  },
  {
    q: "What counts as an action?",
    a: "Each successful process — a merge, a compress, a conversion, or an AI brief — is one action on the Free plan.",
  },
];

export default function PricingPage() {
  return (
    <div className="pt-10">
      <div className="mx-auto max-w-2xl px-5 text-center md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
          Pricing
        </p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl">
          Plans that stay out of the way.
        </h1>
        <p className="mt-4 text-ink-mute">
          Free for first documents. Pro for daily craft. Business when the firm
          needs a shared desk and an API.
        </p>
      </div>
      <PricingPreview />
      <section className="mx-auto max-w-3xl px-5 pb-16 md:px-8">
        <h2 className="font-serif text-2xl">Questions, answered plainly.</h2>
        <dl className="mt-8 space-y-6">
          {FAQ.map((item) => (
            <div key={item.q} className="border-t border-line pt-6">
              <dt className="font-medium">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-mute">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <FinalCTA />
    </div>
  );
}
