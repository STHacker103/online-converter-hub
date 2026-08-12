"use client";

import { useApp } from "@/components/providers/AppProvider";
import { FileTable } from "@/components/dashboard/FileTable";

export default function FilesPage() {
  const { files } = useApp();
  return (
    <div>
      <h1 className="font-serif text-4xl">My files</h1>
      <p className="mt-2 text-sm text-ink-mute">
        A private index of work you have done in this browser. Documents themselves are not stored.
      </p>
      <div className="mt-8">
        <FileTable files={files} />
      </div>
    </div>
  );
}
