"use client";

import Link from "next/link";
import { useState } from "react";
import { FileText, Upload } from "lucide-react";
import { jobTitles } from "@/lib/jobs";
import { CV_MAX_BYTES } from "@/lib/validation";
import { Field, FormMessage, Honeypot, SelectField, SubmitButton, TextArea, TextField, Turnstile } from "./ui";
import { useSubmit } from "./useSubmit";

export function ApplyForm() {
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");
  const { status, message, errors, submit } = useSubmit({
    endpoint: "/api/apply",
    multipart: true,
    onSuccess: () => setFileName(""),
  });

  const maxDob = new Date(Date.now() - 18 * 365.25 * 864e5).toISOString().slice(0, 10);

  return (
    <form id="apply-form" onSubmit={submit} className="relative space-y-5" aria-label="Job application">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full name" name="fullName" required autoComplete="name" error={errors.fullName} />
        <TextField label="Date of birth" name="dob" type="date" required max={maxDob} error={errors.dob} />
        <SelectField
          label="Gender"
          name="gender"
          options={["Male", "Female", "Prefer not to say"]}
          placeholder="Select (optional)"
          error={errors.gender}
        />
        <TextField label="Phone number" name="phone" type="tel" inputMode="tel" required autoComplete="tel" error={errors.phone} hint="Include country code, e.g. +977" />
        <TextField label="Email" name="email" type="email" inputMode="email" required autoComplete="email" error={errors.email} />
        <SelectField label="Preferred job category" name="category" options={jobTitles} required error={errors.category} />
      </div>
      <TextField label="Address" name="address" required autoComplete="street-address" error={errors.address} />
      <TextArea label="Work experience" name="experience" required rows={4} error={errors.experience} hint="Roles, employers and number of years. Write “none” if you are new to the field." />
      <TextArea label="Relevant skills" name="skills" required rows={3} error={errors.skills} />

      <Field label="CV upload" name="cv" required error={errors.cv || fileError} hint="PDF, DOC or DOCX. Maximum 5 MB.">
        {({ id, describedBy, invalid }) => (
          <label
            htmlFor={id}
            className={`flex cursor-pointer items-center gap-3 rounded-lg border border-dashed px-4 py-4 transition hover:border-royal hover:bg-mist focus-within:ring-2 focus-within:ring-royal/25 ${
              invalid ? "border-red-600" : "border-navy/30"
            }`}
          >
            {fileName ? <FileText className="h-5 w-5 text-royal" aria-hidden /> : <Upload className="h-5 w-5 text-royal" aria-hidden />}
            <span className="min-w-0 flex-1 truncate text-sm text-ink/80">{fileName || "Choose your CV file"}</span>
            <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">Browse</span>
            <input
              id={id}
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              required
              aria-invalid={invalid}
              aria-describedby={describedBy}
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setFileError("");
                if (!f) return setFileName("");
                if (f.size > CV_MAX_BYTES) {
                  setFileError("CV must be 5 MB or smaller");
                  e.target.value = "";
                  return setFileName("");
                }
                setFileName(f.name);
              }}
            />
          </label>
        )}
      </Field>

      <TextArea label="Additional message" name="message" rows={3} error={errors.message} />

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink/80">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={Boolean(errors.consent)}
            className="mt-1 h-4 w-4 shrink-0 accent-royal"
          />
          <span>
            I agree that Brave Gorkha Manpower Services Pvt. Ltd. may store and use the information and CV I submit to
            assess my suitability for employment opportunities, and I have read the{" "}
            <Link href="/privacy" className="font-semibold text-royal underline" target="_blank">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-sm font-medium text-red-700">{errors.consent}</p>}
      </div>

      <p className="rounded-lg bg-mist px-4 py-3 text-xs leading-relaxed text-ink/70">
        Submitting this form is an enquiry, not confirmation of a vacancy. Employment, visas and departure are never
        guaranteed and depend on employer selection and legal requirements.
      </p>

      <Turnstile />
      <FormMessage status={status} message={message} />
      <SubmitButton status={status} loadingText="Submitting application...">
        Submit application
      </SubmitButton>
    </form>
  );
}
