"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { tools } from "@/lib/tools/tools";
import type { Tool } from "@/lib/tools/types";

const TRUST = ["Free to use", "No sign-up", "Files never leave your device"];

// Metadata tools ka category "image" hai, isliye unhe alag rang dete hain.
const PRIVACY = new Set(["image-video-metadata-viewer", "metadata-remover"]);

// Search mein extra lafz, taake "heic" ya "kb" likhne par bhi sahi tool mile.
const KEYWORDS: Record<string, string> = {
  "image-compressor": "compress reduce shrink smaller size kb mb jpg jpeg png webp heic photo",
  "image-converter": "convert change format heic jfif avif gif bmp jpg jpeg png webp",
  "image-resizer": "resize scale pixels width height dimensions instagram youtube",
  "image-video-metadata-viewer": "exif gps camera location info details video",
  "metadata-remover": "remove delete clean strip exif gps location privacy",
  "image-to-pdf": "jpg png webp photo scan screenshot make create combine",
  "pdf-to-jpg": "convert pages images jpeg picture",
  "pdf-to-png": "convert pages images picture",
  "merge-pdf": "combine join files together one",
  "split-pdf": "separate extract pages divide cut",
  "compress-pdf": "reduce shrink size kb mb smaller",
};

const nameOf = (t: Tool) => t.title.split(" - ")[0];

const dotOf = (t: Tool) =>
  PRIVACY.has(t.slug)
    ? "bg-emerald-600"
    : t.category === "pdf"
      ? "bg-rose-600"
      : "bg-brand-600";

function ToolSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];
    return tools
      .filter((t) => {
        const hay =
          `${nameOf(t)} ${t.description} ${t.slug} ${KEYWORDS[t.slug] ?? ""}`.toLowerCase();
        return terms.every((w) => hay.includes(w));
      })
      .slice(0, 6);
  }, [query]);

  const showList = open && query.trim().length > 0;

  return (
    <form
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault();
        if (results[0]) router.push(`/tools/${results[0].slug}`);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <label htmlFor="hero-search" className="sr-only">
        Search tools
      </label>

      {/* highlighted gradient ring */}
      <div className="rounded-2xl bg-gradient-to-r from-brand-400 via-brand-600 to-brand-400 p-[2px] shadow-xl shadow-brand-600/25 transition focus-within:shadow-2xl focus-within:shadow-brand-600/40">
        <div className="flex items-center gap-2 rounded-[14px] bg-white py-1.5 pl-4 pr-1.5">
          <svg
            viewBox="0 0 24 24"
            className="size-5 shrink-0 text-brand-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="hero-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
            placeholder="Search a tool: compress, HEIC, merge PDF..."
            autoComplete="off"
            enterKeyHint="search"
            aria-controls={showList ? "hero-search-results" : undefined}
            className="w-full bg-transparent py-2 text-base font-medium text-brand-900 outline-none placeholder:font-normal placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-700/30 transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            Search
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {showList ? `${results.length} tools found` : ""}
      </p>

      {showList && (
        <div
          id="hero-search-results"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-brand-200 bg-white text-left shadow-2xl shadow-brand-600/15"
        >
          {results.length > 0 ? (
            <ul>
              {results.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tools/${t.slug}`}
                    className="flex items-center gap-3 px-4 py-3 transition hover:bg-brand-50 focus-visible:bg-brand-50 focus-visible:outline-none"
                  >
                    <span className={`size-2.5 shrink-0 rounded-full ${dotOf(t)}`} />
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-brand-900">
                        {nameOf(t)}
                      </span>
                      <span className="block truncate text-xs text-slate-500">
                        {t.description}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-slate-600">
              No tool found.{" "}
              <Link href="/tools" className="font-semibold text-brand-700 underline">
                Browse all tools
              </Link>
            </p>
          )}
        </div>
      )}
    </form>
  );
}

export default function Hero() {
  return (
    <section className="relative z-10 overflow-x-clip bg-brand-50">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,var(--color-brand-200),transparent)]" />
      <div className="pointer-events-none absolute -left-24 top-12 size-56 rounded-full bg-brand-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-6 size-56 rounded-full bg-brand-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 pb-6 pt-7 text-center sm:pb-8 sm:pt-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-300 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          100% free &amp; private
        </span>

        <h1 className="mx-auto mt-3 max-w-3xl text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-4xl lg:text-5xl">
          Fix any{" "}
          <span className="bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent">
            image or PDF
          </span>{" "}
          in seconds.
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-balance text-sm leading-snug text-slate-600 sm:text-base">
          Compress, convert, resize, merge and split. Free, right in your browser.
        </p>

        <div className="mx-auto mt-5 max-w-xl">
          <ToolSearch />
        </div>

        <ul className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold text-brand-800 sm:text-sm">
          {TRUST.map((text) => (
            <li
              key={text}
              className="flex items-center gap-1.5 rounded-full border border-brand-200 bg-white/70 px-3 py-1 shadow-sm"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 text-emerald-600"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}