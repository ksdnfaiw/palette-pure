import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CertificationsStrip, CTABand, CheckList } from "@/components/site-sections";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/certifications")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Certifications & Compliance",
      "Super Grade Electrical Contractor License, BEE accredited energy auditors and process-led facility maintenance by JTechno Associates.",
      "/certifications",
    ),
  component: Certifications,
});
function Certifications() {
  return (
    <main>
      <PageHero
        title="Standards behind every service."
        description="Credentials, processes and safety discipline that support accountable facility maintenance."
        eyebrow="Certifications & compliance"
      />
      <CertificationsStrip />
      <section className="section section-soft">
        <div className="container two-col">
          <div>
            <div className="eyebrow">Process-led maintenance</div>
            <h2>Clear processes. Consistent delivery.</h2>
            <p>
              Our work is supported by ISO 9000 processes and a commitment to disciplined
              operations.
            </p>
            <CheckList
              items={[
                "Documented operating procedures",
                "Skilled manpower and supervision",
                "Maintenance and inspection records",
                "Safety-led operations",
              ]}
            />
          </div>
          <div>
            <div className="eyebrow">Credentials</div>
            <h2>Experience backed by recognition.</h2>
            <p>
              Super Grade Electrical Contractor License from the Government of Karnataka. Accredited
              Energy Auditors through the Bureau of Energy Efficiency. ISO 14001 / OHSAS 18001
              credentials with Wipro.
            </p>
            <p>
              Contact our team to discuss documents relevant to your facility’s procurement and
              compliance requirements.
            </p>
          </div>
        </div>
      </section>
      <CTABand />
    </main>
  );
}
