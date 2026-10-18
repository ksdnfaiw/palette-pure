import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Upload, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { careerSchema } from "@/lib/submission-schema";
import { submitCareer } from "@/lib/submissions.functions";
import { roles } from "@/lib/site-data";
export function CareerForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const send = useServerFn(submitCareer);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof careerSchema>>({
    resolver: zodResolver(careerSchema),
    defaultValues: { website: "" },
  });
  if (sent)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 />
        <h3>Application received.</h3>
        <p>Thank you for your interest in JTechno Associates. Our team will review your details.</p>
      </div>
    );
  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (values) => {
        setError("");
        try {
          if (file) {
            if (file.size > 5000000 || !file.name.toLowerCase().endsWith(".pdf"))
              throw new Error("Please attach a PDF under 5 MB.");
            const base64 = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
              reader.onerror = () => reject(new Error("Unable to read your resume."));
              reader.readAsDataURL(file);
            });
            values.resume_name = file.name;
            values.resume_base64 = base64;
          }
          await send({ data: values });
          setSent(true);
        } catch (e) {
          setError(e instanceof Error ? e.message : "Unable to save your application.");
        }
      })}
    >
      <div className="form-grid">
        {(
          [
            { key: "full_name", label: "Full name", type: "text" },
            { key: "email", label: "Email", type: "email" },
            { key: "phone", label: "Phone", type: "tel" },
          ] as const
        ).map((f) => (
          <div className="form-field" key={f.key}>
            <label htmlFor={`career-${f.key}`}>{f.label} *</label>
            <input
              id={`career-${f.key}`}
              type={f.type}
              {...register(f.key)}
              aria-invalid={!!errors[f.key]}
            />
            {errors[f.key] && <p className="error">{errors[f.key]?.message}</p>}
          </div>
        ))}
        <div className="form-field">
          <label htmlFor="career-role">Role *</label>
          <select id="career-role" {...register("role")}>
            <option value="">Choose a role</option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          {errors.role && <p className="error">Choose a role.</p>}
        </div>
        <div className="form-field full-field">
          <label htmlFor="career-resume">Resume · PDF, up to 5 MB (optional)</label>
          <input
            id="career-resume"
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </div>
        <div className="form-field full-field">
          <label htmlFor="career-message">Your experience and interest *</label>
          <textarea id="career-message" {...register("message")} />
          {errors.message && <p className="error">Please tell us about your experience.</p>}
        </div>
      </div>
      <input type="hidden" {...register("website")} />
      <div className="form-bottom">
        <Button type="submit" variant="brand" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Submit application"}
          {file ? <Upload /> : <ArrowUpRight />}
        </Button>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
