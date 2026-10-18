import { describe, expect, it } from "vitest";
import { getRouter } from "@/router";
import { publicSitemapEntries } from "@/lib/sitemap-content";
import { SITEMAP_ORIGIN, sitemapXML } from "@/lib/sitemap";
import { pageHead } from "@/lib/site-data";

describe("Public sitemap", () => {
  it("uses the selected public domain for each page canonical", () => {
    expect(pageHead("Contact", "Contact our team", "/contact").links[0]?.href).toBe(
      "https://technoassociates.in/contact",
    );
  });
  it("uses the owner-selected technoassociates.in domain", () => {
    expect(SITEMAP_ORIGIN).toBe("https://technoassociates.in");
    expect(sitemapXML(SITEMAP_ORIGIN, [{ path: "/contact" }])).toContain(
      "<loc>https://technoassociates.in/contact</loc>",
    );
  });
  it("discovers all 27 public pages without layout duplicates or endpoints", () => {
    const paths = publicSitemapEntries(getRouter()).map((entry) => entry.path);
    expect(paths).toHaveLength(27);
    expect(new Set(paths).size).toBe(27);
    expect(paths).toEqual(
      expect.arrayContaining([
        "/",
        "/services",
        "/projects",
        "/insights",
        "/privacy",
        "/contact",
        "/services/electrical-substations",
        "/projects/township-utility-operations",
        "/insights/backup-power-readiness",
      ]),
    );
    expect(paths).not.toContain("/sitemap.xml");
    expect(paths.some((path) => path.includes("$") || path.startsWith("/api/"))).toBe(false);
  });
  it("omits unsubstantiated modification dates", () => {
    expect(sitemapXML(SITEMAP_ORIGIN, publicSitemapEntries(getRouter()))).not.toContain(
      "<lastmod>",
    );
  });
  it("rejects external paths and removes duplicates", () => {
    expect(() => sitemapXML(SITEMAP_ORIGIN, [{ path: "//other.example/" }])).toThrow(
      "Invalid sitemap path",
    );
    expect(sitemapXML(SITEMAP_ORIGIN, [{ path: "/" }, { path: "/" }]).match(/<loc>/g)).toHaveLength(
      1,
    );
  });
});
