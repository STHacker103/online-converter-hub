"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { MobileBar } from "@/components/dashboard/MobileBar";
import { useApp } from "@/components/providers/AppProvider";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, ready } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  if (!ready || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper text-ink-mute">
        Opening workspace…
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <div className="sticky top-0 hidden h-screen w-64 shrink-0 md:block">
        <Sidebar />
      </div>
      <div className="min-w-0 flex-1">
        <MobileBar />
        <div className="px-5 py-8 md:px-10">{children}</div>
      </div>
    </div>
  );
}
