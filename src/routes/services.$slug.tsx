import { createFileRoute, notFound } from "@tanstack/react-router";
import { services, pageHead, breadcrumbScript } from "@/lib/site-data";
import {
  PageHero,
  CheckList,
  ServiceCard,
  ProcessSection,
  FAQSection,
  CTABand,
} from "@/components/site-sections";
import { LeadForm } from "@/components/lead-form";
export const Route = createFileRoute("/services/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    const { icon, ...serializableService } = service;
    return serializableService;
  },
  head: ({ loaderData, params }) => ({
    ...pageHead(
      loaderData?.name ?? "Service unavailable",
      loaderData?.description ?? "Explore JTechno facility maintenance services.",
      `/services/${params.slug}`,
    ),
    scripts: loaderData
      ? [
          breadcrumbScript(loaderData.name, `/services/${params.slug}`),
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: loaderData.name,
              description: loaderData.description,
              provider: { "@type": "Organization", name: "JTechno Associates" },
              areaServed: "Karnataka",
            }),
          },
        ]
      : [],
  }),
  component: Service,
});
function Service() {
  const service = Route.useLoaderData();
  return (
    <main>
      <PageHero title={service.name} description={service.description} eyebrow="Our expertise" />
      <section className="section">
        <div className="container detail-grid">
          <div className="detail-main">
            <h2>Dependable operations, tailored to your site.</h2>
            <p>
              {service.description} Our teams combine practical engineering experience with
              process-led operations to support your facility’s requirements.
            </p>
            <h2>What’s included</h2>
            <CheckList items={service.includes} />
            <h2>Why it matters</h2>
            <CheckList
              items={[
                "A skilled, accountable service team",
                "Planned maintenance and documented processes",
                "Coordinated support for your facility operations",
              ]}
            />
            <h2>Equipment and operating scope</h2>
            <p>
              We review your installed equipment and operating requirements during the assessment.
              Coverage, maintenance intervals and escalation arrangements are agreed for your site.
            </p>
            <h2>A coordinated approach</h2>
            <p>
              For an IT park or commercial facility, we assess the relevant systems, prepare an O&M
              plan and coordinate skilled deployment. This is an illustrative approach, not a
              published client case study.
            </p>
          </div>
          <aside className="detail-aside">
            <h2>Get a quote for this service</h2>
            <LeadForm source={`service-${service.slug}`} service={service.name} />
          </aside>
        </div>
      </section>
      <ProcessSection />
      <section className="section section-dark">
        <div className="container">
          <h2 className="content-title">Connected expertise.</h2>
          <div className="service-grid">
            {services
              .filter((s) => s.slug !== service.slug)
              .slice(0, 3)
              .map((s, i) => (
                <ServiceCard key={s.slug} service={s} index={i} />
              ))}
          </div>
        </div>
      </section>
      <FAQSection />
      <CTABand />
    </main>
  );
}
