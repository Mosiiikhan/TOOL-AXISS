import Link from "next/link";
import ToolCard, {
  GROUP_ORDER,
  GROUPS,
  toolGroup,
} from "@/components/tools/ToolCard";
import { getSeoPage } from "@/lib/seo";
import { tools } from "@/lib/tools/tools";

const POPULAR = [
  "compress-image-to-100kb",
  "png-to-jpg",
  "resize-image-for-instagram",
  "compress-image-for-whatsapp",
  "webp-to-jpg",
  "compress-image-to-kb",
  "jpg-to-png",
  "resize-image-in-pixels",
];

export default function PopularTools() {
  const pages = POPULAR.map(getSeoPage).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  // Image, PDF aur metadata tools alag alag group mein
  const sections = GROUP_ORDER.map((key) => ({
    key,
    items: tools.filter((t) => toolGroup(t) === key),
  })).filter((s) => s.items.length > 0);

  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-2 sm:pb-16 sm:pt-3">
      <h2 className="font-display text-3xl font-extrabold text-brand-900">
        ALL TOOLS
      </h2>

      {sections.map(({ key, items }) => (
        <div key={key} className="mt-6">
          <div className="flex items-center gap-3">
            <span className={`h-6 w-1.5 rounded-full ${GROUPS[key].bar}`} />
            <h3 className="font-display text-xl font-extrabold text-brand-900">
              {GROUPS[key].title}
            </h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
              {items.length}
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((t) => (
              <ToolCard key={t.slug} tool={t} titleAs="h4" />
            ))}
          </div>
        </div>
      ))}

      <h3 className="mt-14 font-display text-xl font-bold text-brand-900">
        Popular searches
      </h3>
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
    </section>
  );
}