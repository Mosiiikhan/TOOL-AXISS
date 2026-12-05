
import { seoPages } from "./seo-pages";
import { metadataSeoPages } from "./metadata-seo";
import { pdfSeoPages } from "./image-pdf-seo";
import { mergePdfSeoPages } from "./merge-pdf-seo";
import { splitPdfSeoPages } from "./split-pdf-seo";
import { compressPdfSeoPages } from "./compress-pdf-seo";
import type { SeoPage } from "../tools/types";

export const allSeoPages: SeoPage[] = [
  ...seoPages,
  ...metadataSeoPages,
  ...pdfSeoPages,
  ...mergePdfSeoPages,
  ...splitPdfSeoPages,
  ...compressPdfSeoPages,
];

export const getSeoPage = (slug: string) =>
  allSeoPages.find((p) => p.slug === slug && p.published);

export const publishedSeoPages = () =>
  allSeoPages.filter((p) => p.published);
