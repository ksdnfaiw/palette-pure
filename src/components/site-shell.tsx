import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  Mail,
  Menu,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { company, services } from "@/lib/site-data";
import { subscribeNewsletter } from "@/lib/submissions.functions";
import logo from "@/assets/jtechno-logo.png.asset.json";
const nav = [
  { to: "/" as const, label: "Home" },
  { to: "/about" as const, label: "About" },
  { to: "/services" as const, label: "Services" },
  { to: "/sectors" as const, label: "Sectors" },
  { to: "/clientele" as const, label: "Clientele" },
  { to: "/projects" as const, label: "Projects" },
  { to: "/careers" as const, label: "Careers" },
  { to: "/contact" as const, label: "Contact" },
];
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="JTechno Associates home">
      <img src={logo.url} alt="JTechno Associates logo" width={72} height={45} />
      <div>
        <div className="brand-name">
          <span>JTechno</span> Associates
        </div>
        <div className="brand-tagline">CONSISTENTLY RELIABLE</div>
      </div>
    </Link>
  );
}
export function SiteHeader() {
  return (
    <>
      <div className="utility">
        <div className="container">
          <span>
            <Phone />
            24×7 Emergency Support: <a href={company.tel}>{company.phone}</a>
          </span>
          <span>
            <Mail />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((n) =>
              n.label === "Services" ? (
                <div className="services-nav" key={n.to}>
                  <Link to={n.to} className="nav-link">
                    Services
                    <ChevronDown />
                  </Link>
                  <div className="mega-menu">
                    {services.map((s) => (
                      <Link to="/services/$slug" params={{ slug: s.slug }} key={s.slug}>
                        <s.icon />
                        <div>
                          <strong>{s.name}</strong>
                          <small>{s.short}</small>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  to={n.to}
                  key={n.to}
                  className="nav-link"
                  activeOptions={{ exact: n.to === "/" }}
                >
                  {n.label}
                </Link>
              ),
            )}
          </nav>
          <Button variant="brand" asChild className="header-cta">
            <Link to="/request-assessment">
              Request a Site Assessment
              <ArrowUpRight />
            </Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation"
                className="mobile-trigger"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle>JTechno Associates</SheetTitle>
              <SheetDescription>Consistently Reliable</SheetDescription>
              <nav aria-label="Mobile navigation" className="mobile-menu mt-6">
                {nav.map((n) => (
                  <SheetClose asChild key={n.to}>
                    <Link to={n.to}>{n.label}</Link>
                  </SheetClose>
                ))}
              </nav>
              <Button asChild variant="brand" size="lg" className="mt-8">
                <a href={company.tel}>
                  <Phone />
                  Call 24×7 Support
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
function Newsletter() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const send = useServerFn(subscribeNewsletter);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        setPending(true);
        try {
          await send({ data: { email: String(form.get("email") ?? ""), website: "" } });
          setStatus("You’re subscribed.");
        } catch {
          setStatus("Please enter a valid email and try again.");
        } finally {
          setPending(false);
        }
      }}
    >
      <div className="newsletter">
        <input
          type="email"
          name="email"
          aria-label="Newsletter email"
          placeholder="Your email for updates"
          required
        />
        <Button
          variant="ghost"
          size="icon"
          type="submit"
          aria-label="Subscribe to newsletter"
          disabled={pending}
        >
          <ArrowRight />
        </Button>
      </div>
      <div className="newsletter-status" role="status">
        {status}
      </div>
    </form>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>Keeping India’s critical infrastructure running, 24×7 since 1996.</p>
          </div>
          <div>
            <h3>Company</h3>
            <div className="footer-links">
              <Link to="/about">Our story</Link>
              <Link to="/clientele">Our clients</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/certifications">Certifications</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/insights">Insights</Link>
            </div>
          </div>
          <div>
            <h3>Our expertise</h3>
            <div className="footer-links">
              {services.slice(0, 6).map((s) => (
                <Link to="/services/$slug" params={{ slug: s.slug }} key={s.slug}>
                  {s.name}
                </Link>
              ))}
              <Link to="/sectors">Sectors we serve</Link>
            </div>
          </div>
          <div className="footer-contact">
            <h3>Let’s connect</h3>
            <p>{company.address}</p>
            <a href={company.tel}>{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <Newsletter />
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          JTECHNO
        </div>
        <div className="footer-bottom">
          <span>© 2026 JTechno Associates FMS Pvt Ltd. All rights reserved.</span>
          <span>Consistently Reliable. Since 1996.</span>
          <Link to="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
export function FloatingContact() {
  return (
    <>
      <a
        className="floating-whatsapp"
        href={company.whatsapp}
        aria-label="Chat with JTechno on WhatsApp"
        target="_blank"
        rel="noreferrer"
        title="Chat on WhatsApp"
      >
        <MessageCircle />
      </a>
      <div className="mobile-bottom-bar">
        <Button asChild variant="outline">
          <a href={company.tel}>
            <Phone />
            Call Now
          </a>
        </Button>
        <Button asChild variant="brand">
          <Link to="/request-assessment">
            Get Quote
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </>
  );
}
