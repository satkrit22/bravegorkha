"use client";

import { FormMessage, Honeypot, SubmitButton, TextArea, TextField, Turnstile } from "./ui";
import { useSubmit } from "./useSubmit";

export function ContactForm({ presetSubject = "", category, idPrefix = "" }: { presetSubject?: string; category?: string; idPrefix?: string }) {
  const { status, message, errors, submit } = useSubmit({ endpoint: "/api/contact" });
  return (
    <form onSubmit={submit} className="relative space-y-5" aria-label={category ? `Enquiry about ${category}` : "Contact form"} data-prefix={idPrefix}>
      <Honeypot />
      {category && <input type="hidden" name="category" value={category} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" name="name" required autoComplete="name" error={errors.name} />
        <TextField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" error={errors.phone} hint="Include country code, e.g. +977" />
      </div>
      <TextField label="Email" name="email" type="email" inputMode="email" required autoComplete="email" error={errors.email} />
      <TextField
        label="Subject"
        name="subject"
        required
        defaultValue={presetSubject}
        error={errors.subject}
      />
      <TextArea label="Message" name="message" required rows={5} error={errors.message} />
      <Turnstile />
      <FormMessage status={status} message={message} />
      <SubmitButton status={status}>Send message</SubmitButton>
    </form>
  );
}
