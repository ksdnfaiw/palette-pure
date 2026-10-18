import { createFileRoute } from "@tanstack/react-router";
import {
  PageHero,
  WhyUs,
  StatsBand,
  CertificationsStrip,
  CTABand,
} from "@/components/site-sections";
import { pageHead } from "@/lib/site-data";
import engineers from "@/assets/engineers.jpg";
export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Our Story",
      "JTechno Associates: dependable facility operations since 1996, led by N J Jacob and backed by 850 staff members.",
      "/about",
    ),
  component: About,
});
function About() {
  return (
    <main>
      <PageHero
        title="Reliability, built over decades."
        description="JTechno Associates combines engineering experience, skilled manpower and disciplined maintenance to keep critical infrastructure running."
        eyebrow="About us"
      />
      <section className="section">
        <div className="container about-grid">
          <div className="about-photo">
            <img
              src={engineers}
              alt="Engineers reviewing facility maintenance"
              width={1024}
              height={1024}
              loading="lazy"
            />
          </div>
          <div className="about-copy">
            <div className="eyebrow">Our story</div>
            <h2>
              Consistently reliable.
              <br />
              <span>Since 1996.</span>
            </h2>
            <p>
              From electrical infrastructure to integrated building systems, our work is grounded in
              one purpose: dependable operations for the people and businesses that rely on them.
            </p>
            <p>
              Today, our teams support 300 installations and 100 active clients, with 850 staff
              members delivering services mainly across Karnataka.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <h2 className="content-title">A foundation built to last.</h2>
          <div className="timeline">
            {[
              ["1996", "Founded", "The start of our commitment to reliable maintenance."],
              ["300", "Installations managed", "Engineering support across critical facilities."],
              ["850", "Staff members", "Skilled people at the heart of service."],
              ["100", "Active clients", "Long-term, accountable partnerships."],
            ].map(([n, t, d]) => (
              <div key={n}>
                <strong>{n}</strong>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div>
            <div className="eyebrow">Our vision</div>
            <h2>Dependability, without compromise.</h2>
            <p>
              To be the most dependable and preferred electrical and mechanical infrastructure
              operations and maintenance organization in India.
            </p>
          </div>
          <div>
            <div className="eyebrow">Our mission</div>
            <h2>People. Process. Performance.</h2>
            <p>
              Deliver best-in-class maintenance services through skilled manpower and the highest
              standards of process.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="container two-col">
          <div>
            <div className="eyebrow">Leadership</div>
            <h2>N J Jacob</h2>
            <p>Managing Director</p>
            <p>
              50+ years of experience in electrical systems and facility management services guide
              our approach to dependable maintenance.
            </p>
          </div>
          <div>
            <div className="eyebrow">Partnerships that last</div>
            <h2>Retention speaks louder than promises.</h2>
            <p>
              Customer retention and auto-renewals are core proof points of our commitment.
              Reliability, safety, accountability and continuous improvement shape how we work.
            </p>
          </div>
        </div>
      </section>
      <WhyUs />
      <StatsBand />
      <CertificationsStrip />
      <CTABand />
    </main>
  );
}
