
import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/tools/constants";

type Options = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  noIndex,
}: Options): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 2848,
          height: 1504,
          alt: "Tool Axiis - Free Online Tools",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
