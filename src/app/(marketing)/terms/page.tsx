import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use for Online Converter Hub, the online PDF tools workspace.",
};

const SECTIONS = [
  {
    title: "1. The service",
    body: "Online Converter Hub provides web-based PDF productivity tools, including conversion, compression, merge, security, editing, and an AI reading layer. Features vary by plan.",
  },
  {
    title: "2. Your files",
    body: "You retain all rights to documents you process. You represent that you have the authority to process those files. You must not use the service to infringe copyright or to process unlawful material.",
  },
  {
    title: "3. Plans and payment",
    body: "The Free plan is limited by daily actions and file size. Pro and Business are billed in advance. Downgrades take effect at the end of the current term. Taxes may apply.",
  },
  {
    title: "4. Acceptable use",
    body: "Do not attempt to disrupt the service, reverse engineer workers beyond what is provided, or overload the API. We may suspend accounts that threaten the platform or other customers.",
  },
  {
    title: "5. AI features",
    body: "AI briefs, answers, and translations are assistive. They may be incomplete. You remain responsible for professional, legal, and financial decisions made with the output.",
  },
  {
    title: "6. Liability",
    body: "The service is provided as available. To the fullest extent permitted by law, Converter Hub is not liable for indirect or consequential damages, or for decisions made on the basis of a processed file.",
  },
  {
    title: "7. Contact",
    body: "Legal notices: legal@onlineconverterhub.com.",
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
        Legal
      </p>
      <h1 className="mt-2 font-serif text-4xl">Terms & Conditions</h1>
      <p className="mt-3 text-sm text-ink-mute">Last updated 12 August 2026</p>
      <div className="mt-10 space-y-8">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="font-serif text-2xl">{s.title}</h2>
            <p className="mt-3 text-[15px] leading-7 text-ink-soft">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
