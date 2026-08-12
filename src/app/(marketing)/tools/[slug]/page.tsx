import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTool, TOOLS } from "@/lib/tools";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import { ToolGlyph } from "@/components/icons/ToolGlyph";
import { SITE } from "@/lib/seo";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tool = getTool(params.slug);
  if (!tool) return {};
  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    keywords: [tool.name, ...SITE.keywords],
    alternates: { canonical: `${SITE.url}/tools/${tool.slug}` },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
    },
  };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = getTool(params.slug);
  if (!tool) notFound();
  const related = TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${tool.name} — ${SITE.name}`,
    applicationCategory: "BusinessApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: tool.seoDescription,
  };

  return (
    <div className="mx-auto max-w-site px-5 py-12 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav className="text-xs text-ink-mute">
        <Link href="/tools" className="hover:text-jade">
          Tools
        </Link>
        <span className="mx-2">/</span>
        <span>{tool.name}</span>
      </nav>
      <div className="mt-6 flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-jade-mist text-jade">
          <ToolGlyph name={tool.icon} className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-serif text-4xl tracking-tight">{tool.name}</h1>
          <p className="mt-2 max-w-2xl text-ink-mute">{tool.longDescription}</p>
        </div>
      </div>

      <div className="mt-10">
        <ToolWorkspace tool={tool} />
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-2xl">Related tools</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="rounded-2xl border border-line bg-white p-5 hover:shadow-soft"
              >
                <p className="font-medium">{t.name}</p>
                <p className="mt-1 text-sm text-ink-mute">{t.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
