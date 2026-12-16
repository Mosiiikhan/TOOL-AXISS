import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/home/Hero";
import PopularTools from "@/components/home/PopularTools";
import Features from "@/components/home/Features";
import FAQPreview from "@/components/home/FAQPreview";
import JsonLd from "@/components/seo/JsonLd";
import { webSiteJsonLd } from "@/lib/seo/json-ld";

export const metadata = buildMetadata({
  title: "Free Online Image and PDF Tools | Tool Axiis",
  description:
    "Compress, convert and resize images, merge and split PDFs and remove photo metadata with free online tools from Tool Axiis. No signup needed.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={webSiteJsonLd()} />
      <Hero />
      <PopularTools />
      <Features />
      <FAQPreview />
    </>
  );
}