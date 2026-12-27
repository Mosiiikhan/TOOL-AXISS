
export type ToolCategory = "image" | "pdf" | "text";

export interface ToolFAQ {
  q: string;
  a: string;
}

export interface Tool {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  category: ToolCategory;
  faqs: ToolFAQ[];

  // Optional SEO content for core tool pages
  h1?: string;
  intro?: string;
  steps?: string[];
  sections?: { heading: string; body: string }[];
  related?: string[];
}

export type ToolId =
  | "image-compressor"
  | "image-converter"
  | "image-resizer"
  | "image-video-metadata-viewer"
  | "metadata-remover"
  | "image-to-pdf"
  | "pdf-to-jpg"
  | "pdf-to-png"
  | "merge-pdf"
  | "split-pdf"
  | "compress-pdf";

// Tool ko page ke hisaab se pehle se set karne wali settings
export interface ToolPreset {
  targetKB?: number;
  compressionLevel?: "extreme" | "balanced" | "high";
  outputFormat?: "jpg" | "png" | "webp";
  accept?: string;
  width?: number;
  height?: number;
  resizeMode?: "pixels" | "percent";
}

export interface SeoPage {
  slug: string;
  tool: ToolId;
  title: string;
  h1: string;
  description: string;
  intro: string;
  steps: string[];
  faqs: ToolFAQ[];
  preset: ToolPreset;
  related: string[];
  published: boolean;
  sections?: { heading: string; body: string }[];
}

// Har tool (workspace) ko page se preset milta hai
export interface WorkspaceProps {
  preset?: ToolPreset;
}
