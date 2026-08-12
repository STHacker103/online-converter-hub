"use client";

import { useApp } from "@/components/providers/AppProvider";
import { FileTable } from "@/components/dashboard/FileTable";

export default function FavoritesPage() {
  const { files } = useApp();
  return (
    <div>
      <h1 className="font-serif text-4xl">Favorites</h1>
      <p className="mt-2 text-sm text-ink-mute">Pin the packets you reopen.</p>
      <div className="mt-8">
        <FileTable files={files.filter((f) => f.favorite)} />
      </div>
    </div>
  );
}
