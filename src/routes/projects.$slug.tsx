import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, CheckList, CTABand, images } from "@/components/site-sections";
import { projects, pageHead } from "@/lib/site-data";
import campus from "@/assets/campus.jpg";
export const Route = createFileRoute("/projects/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const p = projects.find((p) => p.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData, params }) =>
    pageHead(
      loaderData?.title ?? "Project unavailable",
      "Illustrative facility management scenario. Actual project details and verified outcomes are awaiting approval.",
      `/projects/${params.slug}`,
    ),
  component: Project,
});
function Project() {
  const p = Route.useLoaderData();
  return (
    <main>
      <PageHero
        title={p.title}
        description={`${p.sector} · Bengaluru · Illustrative project scenario`}
        eyebrow="Project scenario"
        image={images[p.image] ?? campus}
      />
      <section className="section">
        <div className="container article-body">
          <p className="sample-note">
            This is sample content describing an approach, not a claim about a completed assignment.
          </p>
          <h2>The challenge</h2>
          <p>
            A facility requires coordinated care for electrical and mechanical systems, with
            dependable operating coverage and clear accountability.
          </p>
          <h2>The approach</h2>
          <p>
            Begin with a site audit, agree a tailored O&M plan, deploy skilled manpower and review
            operating performance. Maintenance activities are documented and coordinated around the
            installed equipment.
          </p>
          <h2>Proposed scope</h2>
          <CheckList
            items={[
              "Site-specific equipment and risk review",
              "Electrical and mechanical maintenance planning",
              "Skilled staff deployment",
              "Documented inspections and shift handovers",
              "Regular operational review",
            ]}
          />
          <h2>Outcomes and verification</h2>
          <p>
            Verified results, performance metrics and client approval are required before publishing
            a real case study. No performance or savings figures are claimed for this illustrative
            scenario.
          </p>
        </div>
      </section>
      <CTABand />
    </main>
  );
}
