"use client";

import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import Script from "next/script";
import { useId, type ReactNode } from "react";
import { whatsappLink, site } from "@/lib/site";
import type { Status } from "./useSubmit";

export function Field({
  label,
  name,
  error,
  required,
  hint,
  className = "",
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: (p: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
}) {
  const uid = useId();
  const id = `${name}-${uid}`;
  const descId = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {required ? (
          <span className="text-red-600" aria-hidden>
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-ink/50"> (optional)</span>
        )}
      </label>
      {children({ id, describedBy: descId, invalid: Boolean(error) })}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink/55">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextField(props: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  autoComplete?: string;
  className?: string;
  defaultValue?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  min?: number;
  max?: string;
}) {
  const { label, name, error, required, hint, className, type = "text", ...rest } = props;
  return (
    <Field label={label} name={name} error={error} required={required} hint={hint} className={className}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="input"
          {...rest}
        />
      )}
    </Field>
  );
}

export function TextArea(props: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  hint?: string;
  rows?: number;
  className?: string;
}) {
  const { label, name, error, required, hint, className, rows = 4 } = props;
  return (
    <Field label={label} name={name} error={error} required={required} hint={hint} className={className}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required={required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="input resize-y"
        />
      )}
    </Field>
  );
}

export function SelectField(props: {
  label: string;
  name: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
  defaultValue?: string;
  selectKey?: string;
}) {
  const { label, name, options, placeholder = "Select an option", error, required, className, defaultValue, selectKey } = props;
  return (
    <Field label={label} name={name} error={error} required={required} className={className}>
      {({ id, describedBy, invalid }) => (
        <select
          key={selectKey}
          id={id}
          name={name}
          required={required}
          defaultValue={defaultValue ?? ""}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2310243A%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

/** Hidden anti-spam field. Real visitors never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Cloudflare Turnstile. Renders only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. */
export function Turnstile() {
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!key) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer strategy="lazyOnload" />
      <div className="cf-turnstile" data-sitekey={key} data-theme="light" />
    </>
  );
}

export function SubmitButton({ status, children, loadingText = "Sending..." }: { status: Status; children: ReactNode; loadingText?: string }) {
  return (
    <button type="submit" disabled={status === "loading"} className="btn btn-gold w-full sm:w-auto">
      {status === "loading" ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function FormMessage({ status, message, notConfiguredHint = true }: { status: Status; message: string; notConfiguredHint?: boolean }) {
  if (status !== "success" && status !== "error") return null;
  const ok = status === "success";
  const Icon = ok ? CheckCircle2 : AlertCircle;
  const showContact = !ok && notConfiguredHint;
  return (
    <div
      role={ok ? "status" : "alert"}
      className={`flex gap-3 rounded-lg border p-4 text-sm ${
        ok ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-red-300 bg-red-50 text-red-900"
      }`}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <div>
        <p className="font-semibold">{message}</p>
        {showContact && (
          <p className="mt-1.5 text-[13px] opacity-90">
            You can also reach us on{" "}
            <a className="font-bold underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>{" "}
            or at{" "}
            <a className="font-bold underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
    </div>
  );
}
