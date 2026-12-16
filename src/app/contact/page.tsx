import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactContent from "@/components/pages/ContactContent";

export const metadata = buildMetadata({
  title: "Contact Us for Help and Feedback",
  description:
    "Contact the Tool Axiis team to report a problem, ask a question, suggest a new tool or share feedback about our free image, PDF and other tools.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would love to hear from you"
        subtitle="Questions, feedback or ideas for new tools are always welcome."
      />
      <ContactContent />
    </>
  );
}