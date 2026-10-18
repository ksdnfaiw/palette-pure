import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, Zap, Check, UserRound, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AssessmentButton,
  ClientMarquee,
  HomeServices,
  WhyUs,
  StatsBand,
  SectorTiles,
  ProcessSection,
  ProjectCarousel,
  CertificationsStrip,
  TestimonialSection,
  FAQSection,
  CTABand,
  ContactSection,
  CountUp,
} from "@/components/site-sections";
import { company, pageHead } from "@/lib/site-data";
import hero from "@/assets/control-room.jpg";
import engineers from "@/assets/engineers.jpg";
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead(
      "Facility Management Services Bengaluru",
      "Dependable 24×7 electrical and mechanical operations and maintenance for IT parks, data centers and commercial properties. Consistently Reliable since 1996.",
      "/",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Organization", "LocalBusiness"],
          name: company.name,
          legalName: company.legal,
          foundingDate: "1996",
          telephone: company.phone,
          email: company.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "1st Floor, Silver Palm, #03, Palmgrove Road, Victoria Layout",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            postalCode: "560047",
            addressCountry: "IN",
          },
          areaServed: "Karnataka",
        }),
      },
    ],
  }),
  component: Home,
});
function Home() {
  return (
    <main>
      <section className="home-hero">
        <img
          className="hero-image"
          src={hero}
          alt="Electrical engineers inspecting switchgear in a modern control room"
          width={1920}
          height={1024}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-label">
            <span />
            FACILITY MANAGEMENT SERVICES · BENGALURU · SINCE 1996
          </div>
          <h1 className="reveal">
            <span className="hero-company">JTechno Associates</span>POWER YOUR
            <br />
            BUILDINGS.
            <br />
            <span>
              WE KEEP THEM
              <br />
              RUNNING.
            </span>
          </h1>
          <p className="hero-copy">
            Dependable 24×7 electrical and mechanical operations & maintenance for IT parks, data
            centers and commercial properties. Backed by 850+ skilled professionals.
          </p>
          <div className="hero-actions">
            <AssessmentButton />
            <Button asChild variant="hero" size="lg">
              <a href={company.tel}>
                <Phone size={14} />
                Call 24×7 Support
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <div className="hero-aside">
            <Zap strokeWidth={1.5} />
            <p>
              Critical systems.
              <br />
              Seamless operations.
              <br />
              One accountable partner.
            </p>
            <div className="mini-label">Electrical infrastructure O&M</div>
          </div>
          <div className="hero-bottom">
            <div className="hero-stats">
              {[
                { n: 850, l: "Skilled professionals" },
                { n: 300, l: "Installations managed" },
                { n: 100, l: "Active clients" },
              ].map((s) => (
                <div className="hero-stat" key={s.l}>
                  <strong>
                    <CountUp value={s.n} />
                    <em>+</em>
                  </strong>
                  <p>{s.l}</p>
                </div>
              ))}
            </div>
            <a href="#our-story" className="hero-scroll">
              Explore what we do
              <ArrowDown />
            </a>
          </div>
        </div>
      </section>
      <ClientMarquee />
      <section className="section" id="our-story">
        <div className="container about-grid">
          <div className="about-photo">
            <img
              src={engineers}
              alt="Facility maintenance engineers inspecting electrical equipment"
              width={1024}
              height={1024}
              loading="lazy"
            />
            <div className="since-badge">
              <small>Reliable since</small>
              <strong>1996</strong>
            </div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">About JTechno Associates</div>
            <h2>
              Reliability is not a promise.
              <br />
              <span>It’s our operating standard.</span>
            </h2>
            <p>
              Since 1996, we’ve helped businesses keep their critical infrastructure running. We
              bring together deep engineering experience, skilled people and disciplined
              processes—so you can focus on what matters.
            </p>
            <div className="checks">
              {[
                "Partner-first approach",
                "Skilled, certified manpower",
                "Zero-compromise safety",
              ].map((t) => (
                <div className="check" key={t}>
                  <Check />
                  {t}
                </div>
              ))}
            </div>
            <Button asChild variant="brand" size="lg">
              <Link to="/about">
                Know Our Story
                <ArrowUpRight />
              </Link>
            </Button>
            <div className="leader-mini">
              <div className="leader-icon">
                <UserRound size={19} />
              </div>
              <div>
                <strong>N J Jacob · Managing Director</strong>
                <p>50+ years in electrical systems & facility management</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <HomeServices />
      <WhyUs />
      <StatsBand />
      <SectorTiles />
      <ProcessSection />
      <ProjectCarousel />
      <CertificationsStrip />
      <TestimonialSection />
      <FAQSection />
      <CTABand />
      <ContactSection />
    </main>
  );
}
