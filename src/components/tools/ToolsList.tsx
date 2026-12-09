import ToolCard from "@/components/tools/ToolCard";
import { tools } from "@/lib/tools/tools";
import { getSeoPage } from "@/lib/seo";
import type { Tool } from "@/lib/tools/types";

const METADATA_SLUGS = ["image-video-metadata-viewer", "metadata-remover"];

// SEO-only pages: registry mein nahi, sirf homepage par card ki soorat mein
const SEO_PDF_SLUGS = ["jpg-to-pdf", "png-to-pdf"];

// Title, description aur slug seedha maujooda SEO definitions se aate hain
const seoPdfCards: Tool[] = SEO_PDF_SLUGS.flatMap((slug) => {
  const page = getSeoPage(slug);
  if (!page || !page.published) return [];
  const card: Tool = {
    slug: page.slug,
    title: page.title,
    description: page.description,
    category: "pdf",
    faqs: page.faqs,
  };
  return [card];
});

const groups = [
  {
    id: "pdf",
    title: "PDF Tools",
    items: [...tools.filter((t) => t.category === "pdf"), ...seoPdfCards],
  },
  {
    id: "image",
    title: "Image Tools",
    items: tools.filter(
      (t) => t.category === "image" && !METADATA_SLUGS.includes(t.slug)
    ),
  },
  {
    id: "metadata",
    title: "Metadata Tools",
    items: tools.filter((t) => METADATA_SLUGS.includes(t.slug)),
  },
].filter((g) => g.items.length > 0);

export default function ToolsList() {
  return (
    <section className="bg-white pb-8 pt-2 sm:pb-10 sm:pt-3">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center text-sm font-semibold text-brand-700">
          {tools.length} free {tools.length === 1 ? "tool" : "tools"} available
        </p>

        <div className="mt-3 space-y-8">
          {groups.map((group) => (
            <div key={group.id}>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-brand-900">
                {group.title}
                <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-700">
                  {group.items.length}
                </span>
              </h2>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}