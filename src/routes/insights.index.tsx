import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, images, CTABand } from "@/components/site-sections";
import { articles, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/insights/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Facility Management Insights",
      "Practical perspectives on electrical maintenance, backup power readiness and building management systems from JTechno Associates.",
      "/insights",
    ),
  component: Insights,
});
function Insights() {
  return (
    <main>
      <PageHero
        title="Experience, shared."
        description="Practical perspectives on the systems, people and processes behind dependable facilities."
        eyebrow="Insights"
      />
      <section className="section">
        <div className="container project-grid">
          {articles.map((a, i) => (
            <Link
              to="/insights/$slug"
              params={{ slug: a.slug }}
              className="project-card"
              key={a.slug}
            >
              <img
                src={images[["engineers", "control", "campus"][i] ?? "control"]}
                alt="Facility engineering and infrastructure"
                width={640}
                height={470}
                loading="lazy"
              />
              <div className="project-tags">{a.category}</div>
              <h2 className="text-xl mt-3">{a.title}</h2>
              <p className="mt-3 text-xs">{a.intro}</p>
              <span className="text-link">
                Read insight
                <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CTABand />
    </main>
  );
}
