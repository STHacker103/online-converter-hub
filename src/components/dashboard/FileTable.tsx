"use client";

import Link from "next/link";
import { Star, Trash2 } from "lucide-react";
import type { HubFile } from "@/lib/storage";
import { useApp } from "@/components/providers/AppProvider";
import { formatBytes, formatDate, formatTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function FileTable({ files }: { files: HubFile[] }) {
  const { toggleFavorite, removeFile } = useApp();

  if (!files.length) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-white p-12 text-center text-sm text-ink-mute">
        Nothing here yet. Process a file from the{" "}
        <Link href="/tools" className="text-jade">
          toolkit
        </Link>
        .
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-paper text-[11px] uppercase tracking-[0.14em] text-ink-mute">
          <tr>
            <th className="px-5 py-3 font-medium">Document</th>
            <th className="hidden px-5 py-3 font-medium md:table-cell">Tool</th>
            <th className="hidden px-5 py-3 font-medium sm:table-cell">Size</th>
            <th className="px-5 py-3 font-medium">When</th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {files.map((f) => (
            <tr key={f.id} className="hover:bg-paper/50">
              <td className="px-5 py-3">
                <Link href={`/tools/${f.toolSlug}`} className="font-medium hover:text-jade">
                  {f.name}
                </Link>
                {f.pages ? (
                  <p className="text-xs text-ink-mute">{f.pages} pages</p>
                ) : null}
              </td>
              <td className="hidden px-5 py-3 text-ink-mute md:table-cell">{f.tool}</td>
              <td className="hidden px-5 py-3 font-mono text-xs text-ink-mute sm:table-cell">
                {formatBytes(f.size)}
              </td>
              <td className="px-5 py-3 text-xs text-ink-mute">
                {formatDate(f.createdAt)}
                <span className="hidden sm:inline"> · {formatTime(f.createdAt)}</span>
              </td>
              <td className="px-5 py-3 text-right">
                <button
                  onClick={() => toggleFavorite(f.id)}
                  className={cn(
                    "mr-1 rounded-lg p-2 hover:bg-paper",
                    f.favorite ? "text-gold" : "text-ink-mute"
                  )}
                  aria-label="Favorite"
                >
                  <Star className="h-4 w-4" fill={f.favorite ? "currentColor" : "none"} />
                </button>
                <button
                  onClick={() => removeFile(f.id)}
                  className="rounded-lg p-2 text-ink-mute hover:bg-paper hover:text-ink"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
