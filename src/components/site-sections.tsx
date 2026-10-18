import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Phone,
  MapPin,
  Mail,
  Compass,
  Crosshair,
  TrendingUp,
  Headset,
  Quote,
  Pause,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { LeadForm } from "./lead-form";
import { ClientLogo } from "./client-logo";
import {
  company,
  services,
  clients,
  stats,
  credentials,
  pillars,
  sectors,
  process,
  projects,
  faqs,
} from "@/lib/site-data";
import control from "@/assets/control-room.jpg";
import campus from "@/assets/campus.jpg";
import engineers from "@/assets/engineers.jpg";
export const images: Record<string, string> = { control, campus, engineers };
export function SectionHeading({
  eyebrow,
  title,
  children,
  description,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {description ? <p>{description}</p> : children}
    </div>
  );
}
export function AssessmentButton({ label = "Request a Site Assessment" }: { label?: string }) {
  return (
    <Button asChild variant="brand" size="lg">
      <Link to="/request-assessment">
        {label}
        <ArrowUpRight />
      </Link>
    </Button>
  );
}
export function ClientMarquee() {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <div className="trust-bar">
      <div className="container">
        <div className="trust-label">
          TRUSTED BY
          <br /> TEAMS AT
        </div>
        <div ref={track} className="client-track" aria-label="Our clients">
          <div className={`client-marquee-inner ${paused || !visible ? "marquee-paused" : ""}`}>
            {[0, 1].map((copy) => (
              <div
                className="client-marquee-group"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {clients.map((client) => (
                  <ClientLogo key={client} name={client} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="marquee-toggle"
          aria-label={paused ? "Resume client animation" : "Pause client animation"}
          title={paused ? "Resume client animation" : "Pause client animation"}
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </Button>
      </div>
    </div>
  );
}

export function CountUp({ value }: { value: number }) {
  const [number, setNumber] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function tick(now: number) {
          const progress = Math.min((now - start) / 1100, 1);
          setNumber(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{number}</span>;
}
export function StatsBand() {
  return (
    <section className="stats-band" aria-label="JTechno in numbers">
      <div className="container stats-grid">
        {stats.map((s) => (
          <div className="stats-cell" key={s.label}>
            <strong>
              <CountUp value={s.value} />
              <em>{s.suffix}</em>
            </strong>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function ServiceCard({
  service,
  index,
  light = false,
}: {
  service: (typeof services)[number];
  index: number;
  light?: boolean;
}) {
  const Icon = service.icon;
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className={`service-card ${light ? "service-card-light" : ""}`}
    >
      <div className="service-card-top">
        <span>({String(index + 1).padStart(2, "0")})</span>
        <Icon />
      </div>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <span className="text-link">
        Explore service <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}
export function HomeServices() {
  return (
    <section className="section section-dark">
      <div className="container">
        <SectionHeading
          eyebrow="Our expertise"
          title="Every system. One reliable partner."
          description="From critical power to everyday comfort, we keep your building’s essential systems performing."
        />
        <div className="service-grid">
          {services.slice(0, 6).map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
        <div className="services-foot">
          <p>Complete care, including RO plants, utility engineering and manpower supply.</p>
          <Link className="text-link" to="/services">
            View all services <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function WhyUs() {
  const icons = [Compass, Crosshair, TrendingUp, Headset];
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="The JTechno difference"
          title="Built on reliability. Driven by expertise."
        />
        <div className="pillar-grid">
          {pillars.map((p, i) => {
            const Icon = icons[i] ?? Compass;
            return (
              <div key={p.name}>
                <div className="pillar-icon">
                  <Icon size={23} strokeWidth={1.6} />
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function SectorTiles() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHeading eyebrow="Sectors we serve" title="Your industry. Our responsibility.">
          <Link to="/sectors" className="text-link">
            Explore sectors <ArrowUpRight size={15} />
          </Link>
        </SectionHeading>
        <div className="sector-grid">
          {sectors.map((s) => (
            <Link to="/sectors" hash={s.slug} className="sector-tile" key={s.slug}>
              <s.icon />
              <span>{s.name}</span>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProcessSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="How we work"
          title="A clear path to dependable operations."
          description="A considered approach, from the first site visit to continuous improvement."
        />
        <div className="process-grid">
          {process.map((p, i) => (
            <div className="process-item" key={p.name}>
              <span className="process-number">0{i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="project-card">
      <img
        src={images[project.image]}
        alt={
          project.image === "campus"
            ? "Modern commercial office campus"
            : "Facility electrical maintenance equipment"
        }
        width={640}
        height={470}
        loading="lazy"
      />
      <div className="project-tags">
        <span>{project.sector}</span>
        <span>Bengaluru · Illustrative</span>
      </div>
      <h3>{project.title}</h3>
      <span className="text-link">
        View project scenario <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}
export function ProjectCarousel() {
  const [start, setStart] = useState(0);
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Infrastructure in focus"
          title="Critical facilities. Considered solutions."
        >
          <div className="carousel-controls">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous projects"
              onClick={() => setStart((start + projects.length - 1) % projects.length)}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next projects"
              onClick={() => setStart((start + 1) % projects.length)}
            >
              <ArrowRight />
            </Button>
          </div>
        </SectionHeading>
        <div className="project-grid" aria-live="polite">
          {[0, 1, 2].map((offset) => {
            const p = projects[(start + offset) % projects.length];
            return p ? <ProjectCard key={p.slug} project={p} /> : null;
          })}
        </div>
        <p className="sample-note">
          Illustrative project scenarios. Verified client case studies will be added here.
        </p>
      </div>
    </section>
  );
}
export function CertificationsStrip() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Certifications & compliance"
          title="Standards that support your peace of mind."
        />
        <div className="cert-grid">
          {credentials.map((c) => (
            <div className="cert-card" key={c.name}>
              <BadgeCheck strokeWidth={1.5} />
              <div>
                <h3>{c.name}</h3>
                <p>{c.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function TestimonialSection() {
  return (
    <section className="section section-dark">
      <div className="container testimonial-layout">
        <div>
          <div className="eyebrow">Long-term partnerships</div>
          <h2>
            Trust earned.
            <br />
            Partnerships retained.
          </h2>
          <p className="mt-6">
            Customer retention and auto-renewals reflect our commitment to dependable service.
          </p>
          <Link to="/clientele" className="text-link mt-5">
            Meet our clients <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="testimonial-card">
          <Quote />
          <blockquote>
            Consistently reliable. It’s more than our tagline. It’s the standard we bring to every
            installation.
          </blockquote>
          <small>JTechno Associates · Our service commitment</small>
          <p className="sample-note">Client feedback: awaiting verified quotations.</p>
        </div>
      </div>
    </section>
  );
}
export function FAQSection({ items = faqs }: { items?: string[][] }) {
  return (
    <section className="section">
      <div className="container faq-grid">
        <div>
          <div className="eyebrow">Frequently asked questions</div>
          <h2>
            Good questions.
            <br />
            Clear answers.
          </h2>
          <p className="mt-5">Have something else in mind?</p>
          <Link to="/contact" className="text-link">
            Talk to our team <ArrowUpRight size={15} />
          </Link>
        </div>
        <Accordion type="single" collapsible>
          {items.map(([q, a], i) => (
            <AccordionItem value={String(i)} key={q}>
              <AccordionTrigger className="faq-row">{q}</AccordionTrigger>
              <AccordionContent className="faq-answer">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
export function CTABand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <div className="eyebrow">Let’s keep you running</div>
          <h2>Ready for zero-surprise uptime?</h2>
          <p>Start with a conversation. We’ll take it from there.</p>
        </div>
        <div className="cta-actions">
          <AssessmentButton />
          <a href={company.tel}>{company.phone}</a>
        </div>
      </div>
    </section>
  );
}
export function ContactDetails({ emergency = false }: { emergency?: boolean }) {
  return (
    <div className="contact-details">
      {[
        { icon: MapPin, title: "Visit our office", value: company.address },
        {
          icon: Phone,
          title: "Call our team · Operations 24×7",
          value: company.phone,
          href: company.tel,
        },
        { icon: Mail, title: "Email us", value: company.email, href: `mailto:${company.email}` },
      ].map((c) => (
        <div className="contact-item" key={c.title}>
          <c.icon />
          <div>
            <h3>{c.title}</h3>
            {c.href ? <a href={c.href}>{c.value}</a> : <p>{c.value}</p>}
          </div>
        </div>
      ))}
      {emergency && (
        <div className="emergency-card">
          <h3>24×7 Emergency Support</h3>
          <p>For urgent facility operations support.</p>
          <a href={company.tel}>{company.phone}</a>
        </div>
      )}
      <iframe
        title="JTechno office location in Victoria Layout, Bengaluru"
        className="map"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=Palmgrove%20Road%20Victoria%20Layout%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
      />
    </div>
  );
}
export function ContactSection({
  source = "home-contact",
  emergency = false,
}: {
  source?: string;
  emergency?: boolean;
}) {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let’s talk about your facility."
          description="Tell us what you need. Our team will help you find the right way forward."
        />
        <div className="contact-grid">
          <LeadForm source={source} />
          <ContactDetails emergency={emergency} />
        </div>
      </div>
    </section>
  );
}
export function PageHero({
  title,
  description,
  eyebrow = "Consistently reliable",
  image = control,
}: {
  title: string;
  description: string;
  eyebrow?: string;
  image?: string;
}) {
  return (
    <section className="page-hero">
      <img src={image} alt="" width={1920} height={1024} />
      <div className="container">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{eyebrow}</span>
        </div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="detail-list">
      {items.map((i) => (
        <li key={i}>
          <Check />
          {i}
        </li>
      ))}
    </ul>
  );
}
