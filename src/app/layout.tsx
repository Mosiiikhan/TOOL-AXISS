
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";

import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/tools/constants";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} - Free Online Tools`,
  description:
    "Free online image tools. Compress, convert and resize images right in your browser, no signup needed.",

  openGraph: {
    title: `${SITE_NAME} - Free Online Tools`,
    description:
      "Free online image and PDF tools. Compress, convert, resize and manage files securely in your browser.",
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
    title: `${SITE_NAME} - Free Online Tools`,
    description:
      "Free online image and PDF tools. Compress, convert, resize and manage files securely in your browser.",
    images: ["/og-image.png"],
  },

  other: {
    "google-adsense-account": "ca-pub-9633275747949590",
  },
};

export const viewport: Viewport = {
  themeColor: "#123B50",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} flex min-h-screen flex-col font-sans antialiased`}
      >
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />

        <GoogleAnalytics gaId="G-6DERW8HZ7L" />
      </body>
    </html>
  );
}
