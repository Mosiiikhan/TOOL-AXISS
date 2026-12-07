import ToolsList from "@/components/tools/ToolsList";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "All Free Online Tools",
  description:
    "Browse all free online tools: compress, convert and resize images, work with PDFs, and view or remove file metadata in your browser with no sign-up.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-100 to-white">
        {/* soft background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-300/40 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl px-4 pb-6 pt-10 text-center sm:pb-8 sm:pt-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-300 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-700" />
            All tools
          </span>

          <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-brand-900 sm:text-5xl">
            Free online tools
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-pretty text-base leading-relaxed text-brand-800/80 sm:text-lg">
            Pick a tool and start. Everything works in your browser, and your
            files stay on your device.
          </p>
        </div>
      </section>

      <ToolsList />
    </>
  );
}