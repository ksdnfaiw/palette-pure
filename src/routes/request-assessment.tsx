import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ContactDetails, CheckList, StatsBand } from "@/components/site-sections";
import { LeadForm } from "@/components/lead-form";
import { pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/request-assessment")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Request a Site Assessment",
      "Request a site assessment for electrical and mechanical facility operations in Bengaluru with JTechno Associates.",
      "/request-assessment",
    ),
  component: Assessment,
});
function Assessment() {
  return (
    <main>
      <PageHero
        title="A more reliable facility starts here."
        description="Request a site assessment. Let’s understand your equipment, operating needs and maintenance priorities."
        eyebrow="Request a site assessment"
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2 className="content-title">Tell us about your facility.</h2>
            <LeadForm source="assessment" />
          </div>
          <div>
            <div className="eyebrow">What comes next</div>
            <CheckList
              items={[
                "Our team reviews your requirements",
                "We discuss your site and operating priorities",
                "We agree an assessment and appropriate service scope",
              ]}
            />
            <div className="mt-9">
              <ContactDetails />
            </div>
          </div>
        </div>
      </section>
      <StatsBand />
    </main>
  );
}
