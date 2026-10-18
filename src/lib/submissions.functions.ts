import { createServerFn } from "@tanstack/react-start";
import { leadSchema, careerSchema, newsletterSchema } from "./submission-schema";
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator(leadSchema)
  .handler(async ({ data }) => {
    const { website, ...lead } = data;
    if (website) throw new Error("Unable to submit this request.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("leads")
      .insert({ ...lead, built_up_area: lead.built_up_area ?? null });
    if (error) throw new Error("Your request could not be saved. Please call us or try again.");
    return { success: true };
  });
export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator(newsletterSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("newsletter_subscriptions")
      .upsert({ email: data.email }, { onConflict: "email" });
    if (error) throw new Error("Unable to save your subscription. Please try again.");
    return { success: true };
  });
export const submitCareer = createServerFn({ method: "POST" })
  .inputValidator(careerSchema)
  .handler(async ({ data }) => {
    const { website, resume_base64, resume_name, ...application } = data;
    if (website) throw new Error("Unable to submit this application.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let path: string | null = null;
    if (resume_base64 && resume_name) {
      if (!resume_name.toLowerCase().endsWith(".pdf"))
        throw new Error("Please attach a PDF resume.");
      const bytes = Uint8Array.from(atob(resume_base64), (c) => c.charCodeAt(0));
      if (bytes.length > 5000000 || new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-")
        throw new Error("Please attach a valid PDF under 5 MB.");
      path = `${crypto.randomUUID()}.pdf`;
      const { error } = await supabaseAdmin.storage
        .from("career-resumes")
        .upload(path, bytes, { contentType: "application/pdf" });
      if (error) throw new Error("Your resume could not be saved. Please try again.");
    }
    const { error } = await supabaseAdmin
      .from("career_applications")
      .insert({ ...application, resume_path: path });
    if (error) {
      if (path) await supabaseAdmin.storage.from("career-resumes").remove([path]);
      throw new Error("Your application could not be saved. Please try again.");
    }
    return { success: true };
  });
