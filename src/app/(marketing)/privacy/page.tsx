import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Online Converter Hub handles documents, accounts, and temporary files. Private by design.",
};

const SECTIONS = [
  {
    title: "1. Documents",
    body: "Core PDF management and security tools run in your browser. Those files are not uploaded to Converter Hub servers. When a conversion requires a server worker, the file is encrypted in transit, processed in memory or ephemeral storage, and deleted automatically — typically within minutes, and never later than 24 hours.",
  },
  {
    title: "2. Accounts",
    body: "If you create a workspace we store your name, email, plan, and product preferences. Passwords are never written in plaintext. This demo workspace persists locally in your browser so you can evaluate the product without a remote account store.",
  },
  {
    title: "3. History",
    body: "The dashboard history records file names, sizes, page counts, and the tool used. It does not store the document itself. You may delete history entries at any time.",
  },
  {
    title: "4. Analytics",
    body: "We may collect aggregated, de-identified usage metrics (which tools are opened, error rates) to improve the product. We do not sell personal data. We do not use your documents to train models.",
  },
  {
    title: "5. Cookies",
    body: "Essential cookies or local storage keep you signed in and remember plan limits. We do not run advertising trackers on tool pages.",
  },
  {
    title: "6. Contact",
    body: "Privacy questions: privacy@onlineconverterhub.com. You may request deletion of an account and associated records at any time.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
        Legal
      </p>
      <h1 className="mt-2 font-serif text-4xl">Privacy Policy</h1>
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
