import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site-sections";
import { company, pageHead } from "@/lib/site-data";
export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Privacy Policy",
      "How JTechno Associates handles website enquiries, career applications and newsletter subscriptions.",
      "/privacy",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <main>
      <PageHero
        title="Privacy policy"
        description="Information about the personal details you share through this website."
        eyebrow="Privacy"
      />
      <section className="section">
        <div className="container article-body">
          <h2>Information you provide</h2>
          <p>
            When you request a site assessment or contact us, we collect the name, company, email,
            phone, facility details and message you submit. Career applications may include a resume
            and details of your experience. Newsletter subscriptions collect your email address.
          </p>
          <h2>How information is used</h2>
          <p>
            This information is stored to review and respond to enquiries, assess applications and
            manage requested newsletter subscriptions. Access is restricted; submissions are not
            publicly visible.
          </p>
          <h2>Third-party services</h2>
          <p>
            This website uses hosted storage, Google Maps, externally hosted fonts and links to
            WhatsApp. Those providers may process information under their own privacy policies when
            you use their services.
          </p>
          <h2>Your requests</h2>
          <p>
            To ask about your submitted information, request a correction, deletion or unsubscribe,
            contact{" "}
            <a href={`mailto:${company.email}`} className="text-link">
              {company.email}
            </a>
            .
          </p>
          <h2>Contact</h2>
          <p>
            {company.legal}
            <br />
            {company.address}
            <br />
            {company.phone}
          </p>
          <p className="sample-note">
            This notice describes the website’s current data collection. Company-specific retention
            and legal requirements should be reviewed before launch.
          </p>
        </div>
      </section>
    </main>
  );
}
