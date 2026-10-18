import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, CTABand } from "@/components/site-sections";
import { articles, pageHead, breadcrumbScript } from "@/lib/site-data";
import engineers from "@/assets/engineers.jpg";
export const Route = createFileRoute("/insights/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const a = articles.find((a) => a.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData, params }) => ({
    ...pageHead(
      loaderData?.title ?? "Insight unavailable",
      loaderData?.intro ?? "JTechno Associates facility management insights.",
      `/insights/${params.slug}`,
    ),
    meta: [
      ...pageHead(
        loaderData?.title ?? "Insight unavailable",
        loaderData?.intro ?? "Facility management insights.",
        `/insights/${params.slug}`,
      ).meta.filter((m) => !("property" in m && m.property === "og:type")),
      { property: "og:type", content: "article" },
    ],
    scripts: loaderData
      ? [
          breadcrumbScript(loaderData.title, `/insights/${params.slug}`),
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: loaderData.title,
              description: loaderData.intro,
              author: { "@type": "Organization", name: "JTechno Associates" },
              publisher: { "@type": "Organization", name: "JTechno Associates" },
            }),
          },
        ]
      : [],
  }),
  component: Article,
});
function Article() {
  const a = Route.useLoaderData();
  return (
    <main>
      <PageHero title={a.title} description={a.intro} eyebrow={a.category} />
      <article className="section">
        <div className="container article-body">
          <img
            src={engineers}
            alt="Engineers reviewing electrical maintenance"
            className="article-cover"
            width={1024}
            height={1024}
            loading="lazy"
          />
          {a.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="sample-note">
            General editorial guidance. Your facility’s equipment and requirements should be
            assessed before agreeing a maintenance plan.
          </p>
        </div>
      </article>
      <CTABand />
    </main>
  );
}
