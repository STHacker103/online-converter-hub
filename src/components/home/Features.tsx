"use client";

import { motion } from "framer-motion";
import { LockKeyhole, Timer, Layers3, ScanEye } from "lucide-react";

const ITEMS = [
  {
    icon: LockKeyhole,
    title: "Private by architecture",
    body: "Merge, split, protect, and watermark run in the browser. Your contract does not need a boarding pass.",
  },
  {
    icon: Timer,
    title: "Fast enough to stay in flow",
    body: "No installers, no queues dressed as progress bars. Drop a file, finish the job, get back to the decision.",
  },
  {
    icon: Layers3,
    title: "One desk for every format",
    body: "Convert PDF online, compress PDF for portals, merge PDF online for closings — without hopping sites.",
  },
  {
    icon: ScanEye,
    title: "An editor that tells the truth",
    body: "A free PDF editor for marks, signatures, and corrections. Deep rewrites go to Word, then back again.",
  },
];

export function Features() {
  return (
    <section className="mx-auto max-w-site px-5 py-10 md:px-8">
      <div className="overflow-hidden rounded-[32px] border border-line bg-navy text-paper">
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
              Designed like software
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
              The feeling of a $100k product. The job of a utility.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              Online Converter Hub is not a download farm. It is a document
              workspace with taste: spacing, type, and a security model you can
              explain to counsel.
            </p>
          </div>
          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {ITEMS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-navy-mid p-7"
              >
                <item.icon className="h-5 w-5 text-gold-bright" strokeWidth={1.6} />
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
