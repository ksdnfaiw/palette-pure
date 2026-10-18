import { createFileRoute } from "@tanstack/react-router";
import { PageHero, StatsBand, TestimonialSection, CTABand } from "@/components/site-sections";
import { pageHead } from "@/lib/site-data";
import { ClientLogo } from "@/components/client-logo";
export const Route = createFileRoute("/clientele")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Our Clientele",
      "Trusted by Wipro, Dell, DXC, E&Y, CBRE, Knight Frank, JLL, Reliance Retail and Karnataka Bank. Long-term facility maintenance partnerships.",
      "/clientele",
    ),
  component: Clientele,
});
function Clientele() {
  return (
    <main>
      <PageHero
        title="Trusted by teams that demand reliability."
        description="Long-term partnerships built on accountable service, skilled people and dependable infrastructure operations."
        eyebrow="Our clientele"
      />
      <section className="section">
        <div className="container">
          {[
            ["IT & Technology", ["Wipro", "Dell", "DXC", "EMC"]],
            ["Real Estate & Property Management", ["CBRE", "Knight Frank", "JLL"]],
            ["Professional Services & Finance", ["E&Y", "Karnataka Bank"]],
            ["Retail", ["Reliance Retail"]],
          ].map(([category, names]) => (
            <section key={String(category)}>
              <h2 className="content-title">{category}</h2>
              <div className="client-wall">
                {Array.isArray(names) && names.map((n) => <ClientLogo key={n} name={n} />)}
              </div>
            </section>
          ))}
        </div>
      </section>
      <StatsBand />
      <TestimonialSection />
      <CTABand />
    </main>
  );
}
