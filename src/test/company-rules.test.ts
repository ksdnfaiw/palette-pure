import { describe, expect, it } from "vitest";
import { company, stats, clients } from "@/lib/site-data";
import { leadSchema, careerSchema } from "@/lib/submission-schema";
describe("Approved company facts", () => {
  it("uses the approved support number", () => expect(company.tel).toBe("tel:+917338694982"));
  it("uses the approved enquiry email", () =>
    expect(company.email).toBe("fm.technoassociates@gmail.com"));
  it("preserves the approved staff count", () => expect(stats[0]?.value).toBe(850));
  it("preserves the approved installation count", () => expect(stats[1]?.value).toBe(300));
  it("preserves the approved client count", () => expect(stats[2]?.value).toBe(100));
  it("preserves the founding year", () => expect(stats[3]?.value).toBe(1996));
  it("lists only the approved ten clients", () =>
    expect(clients).toEqual([
      "E&Y",
      "Wipro",
      "Dell",
      "DXC",
      "Reliance Retail",
      "EMC",
      "CBRE",
      "Knight Frank",
      "JLL",
      "Karnataka Bank",
    ]));
});
const lead = {
  full_name: "Test Contact",
  company: "Test Facility",
  email: "test@example.com",
  phone: "+91 98765 43210",
  facility_type: "IT Parks",
  service_needed: "DG Systems",
  message: "Please assess our facility.",
  source: "test",
  website: "",
};
describe("Submission validation", () => {
  it("accepts an optional built-up area", () =>
    expect(leadSchema.safeParse(lead).success).toBe(true));
  it("rejects an invalid work email", () =>
    expect(leadSchema.safeParse({ ...lead, email: "bad" }).success).toBe(false));
  it("requires a facility type", () =>
    expect(leadSchema.safeParse({ ...lead, facility_type: "" }).success).toBe(false));
  it("rejects honeypot submissions", () =>
    expect(leadSchema.safeParse({ ...lead, website: "spam" }).success).toBe(false));
  it("requires a career role", () =>
    expect(
      careerSchema.safeParse({
        full_name: "Test Applicant",
        email: "test@example.com",
        phone: "9876543210",
        role: "",
        message: "Electrical experience",
        website: "",
      }).success,
    ).toBe(false));
});
