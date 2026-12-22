"use client";

import { employerFormCategories } from "@/lib/jobs";
import { FormMessage, Honeypot, SelectField, SubmitButton, TextArea, TextField, Turnstile } from "./ui";
import { useSubmit } from "./useSubmit";

export function EmployerForm() {
  const { status, message, errors, submit } = useSubmit({ endpoint: "/api/employer" });
  return (
    <form id="employer-form" onSubmit={submit} className="relative space-y-5" aria-label="Employer manpower request">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Company name" name="companyName" required autoComplete="organization" error={errors.companyName} />
        <TextField label="Contact person" name="contactPerson" required autoComplete="name" error={errors.contactPerson} />
        <TextField label="Email" name="email" type="email" inputMode="email" required autoComplete="email" error={errors.email} />
        <TextField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" error={errors.phone} />
        <SelectField label="Required job category" name="category" options={employerFormCategories} required error={errors.category} />
        <TextField label="Number of workers required" name="workers" type="number" inputMode="numeric" min={1} required error={errors.workers} />
      </div>
      <TextArea label="Additional requirements" name="requirements" rows={4} error={errors.requirements} hint="Experience, language, start date, accommodation or anything else we should know." />
      <Turnstile />
      <FormMessage status={status} message={message} />
      <SubmitButton status={status}>Request manpower</SubmitButton>
    </form>
  );
}
