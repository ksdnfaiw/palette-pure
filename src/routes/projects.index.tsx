import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero, ProjectCard, CTABand } from "@/components/site-sections";
import { projects, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/projects/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Project Scenarios",
      "Explore illustrative facility management scenarios for data centers, IT parks, commercial properties and townships.",
      "/projects",
    ),
  component: Projects,
});
function Projects() {
  const [filter, setFilter] = useState("All sectors");
  return (
    <main>
      <PageHero
        title="Critical facilities. Considered solutions."
        description="Explore how a coordinated maintenance approach can support different facility requirements."
        eyebrow="Project scenarios"
      />
      <section className="section">
        <div className="container">
          <div className="filters">
            {["All sectors", "Data Centers", "IT Parks", "Commercial", "Integrated Townships"].map(
              (f) => (
                <Button
                  key={f}
                  variant="outline"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </Button>
              ),
            )}
          </div>
          <div className="project-grid">
            {projects
              .filter((p) => filter === "All sectors" || p.sector === filter)
              .map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
          </div>
          <p className="sample-note">
            These scenarios are illustrative, not completed client case studies. Verified project
            details and outcomes are awaiting company approval.
          </p>
        </div>
      </section>
      <CTABand />
    </main>
  );
}
