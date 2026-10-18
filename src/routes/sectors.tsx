import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CTABand } from "@/components/site-sections";
import { sectors, pageHead } from "@/lib/site-data";
import campus from "@/assets/campus.jpg";
export const Route = createFileRoute("/sectors")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Sectors We Serve",
      "Facility operations for IT parks, data centers, R&D, BPO, retail, finance, insurance, townships and commercial establishments in Karnataka.",
      "/sectors",
    ),
  component: Sectors,
});
function Sectors() {
  return (
    <main>
      <PageHero
        title="Your industry. Our responsibility."
        description="Specialist operations and maintenance for the places where business, communities and critical systems depend on reliability."
        eyebrow="Sectors we serve"
        image={campus}
      />
      <section className="section">
        <div className="container">
          {sectors.map((s) => (
            <section id={s.slug} className="sector-detail" key={s.slug}>
              <s.icon />
              <div>
                <h2>{s.name}</h2>
                <p>
                  Electrical and mechanical infrastructure operations for {s.name.toLowerCase()}{" "}
                  facilities. From electrical substations and backup power to HVAC, life-safety
                  systems and building management, we coordinate the utilities that support your
                  everyday operations.
                </p>
                <p className="mt-3">
                  Maintenance coverage is tailored to your site, operating hours and equipment
                  needs, mainly across Karnataka.
                </p>
              </div>
              <Link to="/request-assessment" className="text-link">
                Discuss your facility
                <ArrowUpRight size={15} />
              </Link>
            </section>
          ))}
        </div>
      </section>
      <CTABand />
    </main>
  );
}
