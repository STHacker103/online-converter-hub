"use client";

import { Check } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { PLANS } from "@/lib/tools";
import { Button } from "@/components/ui/Button";
import type { PlanId } from "@/lib/storage";
import { cn } from "@/lib/utils";

export default function SubscriptionPage() {
  const { user, updateUser } = useApp();

  return (
    <div>
      <h1 className="font-serif text-4xl">Subscription</h1>
      <p className="mt-2 text-sm text-ink-mute">
        You are on the <span className="capitalize">{user?.plan}</span> plan.
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const current = user?.plan === plan.id;
          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col rounded-3xl border p-6",
                current ? "border-jade bg-jade-mist" : "border-line bg-white"
              )}
            >
              <p className="text-sm text-ink-mute">{plan.name}</p>
              <p className="mt-2 font-serif text-4xl">${plan.price}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {plan.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 text-jade" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-6"
                variant={current ? "secondary" : "primary"}
                disabled={current}
                onClick={() => updateUser({ plan: plan.id as PlanId })}
              >
                {current ? "Current plan" : `Switch to ${plan.name}`}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
