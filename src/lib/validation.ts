import { z } from "zod";
import {
  experienceOptions,
  functionalDomainOptions,
  hiringRequirementOptions,
  positionCountOptions,
} from "@/content/company";

/**
 * Shared validation for every form. The same schemas run in the browser (for
 * instant feedback) and on the server (as the authority).
 */

const required = (label: string, max = 120) =>
  z
    .string({ error: `Enter your ${label.toLowerCase()}` })
    .trim()
    .min(1, `Enter your ${label.toLowerCase()}`)
    .max(max, `${label} must be ${max} characters or fewer`);

const optional = (max = 120) => z.string().trim().max(max).optional().or(z.literal(""));

export const emailField = z
  .string({ error: "Enter your email address" })
  .trim()
  .min(1, "Enter your email address")
  .max(160)
  .pipe(z.email("Enter a valid email address, like name@company.com"));

/** Accepts Indian and international numbers: 10 to 15 digits, optional +, spaces or dashes. */
export const phoneField = z
  .string({ error: "Enter your phone number" })
  .trim()
  .min(1, "Enter your phone number")
  .regex(/^\+?[\d\s()-]{10,20}$/, "Enter a valid phone number, like +91 98765 43210")
  .refine((v) => {
    const digits = v.replace(/\D/g, "").length;
    return digits >= 10 && digits <= 15;
  }, "Enter a valid phone number, like +91 98765 43210");

/** Anti-spam fields included with every submission. */
const antiSpam = {
  website: z.string().max(0).optional().or(z.literal("")), // honeypot, must stay empty
  startedAt: z.coerce.number().optional(),
  turnstileToken: z.string().optional(),
};

const pick = <T extends readonly string[]>(options: T, label: string) =>
  z.enum(options as unknown as [string, ...string[]], { error: `Choose ${label}` });

/* ---------------- Contact page and Employers page enquiries ---------------- */

export const contactSchema = z.object({
  formType: z.literal("contact"),
  fullName: required("Full name"),
  email: emailField,
  company: required("Company name", 160),
  phone: phoneField,
  designation: required("Designation"),
  industry: required("Industry"),
  requirement: pick(hiringRequirementOptions, "a hiring requirement"),
  positions: pick(positionCountOptions, "the number of positions"),
  message: optional(3000),
  ...antiSpam,
});

export const employerSchema = z.object({
  formType: z.literal("employer"),
  fullName: required("Full name"),
  company: required("Company name", 160),
  email: emailField,
  phone: phoneField,
  designation: required("Designation"),
  industry: required("Industry"),
  requirement: pick(hiringRequirementOptions, "a hiring requirement"),
  positions: pick(positionCountOptions, "the number of positions"),
  location: required("Preferred hiring location", 160),
  message: optional(3000),
  ...antiSpam,
});

export const enquirySchema = z.discriminatedUnion("formType", [contactSchema, employerSchema]);
export type EnquiryInput = z.infer<typeof enquirySchema>;

/* -------------------------- Candidate registration ------------------------- */

export const candidateSchema = z.object({
  fullName: required("Full name"),
  email: emailField,
  phone: phoneField,
  currentLocation: required("Current location"),
  experience: pick(experienceOptions, "your total experience"),
  designation: required("Current designation"),
  domain: pick(functionalDomainOptions, "a functional domain"),
  preferredLocation: required("Preferred location", 160),
  jobRef: optional(160),
  consent: z.literal("yes", { error: "Please confirm you agree before registering" }),
  ...antiSpam,
});
export type CandidateInput = z.infer<typeof candidateSchema>;

export const RESUME_MAX_BYTES = 4 * 1024 * 1024; // keeps requests under serverless body limits
export const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const RESUME_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

/** Client-side resume check. The server also verifies the file signature. */
export function checkResumeFile(file: File | null | undefined): string | null {
  if (!file || file.size === 0) return "Upload your resume as a PDF or Word file";
  const name = file.name.toLowerCase();
  if (!RESUME_EXTENSIONS.some((ext) => name.endsWith(ext)))
    return "Upload a PDF, DOC or DOCX file";
  if (file.size > RESUME_MAX_BYTES) return "Your resume must be 4 MB or smaller";
  return null;
}

/** Flatten Zod issues into { field: message } for form display. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
