"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Sparkles } from "lucide-react";

const CHIPS = [
  "Summarize this agreement",
  "What is the termination clause?",
  "Translate to French",
  "Extract parties and dates",
];

export function AISection() {
  return (
    <section className="mx-auto max-w-site px-5 py-10 md:px-8">
      <div className="grid items-center gap-10 rounded-[32px] border border-line bg-white p-8 md:grid-cols-2 md:p-12">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
            <Sparkles className="h-3.5 w-3.5" /> AI PDF assistant
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
            Ask the document. Don&apos;t reread it.
          </h2>
          <p className="mt-4 text-ink-mute">
            Summarize PDF using AI, ask questions from PDF, translate, and
            extract the facts that change a decision. The assistant reads the
            file you have — it does not keep a copy to train on.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <span
                key={c}
                className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs text-ink-soft"
              >
                {c}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink href="/tools/ai-assistant">Open the assistant</ButtonLink>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-line bg-paper p-5"
        >
          <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-mute">
            Brief · MSA-Northline.pdf
          </div>
          <div className="space-y-3 text-sm leading-relaxed">
            <p className="rounded-2xl bg-white p-4 shadow-soft">
              This reads as a master services agreement, 18 pages. Parties appear
              on page 1. Term looks annual with auto-renewal. Liability is
              capped — confirm the exhibit.
            </p>
            <p className="ml-8 rounded-2xl bg-jade px-4 py-3 text-white">
              What should legal review first?
            </p>
            <p className="rounded-2xl bg-white p-4 shadow-soft">
              Start with termination for convenience, indemnity, and the data
              processing addendum. I can extract those headings into a checklist.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
