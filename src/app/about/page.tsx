import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AboutContent from "@/components/pages/AboutContent";

export const metadata = buildMetadata({
  title: "About Our Free Image and PDF Tools",
  description:
    "Learn about Tool Axiis, a collection of free online tools for images, PDF files and photo metadata, built to be simple and quick to use.",
  path: "/about",
});
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Simple tools, built for everyone"
        subtitle="Free, fast and private tools that work right in your browser."
      />
      <AboutContent />
    </>
  );
}