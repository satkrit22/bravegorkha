import { z } from "zod";
import { employerFormCategories, jobTitles } from "./jobs";

const phone = z
  .string({ required_error: "Phone number is required" })
  .trim()
  .min(7, "Enter a valid phone number")
  .max(24, "Enter a valid phone number")
  .regex(/^[+()\d\s-]+$/, "Use digits, spaces, + and - only");

const text = (min: number, max: number, label: string) =>
  z
    .string({ required_error: `${label} is required` })
    .trim()
    .min(min, `${label} is required`)
    .max(max, `${label} is too long`);

const guard = {
  website: z.string().max(0).optional(), // honeypot, must stay empty
  startedAt: z.coerce.number().optional(), // time trap
  turnstileToken: z.string().optional(),
};

export const contactSchema = z.object({
  name: text(2, 100, "Name"),
  email: z.string({ required_error: "Email is required" }).trim().email("Enter a valid email address").max(160),
  phone,
  subject: text(2, 140, "Subject"),
  message: text(10, 3000, "Message"),
  category: z.string().max(80).optional(),
  ...guard,
});

export const employerSchema = z.object({
  companyName: text(2, 140, "Company name"),
  contactPerson: text(2, 100, "Contact person"),
  email: z.string({ required_error: "Email is required" }).trim().email("Enter a valid email address").max(160),
  phone,
  category: z.enum(employerFormCategories as [string, ...string[]], {
    errorMap: () => ({ message: "Choose a job category" }),
  }),
  workers: z.preprocess((v) => (v === "" || v == null ? undefined : Number(v)), z.number({ required_error: "Enter the number of workers", invalid_type_error: "Enter a valid number" }).int("Enter a whole number").min(1, "Enter at least 1").max(10000, "Enter a realistic number")),
  requirements: z.string().trim().max(3000).optional(),
  ...guard,
});

export const applySchema = z.object({
  fullName: text(2, 120, "Full name"),
  dob: z
    .string({ required_error: "Date of birth is required" })
    .min(1, "Date of birth is required")
    .refine((v) => {
      const d = new Date(v);
      if (Number.isNaN(d.getTime())) return false;
      const age = (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
      return age >= 18 && age <= 70;
    }, "Applicants must be between 18 and 70 years old"),
  gender: z.string().max(30).optional(),
  phone,
  email: z.string({ required_error: "Email is required" }).trim().email("Enter a valid email address").max(160),
  address: text(5, 300, "Address"),
  category: z.enum(jobTitles as [string, ...string[]], {
    errorMap: () => ({ message: "Choose a job category" }),
  }),
  experience: text(2, 3000, "Work experience"),
  skills: text(2, 2000, "Relevant skills"),
  message: z.string().trim().max(3000).optional(),
  consent: z.literal("on", { errorMap: () => ({ message: "You must accept the privacy notice" }) }),
  ...guard,
});

export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
export const CV_EXTENSIONS = ["pdf", "doc", "docx"];

export type FieldErrors = Record<string, string>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0]?.toString() ?? "form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
