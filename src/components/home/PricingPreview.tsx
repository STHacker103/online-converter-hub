"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS } from "@/lib/tools";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function PricingPreview() {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="mx-auto max-w-site px-5 py-20 md:px-8">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
          Pricing
        </p>
        <h2 className="mt-2 font-serif text-3xl md:text-4xl">
          Start free. Grow into a desk for the whole firm.
        </h2>
        <div className="mt-6 inline-flex rounded-full border border-line bg-white p-1">
          <button
            onClick={() => setYearly(false)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm",
              !yearly ? "bg-ink text-paper" : "text-ink-mute"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm",
              yearly ? "bg-ink text-paper" : "text-ink-mute"
            )}
          >
            Yearly · 2 months free
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price =
            plan.price === 0
              ? 0
              : yearly && "yearly" in plan
                ? Math.round((plan.yearly as number) / 12)
                : plan.price;
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-[28px] border p-7",
                plan.featured
                  ? "border-jade bg-jade text-white shadow-glow"
                  : "border-line bg-white"
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
                  Most chosen
                </span>
              )}
              <p className={cn("text-sm", plan.featured ? "text-white/70" : "text-ink-mute")}>
                {plan.name}
              </p>
              <div className="mt-3 flex items-end gap-1">
                <span className="font-serif text-5xl">${price}</span>
                <span className={cn("mb-1 text-sm", plan.featured ? "text-white/60" : "text-ink-mute")}>
                  {plan.price === 0 ? "forever" : plan.period}
                </span>
              </div>
              <p className={cn("mt-3 text-sm", plan.featured ? "text-white/70" : "text-ink-mute")}>
                {plan.description}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", plan.featured ? "text-gold-bright" : "text-jade")} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink
                  href={plan.href}
                  variant={plan.featured ? "gold" : "secondary"}
                  className="w-full"
                >
                  {plan.cta}
                </ButtonLink>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
