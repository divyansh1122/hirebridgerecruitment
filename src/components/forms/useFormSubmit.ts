"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

export type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; reference?: string }
  | { status: "error"; message: string };

/**
 * Shared submit logic: client-side validation, request, error mapping,
 * and focus management for errors and the success message.
 */
export function useFormSubmit(opts: {
  validate: (form: HTMLFormElement) => Record<string, string>;
  send: (form: HTMLFormElement) => Promise<Response>;
  onSuccess?: () => void;
}) {
  const [state, setState] = useState<FormState>({ status: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef<number>(0);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  const focusFirst = (form: HTMLFormElement, errs: Record<string, string>) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    const el = form.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = opts.validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setState({ status: "idle" });
      focusFirst(form, errs);
      return;
    }
    setState({ status: "submitting" });
    try {
      const res = await opts.send(form);
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
        reference?: string;
      };
      if (res.ok && data.ok) {
        setState({ status: "success", reference: data.reference });
        opts.onSuccess?.();
        return;
      }
      if (data.errors) {
        setErrors(data.errors);
        focusFirst(form, data.errors);
      }
      setState({
        status: "error",
        message: data.message ?? "Something went wrong while sending the form. Try again in a moment.",
      });
    } catch {
      setState({
        status: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  const clearError = (name: string) =>
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });

  return { state, setState, errors, onSubmit, clearError, startedAt, successRef };
}

/** Collect string fields from a form, mapping the Turnstile token to our field name. */
export function formValues(form: HTMLFormElement) {
  const fd = new FormData(form);
  const out: Record<string, string> = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v !== "string") continue;
    if (k === "cf-turnstile-response") out.turnstileToken = v;
    else out[k] = v;
  }
  return out;
}
