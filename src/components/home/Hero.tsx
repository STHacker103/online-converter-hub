"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

const FLOATS = [
  { label: "Merge", rotate: -8, x: "-8%", y: "12%", delay: 0 },
  { label: "Compress", rotate: 7, x: "78%", y: "8%", delay: 0.15 },
  { label: "Protect", rotate: -5, x: "82%", y: "62%", delay: 0.3 },
  { label: "Convert", rotate: 6, x: "-6%", y: "58%", delay: 0.2 },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden grain-overlay">
      <div className="relative z-10 mx-auto max-w-site px-5 pb-8 pt-10 md:px-8 md:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs text-ink-soft shadow-soft">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-jade-mist text-jade">
              <Sparkles className="h-3 w-3" />
            </span>
            Private by design · Processed on your device
          </div>
          <h1 className="font-serif text-[2.4rem] leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-[4rem]">
            Everything you need to work with PDFs, in one simple platform.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-mute md:text-lg">
            Convert, compress, edit, merge, protect, and manage your documents
            instantly — with the calm of software that costs a hundred thousand
            dollars to get right.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/register" size="lg">
              Start using free
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/tools" variant="secondary" size="lg">
              Explore tools
            </ButtonLink>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-ink-mute">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-jade" />
              No account required for core tools
            </span>
            <span>Files auto-discarded</span>
            <span>Free PDF editor included</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-4xl"
        >
          {FLOATS.map((f) => (
            <motion.div
              key={f.label}
              className="absolute z-20 hidden rounded-2xl border border-white/70 bg-white/80 px-3.5 py-2 text-xs font-medium text-ink shadow-soft backdrop-blur md:block"
              style={{ left: f.x, top: f.y, rotate: f.rotate }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6 + f.delay * 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: f.delay,
              }}
            >
              {f.label}
            </motion.div>
          ))}

          <div className="relative overflow-hidden rounded-[28px] border border-line bg-white shadow-lift">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E8A39A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold-bright" />
                <span className="h-2.5 w-2.5 rounded-full bg-jade-glow" />
              </div>
              <p className="font-mono text-[11px] text-ink-mute">
                workspace · merger-04.pdf
              </p>
              <span className="rounded-full bg-jade-mist px-2.5 py-0.5 text-[10px] font-medium text-jade-deep">
                Secure
              </span>
            </div>
            <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[320px] bg-gradient-to-br from-paper to-jade-mist/40 p-8">
                <DocumentStack />
              </div>
              <div className="border-t border-line p-6 md:border-l md:border-t-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                  Live action
                </p>
                <h3 className="mt-2 font-serif text-2xl">Merging 3 files</h3>
                <p className="mt-2 text-sm text-ink-mute">
                  Offer letter, equity schedule, and countersignature — bound in
                  original order.
                </p>
                <div className="mt-6 space-y-3">
                  {["Letter-Offer.pdf", "Schedule-A.pdf", "Signature.pdf"].map(
                    (name, i) => (
                      <div
                        key={name}
                        className="flex items-center justify-between rounded-2xl border border-line bg-paper px-3 py-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-jade text-[11px] font-semibold text-white">
                            {i + 1}
                          </span>
                          <span className="text-sm">{name}</span>
                        </div>
                        <span className="font-mono text-[11px] text-ink-mute">
                          {i === 2 ? "1p" : `${3 - i}p`}
                        </span>
                      </div>
                    )
                  )}
                </div>
                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-[11px] text-ink-mute">
                    <span>Binding document</span>
                    <span>86%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-paper-deep">
                    <motion.div
                      className="h-full rounded-full bg-jade"
                      initial={{ width: "18%" }}
                      animate={{ width: ["18%", "86%", "64%", "92%"] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DocumentStack() {
  return (
    <div className="relative mx-auto h-[260px] w-[210px]">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute left-0 top-0 h-[250px] w-[190px] rounded-xl border border-line bg-white shadow-soft"
          style={{ zIndex: 3 - i }}
          animate={{
            x: i * 14,
            y: i * 10,
            rotate: i === 0 ? -2 : i * 3,
          }}
          transition={{ type: "spring", stiffness: 60, damping: 18 }}
        >
          <div className="h-8 border-b border-line bg-jade-mist/60" />
          <div className="space-y-2 p-4">
            <div className="h-2 w-2/3 rounded bg-ink/10" />
            <div className="h-2 w-full rounded bg-ink/5" />
            <div className="h-2 w-5/6 rounded bg-ink/5" />
            <div className="mt-4 h-16 rounded-lg bg-gradient-to-br from-gold-mist to-jade-mist" />
            <div className="h-2 w-full rounded bg-ink/5" />
            <div className="h-2 w-4/5 rounded bg-ink/5" />
            <div className="h-2 w-3/5 rounded bg-ink/5" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
