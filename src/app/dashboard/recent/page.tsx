"use client";

import { useApp } from "@/components/providers/AppProvider";
import { FileTable } from "@/components/dashboard/FileTable";

export default function RecentPage() {
  const { files } = useApp();
  return (
    <div>
      <h1 className="font-serif text-4xl">Recent documents</h1>
      <p className="mt-2 text-sm text-ink-mute">Newest actions first.</p>
      <div className="mt-8">
        <FileTable files={files} />
      </div>
    </div>
  );
}
