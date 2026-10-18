import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteMotion({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const content = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const root = content.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 24px 0px" },
    );
    const prepare = () =>
      root
        .querySelectorAll(
          ".section-heading, .about-photo, .about-copy, .service-card, .pillar-grid > div, .process-item, .project-card, .cert-card, .sector-tile, .testimonial-layout > div, .faq-grid > div, .contact-grid > *, .two-col > *, .timeline > div, .sector-detail",
        )
        .forEach((element) => {
          if (element.classList.contains("scroll-reveal")) return;
          element.classList.add("scroll-reveal");
          const siblings = Array.from(element.parentElement?.children ?? []);
          element.setAttribute("data-reveal-order", String(Math.min(siblings.indexOf(element), 3)));
          if (preference.matches || element.getBoundingClientRect().top < window.innerHeight)
            element.classList.add("is-visible");
          else observer.observe(element);
        });
    prepare();
    const updates = new MutationObserver(prepare);
    updates.observe(root, { childList: true, subtree: true });
    const revealAll = () =>
      root
        .querySelectorAll(".scroll-reveal")
        .forEach((element) => element.classList.add("is-visible"));
    preference.addEventListener("change", revealAll);
    return () => {
      updates.disconnect();
      observer.disconnect();
      revealAll();
      preference.removeEventListener("change", revealAll);
    };
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current)
        progress.current.style.transform = `scaleX(${available > 0 ? window.scrollY / available : 0})`;
      setShowTop(window.scrollY > 900);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={progress} className="reading-progress" aria-hidden="true" />
      <div id="site-content" tabIndex={-1} ref={content} key={pathname} className="page-content">
        {children}
      </div>
      {showTop && (
        <Button
          variant="outline"
          size="icon"
          className="back-to-top"
          aria-label="Back to top"
          title="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
        >
          <ArrowUp />
        </Button>
      )}
    </>
  );
}
