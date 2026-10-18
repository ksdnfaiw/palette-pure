import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ContactSection } from "@/components/site-sections";
import { company, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Contact Our Team",
      `Contact JTechno Associates in Victoria Layout, Bengaluru. Call ${company.phone} for 24×7 facility operations support.`,
      "/contact",
    ),
  component: () => (
    <main>
      <PageHero
        title="Let’s talk about your facility."
        description="A reliable partnership starts with a conversation. Tell us how we can support your electrical and mechanical operations."
        eyebrow="Contact us"
      />
      <ContactSection source="contact" emergency />
    </main>
  ),
});
