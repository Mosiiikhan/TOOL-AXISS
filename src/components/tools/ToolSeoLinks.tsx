import Link from "next/link";
import type { SeoPage } from "@/lib/tools/types";

export default function ToolSeoLinks({ pages }: { pages: SeoPage[] }) {
  if (pages.length === 0) return null;

  return (
    <section className="bg-white pb-16 pt-4 sm:pb-20">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="font-display text-xl font-bold text-brand-900 sm:text-2xl">
          Popular searches for this tool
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