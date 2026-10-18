import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { leadSchema, type LeadValues } from "@/lib/submission-schema";
import { submitLead } from "@/lib/submissions.functions";
import { sectors, services } from "@/lib/site-data";
export function LeadForm({
  source = "website",
  service = "",
}: {
  source?: string;
  service?: string;
}) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const send = useServerFn(submitLead);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { source, service_needed: service, website: "", built_up_area: "" },
  });
  async function onSubmit(values: LeadValues) {
    setError("");
    try {
      await send({ data: values });
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to submit. Please try again.");
    }
  }
  if (sent)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 />
        <h3>Thank you for reaching out.</h3>
        <p>Your request has been received. We respond within 1 business day.</p>
      </div>
    );
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        {(
          [
            { name: "full_name", label: "Full name", placeholder: "Your full name", type: "text" },
            { name: "company", label: "Company", placeholder: "Company name", type: "text" },
            { name: "email", label: "Work email", placeholder: "you@company.com", type: "email" },
            { name: "phone", label: "Phone", placeholder: "+91", type: "tel" },
          ] as const
        ).map((f) => (
          <div className="form-field" key={f.name}>
            <label htmlFor={`${source}-${f.name}`}>{f.label} *</label>
            <input
              id={`${source}-${f.name}`}
              type={f.type}
              placeholder={f.placeholder}
              {...register(f.name)}
              aria-invalid={!!errors[f.name]}
              aria-describedby={errors[f.name] ? `${source}-${f.name}-error` : undefined}
            />
            {errors[f.name] && (
              <p className="error" id={`${source}-${f.name}-error`}>
                {errors[f.name]?.message}
              </p>
            )}
          </div>
        ))}
        <div className="form-field">
          <label htmlFor={`${source}-facility`}>Facility type *</label>
          <select
            id={`${source}-facility`}
            {...register("facility_type")}
            aria-invalid={!!errors.facility_type}
          >
            <option value="">Select facility type</option>
            {sectors.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </select>
          {errors.facility_type && <p className="error">{errors.facility_type.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor={`${source}-service`}>Service needed *</label>
          <select
            id={`${source}-service`}
            {...register("service_needed")}
            aria-invalid={!!errors.service_needed}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Integrated Facility Management</option>
          </select>
          {errors.service_needed && <p className="error">{errors.service_needed.message}</p>}
        </div>
        <div className="form-field full-field">
          <label htmlFor={`${source}-area`}>Approx. built-up area (optional)</label>
          <input
            id={`${source}-area`}
            placeholder="e.g. 50,000 sq. ft."
            {...register("built_up_area")}
          />
        </div>
        <div className="form-field full-field">
          <label htmlFor={`${source}-message`}>Tell us about your facility *</label>
          <textarea
            id={`${source}-message`}
            placeholder="Your requirements, location or anything we should know…"
            {...register("message")}
            aria-invalid={!!errors.message}
          />
          {errors.message && <p className="error">{errors.message.message}</p>}
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <input
          aria-label="Leave this field blank"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      <div className="form-bottom">
        <Button variant="brand" size="lg" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <LoaderCircle className="animate-spin" /> : null}
          {isSubmitting ? "Sending…" : "Request a Site Assessment"}
          <ArrowUpRight />
        </Button>
        <p>We respond within 1 business day. No spam.</p>
      </div>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
    </form>
  );
}
