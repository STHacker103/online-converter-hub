"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ToolGlyph } from "@/components/icons/ToolGlyph";
import type { Tool } from "@/lib/tools";

export function ToolCard({ tool, index = 0 }: { tool: Tool; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 6) * 0.04, duration: 0.45 }}
    >
      <Link
        href={`/tools/${tool.slug}`}
        className="group flex h-full flex-col rounded-3xl border border-line bg-white p-5 shadow-inset transition hover:-translate-y-1 hover:border-jade/25 hover:shadow-lift"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-jade-mist text-jade transition group-hover:bg-jade group-hover:text-white">
          <ToolGlyph name={tool.icon} />
        </div>
        <h3 className="mt-4 text-[15px] font-semibold tracking-tight">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-mute">
          {tool.description}
        </p>
        {tool.popular && (
          <span className="mt-4 w-fit rounded-full bg-gold-mist px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A6A1E]">
            Popular
          </span>
        )}
      </Link>
    </motion.div>
  );
}
