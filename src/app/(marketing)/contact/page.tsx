"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Suspense } from "react";

function ContactForm() {
  const params = useSearchParams();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    intent: params.get("intent") || "general",
    message: "",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-jade/20 bg-jade-mist p-8">
        <h2 className="font-serif text-3xl">Received.</h2>
        <p className="mt-3 text-ink-soft">
          A human on the Converter Hub team will reply to {form.email} shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="field"
          />
        </Field>
        <Field label="Work email">
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="field"
          />
        </Field>
      </div>
      <Field label="Company">
        <input
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className="field"
        />
      </Field>
      <Field label="Intent">
        <select
          value={form.intent}
          onChange={(e) => setForm({ ...form, intent: e.target.value })}
          className="field"
        >
          <option value="general">General</option>
          <option value="business">Business plan</option>
          <option value="api">API access</option>
          <option value="press">Press</option>
          <option value="support">Support</option>
        </select>
      </Field>
      <Field label="Message">
        <textarea
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="field"
        />
      </Field>
      <Button type="submit" disabled={loading}>
        {loading ? "Sending…" : "Send message"}
      </Button>
      <style jsx>{`
        :global(.field) {
          width: 100%;
          border-radius: 1rem;
          border: 1px solid #e3ddd2;
          background: #f6f3ec;
          padding: 0.75rem 1rem;
          font-size: 0.9rem;
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-site gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
          Contact
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">Write to the studio.</h1>
        <p className="mt-4 text-ink-mute">
          Sales, support, press, or a note about a document workflow that still
          hurts. We read everything.
        </p>
        <div className="mt-8 space-y-3 text-sm">
          <p>
            <span className="text-ink-mute">Studio</span>
            <br />
            hello@onlineconverterhub.com
          </p>
          <p>
            <span className="text-ink-mute">Hours</span>
            <br />
            Weekdays, 9:00–18:00 CET
          </p>
        </div>
      </div>
      <Suspense fallback={<div className="h-80 animate-pulse rounded-3xl bg-white" />}>
        <ContactForm />
      </Suspense>
    </div>
  );
}
