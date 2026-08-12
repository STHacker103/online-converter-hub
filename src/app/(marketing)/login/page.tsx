"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";
import { useApp } from "@/components/providers/AppProvider";

export default function LoginPage() {
  const { login, continueAsGuest } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error || "Unable to sign in");
      return;
    }
    router.push("/dashboard");
  };

  return (
    <div className="mx-auto grid min-h-[80vh] max-w-site items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
      <div className="hidden rounded-[32px] bg-navy p-10 text-paper md:block">
        <Logo inverted />
        <h1 className="mt-10 font-serif text-4xl leading-tight">
          Welcome back to a quieter desk.
        </h1>
        <p className="mt-4 text-white/60">
          Your recent files, plan, and tools are waiting in the workspace.
        </p>
      </div>
      <div className="rounded-[32px] border border-line bg-white p-8 md:p-10">
        <h2 className="font-serif text-3xl">Sign in</h2>
        <p className="mt-2 text-sm text-ink-mute">
          New here?{" "}
          <Link href="/register" className="text-jade hover:underline">
            Create a workspace
          </Link>
        </p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-ink-mute">
              Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-line bg-paper px-4 py-3"
            />
          </label>
          {error && <p className="text-sm text-[#9B2C20]">{error}</p>}
          <Button type="submit" className="w-full">
            Continue
          </Button>
          <button
            type="button"
            onClick={() => {
              continueAsGuest();
              router.push("/dashboard");
            }}
            className="w-full text-sm text-ink-mute hover:text-ink"
          >
            Continue as guest
          </button>
        </form>
      </div>
    </div>
  );
}
