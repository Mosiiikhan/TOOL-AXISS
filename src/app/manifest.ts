
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Tool Axiis - Free Online Tools",
    short_name: "Tool Axiis",
    description:
      "Free privacy-first image and PDF tools that work directly in your browser.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F4FAFF",
    theme_color: "#123B50",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
