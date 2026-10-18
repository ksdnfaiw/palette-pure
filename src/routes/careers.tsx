import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { PageHero, CheckList } from "@/components/site-sections";
import { CareerForm } from "@/components/career-form";
import { roles, pageHead } from "@/lib/site-data";
import engineers from "@/assets/engineers.jpg";
export const Route = createFileRoute("/careers")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Careers",
      "Explore electrical, maintenance, BMS, HVAC and administration career opportunities with JTechno Associates in Bengaluru.",
      "/careers",
    ),
  component: Careers,
});
function Careers() {
  return (
    <main>
      <PageHero
        title="Keep things running. Build your future."
        description="Join a team where practical skill, safety and accountability make a difference every day."
        eyebrow="Careers at JTechno"
        image={engineers}
      />
      <section className="section">
        <div className="container two-col">
          <div>
            <div className="eyebrow">Our people</div>
            <h2>Skilled people. Meaningful responsibility.</h2>
            <p>
              Our 850 staff members are at the heart of reliable facility operations. We value
              safety, teamwork and continuous improvement.
            </p>
            <CheckList
              items={[
                "A process-led working environment",
                "Exposure to electrical and mechanical infrastructure",
                "A team focused on safety and accountability",
                "Long-standing facility maintenance experience",
              ]}
            />
          </div>
          <div>
            <div className="eyebrow">Roles of interest</div>
            <h2>Find your area of expertise.</h2>
            <p>
              Express interest in the roles below. Current vacancies and deployment requirements are
              confirmed by our team.
            </p>
            <Accordion type="single" collapsible>
              {roles.map((r) => (
                <AccordionItem value={r} key={r}>
                  <AccordionTrigger className="role-row">
                    <h3>{r}</h3>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>
                      Support facility operations with relevant skills, a safety-first mindset and
                      disciplined working practices. Tell us about your experience in your
                      application.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container contact-grid">
          <div>
            <div className="eyebrow">Apply to join us</div>
            <h2 className="content-title">Your next chapter starts here.</h2>
            <CareerForm />
          </div>
          <div>
            <h2 className="content-title">Consistently reliable, together.</h2>
            <p>
              Share your experience, preferred role and contact details. We will review your
              application against our requirements.
            </p>
            <img
              className="article-cover mt-7"
              src={engineers}
              alt="Electrical maintenance team reviewing switchgear"
              width={1024}
              height={1024}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
