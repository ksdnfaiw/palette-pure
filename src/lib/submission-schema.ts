import { z } from "zod";
const name = z.string().trim().min(2, "Please enter your full name.").max(100);
const email = z.string().trim().email("Enter a valid email address.").max(254);
const phone = z
  .string()
  .trim()
  .regex(/^[+\d\s()-]{8,20}$/, "Enter a valid phone number.");
export const leadSchema = z.object({
  full_name: name,
  company: z.string().trim().min(2, "Enter your company.").max(150),
  email,
  phone,
  facility_type: z.string().min(1, "Choose a facility type.").max(100),
  service_needed: z.string().min(1, "Choose a service.").max(100),
  built_up_area: z.string().max(100).optional(),
  message: z.string().trim().min(5, "Tell us a little about your facility.").max(3000),
  source: z.string().max(100),
  website: z.string().max(0, "Unable to submit this request."),
});
export type LeadValues = z.infer<typeof leadSchema>;
export const careerSchema = z.object({
  full_name: name,
  email,
  phone,
  role: z.string().min(1).max(100),
  message: z.string().trim().min(5).max(3000),
  website: z.string().max(0),
  resume_name: z.string().max(200).optional(),
  resume_base64: z.string().max(7000000).optional(),
});
export const newsletterSchema = z.object({ email, website: z.string().max(0) });
