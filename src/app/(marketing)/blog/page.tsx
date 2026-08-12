import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal — PDF Craft, Privacy & Workflows",
  description:
    "Essays on online PDF tools, compressing files, merging packets, and building a free PDF editor that professionals will actually use.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-site px-5 py-16 md:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
        Journal
      </p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl">Notes from the desk.</h1>
      <p className="mt-4 max-w-xl text-ink-mute">
        How we think about convert PDF online, compress PDF, merge PDF online,
        and the ethics of a free PDF editor.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-[28px] border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="flex items-center gap-3 text-xs text-ink-mute">
              <span className="rounded-full bg-gold-mist px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8A6A1E]">
                {post.tag}
              </span>
              <span>{formatDate(post.date)}</span>
              <span>{post.read}</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl leading-snug group-hover:text-jade-deep">
              {post.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-mute">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
