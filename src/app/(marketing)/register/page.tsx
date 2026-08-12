"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/Button";
import { useApp } from "@/components/providers/AppProvider";
import type { PlanId } from "@/lib/storage";

function RegisterForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { register } = useApp();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
    plan: (params.get("plan") as PlanId) || "free",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = register(form);
    if (!res.ok) {
      setError(res.error || "Unable to create account");
      return;
    }
    router.push("/dashboard");
  };

  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <label className="block text-sm">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
          Full name
        </span>
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
          Work email
        </span>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
          Password
        </span>
        <input
          type="password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
          Company (optional)
        </span>
        <input
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
          Plan
        </span>
        <select
          value={form.plan}
          onChange={(e) => setForm({ ...form, plan: e.target.value as PlanId })}
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
        >
          <option value="free">Free</option>
          <option value="pro">Pro</option>
          <option value="business">Business</option>
        </select>
      </label>
      {error && <p className="text-sm text-[#9B2C20]">{error}</p>}
      <Button type="submit" className="w-full">
        Create workspace
      </Button>
      <p className="text-center text-xs text-ink-mute">
        By continuing you agree to the{" "}
        <Link href="/terms" className="underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <div className="mx-auto grid min-h-[80vh] max-w-site items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
          Start using free
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">
          Open a workspace in a minute.
        </h1>
        <p className="mt-4 text-ink-mute">
          Already have one?{" "}
          <Link href="/login" className="text-jade hover:underline">
            Sign in
          </Link>
        </p>
        <ul className="mt-8 space-y-3 text-sm text-ink-soft">
          <li>· 5 free actions every day</li>
          <li>· Browser-side private processing</li>
          <li>· Upgrade when the work outgrows Free</li>
        </ul>
      </div>
      <div className="rounded-[32px] border border-line bg-white p-8 md:p-10">
        <Suspense fallback={<div className="h-80 animate-pulse" />}>
          <RegisterForm />
        </Suspense>
      </div>
    </div>
  );
}
