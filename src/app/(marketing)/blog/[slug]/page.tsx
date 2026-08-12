import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, POSTS } from "@/lib/blog";
import { formatDate } from "@/lib/utils";
import { SITE } from "@/lib/seo";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Organization", name: SITE.name },
    description: post.excerpt,
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Link href="/blog" className="text-xs text-ink-mute hover:text-jade">
        ← Journal
      </Link>
      <p className="mt-6 text-xs uppercase tracking-[0.16em] text-ink-mute">
        {post.tag} · {formatDate(post.date)} · {post.read}
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{post.title}</h1>
      <p className="mt-5 text-lg text-ink-mute">{post.excerpt}</p>
      <div className="mt-10 space-y-5 text-[17px] leading-8 text-ink-soft">
        {post.content.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </article>
  );
}
