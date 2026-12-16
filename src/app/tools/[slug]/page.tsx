import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import ToolPageShell from "@/components/tools/ToolPageShell";
import { toolWorkspaces } from "@/components/tools/workspaces";
import { buildMetadata } from "@/lib/metadata";
import { toolJsonLd } from "@/lib/seo/json-ld";
import { getSeoPage, publishedSeoPages } from "@/lib/seo";
import { getRelatedTools, getToolBySlug, tools } from "@/lib/tools/tools";
import type { SeoPage, Tool } from "@/lib/tools/types";

type Props = { params: Promise<{ slug: string }> };

// ToolPageShell Tool leta hai, isliye SeoPage ko Tool ki shakal dete hain.
// Title "h1 - title" banta hai, taake related cards mein h1 hi dikhe.
function seoAsTool(p: SeoPage): Tool {
  return {
    slug: p.slug,
    title: `${p.h1} - ${p.title}`,
    description: p.description,
    category: "image",
    faqs: p.faqs,
  };
}

function lookup(slug: string): Tool | undefined {
  const t = getToolBySlug(slug);
  if (t) return t;
  const s = getSeoPage(slug);
  return s ? seoAsTool(s) : undefined;
}

// Har SEO page agle 4 pages ko link karta hai (same tool wale saath rehte hain).
function getNearbyPages(slug: string): SeoPage[] {
  const sorted = [...publishedSeoPages()].sort((a, b) =>
    a.tool.localeCompare(b.tool),
  );
  const index = sorted.findIndex((p) => p.slug === slug);
  if (index === -1) return [];

  return [1, 2, 3, 4]
    .map((n) => sorted[(index + n) % sorted.length])
    .filter((p) => p.slug !== slug);
}

export function generateStaticParams() {
  return [
    ...tools.map((t) => ({ slug: t.slug })),
    ...publishedSeoPages().map((p) => ({ slug: p.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const seo = tool ? undefined : getSeoPage(slug);
  const meta = tool ?? seo;
  if (!meta) return {};
  return buildMetadata({
    title: tool?.seoTitle ?? meta.title,
    description: meta.description,
    path: `/tools/${slug}`,
  });
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const seo = tool ? undefined : getSeoPage(slug);

  const workspaceKey = tool ? tool.slug : seo?.tool;
  const Workspace = workspaceKey ? toolWorkspaces[workspaceKey] : undefined;
  const shellTool = tool ?? (seo ? seoAsTool(seo) : undefined);
  if (!shellTool || !Workspace) notFound();

  const related = seo
    ? seo.related.map(lookup).filter((t): t is Tool => Boolean(t))
    : getRelatedTools(slug);

  // Main tool page par us tool ke saare published SEO pages ki links.
  const moreSeoPages = tool
    ? publishedSeoPages().filter(
        (p) => p.tool === tool.slug && p.slug !== tool.slug,
      )
    : [];

  const nearbyPages = seo ? getNearbyPages(slug) : [];

  return (
    <>
      <JsonLd data={toolJsonLd(shellTool, seo?.h1)} />
      <ToolPageShell tool={shellTool} related={related} seo={seo}>
        <Workspace preset={seo?.preset} />
      </ToolPageShell>
      <ToolSeoLinks pages={moreSeoPages} />
      <ToolSeoLinks pages={nearbyPages} title="Related guides" />
    </>
  );
}

function ToolSeoLinks({
  pages,
  title = "Popular searches for this tool",
}: {
  pages: SeoPage[];
  title?: string;
}) {
  if (pages.length === 0) return null;

  return (
    <section className="bg-white pb-16 pt-4 sm:pb-20">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="font-display text-xl font-bold text-brand-900 sm:text-2xl">
          {title}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {pages.map((p) => (
            <Link
              key={p.slug}
              href={`/tools/${p.slug}`}
              className="rounded-full border border-brand-300 bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-800 transition hover:bg-brand-600 hover:text-white"
            >
              {p.h1}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}