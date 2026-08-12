"use client";

import { useState } from "react";
import { useApp } from "@/components/providers/AppProvider";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { user, updateUser } = useApp();
  const [name, setName] = useState(user?.name || "");
  const [company, setCompany] = useState(user?.company || "");
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-4xl">Settings</h1>
      <p className="mt-2 text-sm text-ink-mute">Workspace identity. Stored locally in this browser.</p>
      <form
        className="mt-8 space-y-4 rounded-3xl border border-line bg-white p-6"
        onSubmit={(e) => {
          e.preventDefault();
          updateUser({ name, company });
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        }}
      >
        <label className="block text-sm">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
            Display name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
            Email
          </span>
          <input
            value={user?.email || ""}
            disabled
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 opacity-70"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
            Company
          </span>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
          />
        </label>
        <Button type="submit">Save changes</Button>
        {saved && <span className="ml-3 text-sm text-jade">Saved.</span>}
      </form>
    </div>
  );
}
