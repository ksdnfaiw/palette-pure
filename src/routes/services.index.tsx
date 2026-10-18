import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageHero,
  ServiceCard,
  ProcessSection,
  FAQSection,
  CTABand,
  SectorTiles,
} from "@/components/site-sections";
import { services, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/services/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Operations & Maintenance Services",
      "Electrical substations, DG, HVAC, UPS, fire safety, BMS, RO plants and manpower services in Bengaluru.",
      "/services",
    ),
  component: Services,
});
function Services() {
  const [filter, setFilter] = useState("All services");
  return (
    <main>
      <PageHero
        title="Every system. One reliable partner."
        description="Integrated electrical, mechanical and building operations—delivered by skilled teams who understand your infrastructure."
        eyebrow="Our services"
      />
      <section className="section section-soft">
        <div className="container">
          <div className="filters" aria-label="Filter services">
            {["All services", "Power", "Building utilities", "Manpower"].map((f) => (
              <Button
                variant="outline"
                key={f}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </Button>
            ))}
          </div>
          <div className="service-grid">
            {services
              .filter((s) => filter === "All services" || s.category === filter)
              .map((s, i) => (
                <ServiceCard key={s.slug} service={s} index={i} light />
              ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="eyebrow">Integrated FM packages</div>
          <h2 className="content-title">The right scope for your facility.</h2>
          <p>Indicative service scopes. Final coverage is agreed after a site assessment.</p>
          <div className="packages">
            <table>
              <thead>
                <tr>
                  <th>Service scope</th>
                  <th>Essential O&M</th>
                  <th>Comprehensive FM</th>
                  <th>Critical Facility 24×7</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Preventive maintenance", true, true, true],
                  ["Electrical operations", true, true, true],
                  ["Integrated building utilities", false, true, true],
                  ["24×7 on-site coverage", false, false, true],
                  ["Facility-specific planning", true, true, true],
                ].map(([label, ...checks]) => (
                  <tr key={String(label)}>
                    <td>{label}</td>
                    {checks.map((c, i) => (
                      <td key={i}>{c ? <Check aria-label="Included" /> : "By agreement"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <SectorTiles />
      <ProcessSection />
      <FAQSection />
      <CTABand />
    </main>
  );
}
