"use client";

import Link from "next/link";
import { FileUp } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckboxField, FieldShell, Honeypot, SelectField, TextField } from "@/components/ui/Field";
import { experienceOptions, functionalDomainOptions } from "@/content/company";
import { trackEvent } from "@/lib/analytics";
import { RESUME_ACCEPT, candidateSchema, checkResumeFile, fieldErrors } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { FormError, FormSuccess } from "./FormFeedback";
import { Turnstile } from "./Turnstile";
import { formValues, useFormSubmit } from "./useFormSubmit";

/** Candidate registration with resume upload and explicit consent. */
export function CandidateForm({ jobRef, idPrefix = "" }: { jobRef?: string; idPrefix?: string }) {
  const [fileName, setFileName] = useState<string | null>(null);
  const { state, setState, errors, onSubmit, clearError, startedAt, successRef } = useFormSubmit({
    validate: (form) => {
      const values = formValues(form);
      const r = candidateSchema.safeParse({ ...values, consent: values.consent ? "yes" : undefined });
      const errs = r.success ? {} : fieldErrors(r.error);
      const file = (form.elements.namedItem("resume") as HTMLInputElement | null)?.files?.[0];
      const fileErr = checkResumeFile(file);
      if (fileErr) errs.resume = fileErr;
      return errs;
    },
    send: (form) => {
      const fd = new FormData(form);
      const token = fd.get("cf-turnstile-response");
      if (typeof token === "string") fd.set("turnstileToken", token);
      fd.set("startedAt", String(startedAt.current));
      return fetch("/api/candidate", { method: "POST", body: fd });
    },
    onSuccess: () => trackEvent("sign_up", { method: "candidate_registration" }),
  });

  if (state.status === "success") {
    return (
      <FormSuccess
        focusRef={successRef}
        title="Profile registered"
        reference={state.reference}
        action={
          <Button
            variant="secondary"
            onClick={() => {
              setFileName(null);
              setState({ status: "idle" });
            }}
          >
            Register another profile
          </Button>
        }
      >
        Thank you. Our recruiters will review your details and contact you when a relevant opportunity
        matches your experience and preferences.
      </FormSuccess>
    );
  }

  const id = (name: string) => `${idPrefix}${name}`;
  const err = (name: string) => errors[name];
  const onInput = (e: React.FormEvent<HTMLFormElement>) => {
    const target = e.target as HTMLInputElement;
    if (target.name) clearError(target.name);
  };

  return (
    <form noValidate onSubmit={onSubmit} onInput={onInput} className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />
      {jobRef ? <input type="hidden" name="jobRef" value={jobRef} /> : null}
      <TextField id={id("fullName")} name="fullName" label="Full name" autoComplete="name" error={err("fullName")} />
      <TextField id={id("email")} name="email" label="Email" type="email" autoComplete="email" inputMode="email" error={err("email")} />
      <TextField id={id("phone")} name="phone" label="Phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" error={err("phone")} />
      <TextField id={id("currentLocation")} name="currentLocation" label="Current location" autoComplete="address-level2" error={err("currentLocation")} />
      <SelectField id={id("experience")} name="experience" label="Total experience" options={experienceOptions} placeholder="Select a range" error={err("experience")} />
      <TextField id={id("designation")} name="designation" label="Current designation" autoComplete="organization-title" error={err("designation")} />
      <SelectField id={id("domain")} name="domain" label="Functional domain" options={functionalDomainOptions} placeholder="Select your domain" error={err("domain")} />
      <TextField id={id("preferredLocation")} name="preferredLocation" label="Preferred location" placeholder="For example, Pune or open to relocation" error={err("preferredLocation")} />

      <FieldShell id={id("resume")} label="Resume" error={err("resume")} hint="PDF, DOC or DOCX, up to 4 MB" className="sm:col-span-2">
        <label
          htmlFor={id("resume")}
          className={cn(
            "flex cursor-pointer items-center gap-4 rounded-[var(--radius-control)] border border-dashed bg-white px-4 py-5 transition-colors hover:border-blue focus-within:ring-2 focus-within:ring-blue",
            err("resume") ? "border-danger bg-danger-50/40" : "border-line-strong",
          )}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-50 text-blue">
            <FileUp className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-navy">{fileName ?? "Choose a file to upload"}</span>
            <span className="block text-[0.85rem] text-slate">{fileName ? "Click to choose a different file" : "Your resume is stored privately"}</span>
          </span>
          <input
            id={id("resume")}
            name="resume"
            type="file"
            accept={RESUME_ACCEPT}
            className="sr-only"
            aria-invalid={err("resume") ? true : undefined}
            aria-describedby={err("resume") ? `${id("resume")}-error` : `${id("resume")}-hint`}
            onChange={(e) => {
              setFileName(e.target.files?.[0]?.name ?? null);
              clearError("resume");
            }}
          />
        </label>
      </FieldShell>

      <div className="sm:col-span-2">
        <CheckboxField id={id("consent")} name="consent" value="yes" error={err("consent")}>
          I agree to HireBridge360 storing and using my details and resume to contact me about relevant
          career opportunities, and sharing my profile with prospective employers only after discussing a
          role with me. I can ask for my data to be deleted at any time. Read the{" "}
          <Link href="/privacy-policy#candidates" className="font-medium text-blue underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          .
        </CheckboxField>
      </div>
      <div className="sm:col-span-2">
        <Turnstile />
      </div>
      {state.status === "error" ? (
        <div className="sm:col-span-2">
          <FormError message={state.message} />
        </div>
      ) : null}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={state.status === "submitting"} className="w-full sm:w-auto">
          {state.status === "submitting" ? "Registering…" : "Register Your Profile"}
        </Button>
      </div>
    </form>
  );
}
