"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";

export type Status = "idle" | "loading" | "success" | "error";

type Options = { endpoint: string; multipart?: boolean; onSuccess?: () => void };

export function useSubmit({ endpoint, multipart = false, onSuccess }: Options) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(Date.now());

  const reset = useCallback(() => {
    setStatus("idle");
    setMessage("");
    setErrors({});
    startedAt.current = Date.now();
  }, []);

  const submit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (status === "loading") return;
      const form = e.currentTarget;
      const data = new FormData(form);
      const token = data.get("cf-turnstile-response");
      if (typeof token === "string") data.set("turnstileToken", token);
      data.delete("cf-turnstile-response");
      data.set("startedAt", String(startedAt.current));

      setStatus("loading");
      setMessage("");
      setErrors({});

      try {
        const init: RequestInit = { method: "POST" };
        if (multipart) {
          init.body = data;
        } else {
          const obj: Record<string, FormDataEntryValue> = {};
          data.forEach((v, k) => (obj[k] = v));
          init.body = JSON.stringify(obj);
          init.headers = { "content-type": "application/json" };
        }
        const res = await fetch(endpoint, init);
        const body = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          message?: string;
          errors?: Record<string, string>;
        };
        if (res.ok && body.ok) {
          setStatus("success");
          setMessage(body.message ?? "Submitted successfully.");
          form.reset();
          onSuccess?.();
        } else {
          setStatus("error");
          setErrors(body.errors ?? {});
          setMessage(body.message ?? "Something went wrong. Please try again.");
          // Move focus to the first invalid field for keyboard and screen reader users.
          const first = Object.keys(body.errors ?? {})[0];
          if (first) requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
        }
      } catch {
        setStatus("error");
        setMessage("Network error. Check your connection and try again.");
      }
    },
    [endpoint, multipart, onSuccess, status],
  );

  return { status, message, errors, submit, reset };
}
