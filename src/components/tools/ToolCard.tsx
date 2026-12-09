import Link from "next/link";
import type { ReactNode } from "react";
import type { Tool } from "@/lib/tools/types";

export type ToolGroup = "image" | "pdf" | "metadata";

// Section ki tarteeb: pehle image, phir pdf, phir metadata.
export const GROUP_ORDER = ["pdf", "image", "metadata"] as const;

// Metadata wale tools ka category "image" hai, isliye unhe slug se alag karte hain.
const METADATA_TOOLS = new Set([
  "image-video-metadata-viewer",
  "metadata-remover",
]);

export function toolGroup(tool: Tool): ToolGroup {
  if (METADATA_TOOLS.has(tool.slug)) return "metadata";
  return tool.category === "pdf" ? "pdf" : "image";
}

// Har group ke rang. Poori class likhi hain, taake Tailwind unhe pehchan sake.
export const GROUPS: Record<
  ToolGroup,
  { title: string; bar: string; card: string; tile: string }
> = {
  image: {
    title: "Image tools",
    bar: "bg-brand-600",
    card: "border-brand-300 hover:border-brand-600 hover:shadow-brand-600/20",
    tile: "bg-brand-100 text-brand-700 group-hover:bg-brand-600 group-hover:text-white",
  },
  pdf: {
    title: "PDF tools",
    bar: "bg-red-600",
    card: "border-red-300 hover:border-red-600 hover:shadow-red-600/20",
    tile: "bg-red-100 text-red-700 group-hover:bg-red-600 group-hover:text-white",
  },
  metadata: {
    title: "Metadata tools",
    bar: "bg-emerald-600",
    card: "border-emerald-300 hover:border-emerald-600 hover:shadow-emerald-600/20",
    tile: "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white",
  },
};

// Document ka bahri khaka (PDF wale icons mein kaam aata hai)
const DOC = (
  <>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
    <path d="M14 3v5h5" />
  </>
);

const ICONS: Record<string, ReactNode> = {
  // Image: andar ki taraf teer = chhota karna
  "image-compressor": <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />,

  // Image: do taraf teer = format badalna
  "image-converter": <path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4" />,

  // Image: bahar ki taraf teer = size badalna
  "image-resizer": <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />,

  // Metadata: lens ke andar "i" = andar ki maloomat dekhna
  "image-video-metadata-viewer": (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.9-4.9" />
      <path d="M10.5 9.8v3.2" />
      <path d="M10.5 7.7h.01" />
    </>
  ),

  // Metadata: lens ke andar "x" = andar ki maloomat hata dena
  "metadata-remover": (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.9-4.9" />
      <path d="m8.2 8.2 4.6 4.6M12.8 8.2l-4.6 4.6" />
    </>
  ),

  // PDF: document ke andar tasveer = tasveer se PDF
  "image-to-pdf": (
    <>
      {DOC}
      <circle cx="10" cy="12.5" r="1.1" />
      <path d="m8 18 3-3 2 2 2-2" />
    </>
  ),

  // PDF: document ke andar pahar = JPG (photo)
  "pdf-to-jpg": (
    <>
      {DOC}
      <path d="m8 18 2.5-3.5 2 2.5 1.5-1.8 2 2.8" />
    </>
  ),

  // PDF: document ke andar chaukor tukre = PNG (graphic)
  "pdf-to-png": (
    <>
      {DOC}
      <path d="M9 12h3v3H9zM12 15h3v3h-3z" />
    </>
  ),

  // PDF: do lines mil kar ek = merge
  "merge-pdf": (
    <>
      <path d="M6 3v6a6 6 0 0 0 12 0V3" />
      <path d="M12 15v6" />
      <path d="m9 18 3 3 3-3" />
    </>
  ),

  // PDF: qainchi = split
  "split-pdf": (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.1 8.1 12 12" />
      <path d="M20 4 8.1 15.9" />
      <path d="M14.8 14.8 20 20" />
    </>
  ),

  // PDF: document ke andar do teer andar ki taraf = compress
  "compress-pdf": (
    <>
      {DOC}
      <path d="m9.5 11 2.5 2 2.5-2" />
      <path d="m9.5 18 2.5-2 2.5 2" />
    </>
  ),
};

// SEO-only pages ka apna icon nahi hota, woh asal tool ka icon use karte hain
const ICON_ALIAS: Record<string, string> = {
  "jpg-to-pdf": "image-to-pdf",
  "png-to-pdf": "image-to-pdf",
};

// Jis tool ka icon upar nahi, uske liye saada grid
const FALLBACK = (
  <>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </>
);

export default function ToolCard({
  tool,
  titleAs: Title = "h3",
}: {
  tool: Tool;
  titleAs?: "h3" | "h4";
}) {
  const g = GROUPS[toolGroup(tool)];

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className={`group flex h-full items-start gap-3 rounded-2xl border-2 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${g.card}`}
    >
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-xl transition motion-reduce:transition-none ${g.tile}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {ICONS[ICON_ALIAS[tool.slug] ?? tool.slug] ?? FALLBACK}
        </svg>
      </span>

      <div className="min-w-0 flex-1">
                <Title className="font-display text-base font-extrabold leading-snug text-brand-900">
          {tool.title.split(/ [-|] /)[0]}
        </Title>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
          {tool.description}
        </p>
      </div>
    </Link>
  );
}