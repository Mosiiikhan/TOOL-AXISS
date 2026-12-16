import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import PolicyContent from "@/components/pages/PolicyContent";
import { privacyPolicy } from "@/lib/legal/privacy";

export const metadata = buildMetadata({
  title: "Privacy Policy: Files and Cookies",
  description:
    "Read how Tool Axiis handles your files, cookies, advertising and personal information when you use our free online image and PDF tools.",
  path: "/privacy",
});
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="What we collect, what we don't, and the choices you have."
      />
      <PolicyContent {...privacyPolicy} />
    </>
  );
}