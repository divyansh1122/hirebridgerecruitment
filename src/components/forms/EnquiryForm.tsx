"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Honeypot, SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { hiringRequirementOptions, positionCountOptions } from "@/content/company";
import { trackEvent } from "@/lib/analytics";
import { contactSchema, employerSchema, fieldErrors } from "@/lib/validation";
import { FormError, FormSuccess } from "./FormFeedback";
import { Turnstile } from "./Turnstile";
import { formValues, useFormSubmit } from "./useFormSubmit";

/**
 * Hiring enquiry form. `employer` is the full consultation form on /employers;
 * `contact` is the general enquiry form on /contact.
 */
export function EnquiryForm({
  variant,
  industries,
}: {
  variant: "employer" | "contact";
  industries: string[];
}) {
  const schema = variant === "employer" ? employerSchema : contactSchema;
  const { state, setState, errors, onSubmit, clearError, startedAt, successRef } = useFormSubmit({
    validate: (form) => {
      const r = schema.safeParse({ ...formValues(form), formType: variant });
      return r.success ? {} : fieldErrors(r.error);
    },
    send: (form) =>
      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formValues(form), formType: variant, startedAt: startedAt.current }),
      }),
    onSuccess: () =>
      trackEvent("generate_lead", { form: variant === "employer" ? "hiring_requirement" : "contact_enquiry" }),
  });

  if (state.status === "success") {
    return (
      <FormSuccess
        focusRef={successRef}
        title={variant === "employer" ? "Hiring requirement submitted" : "Enquiry submitted"}
        reference={state.reference}
        action={
          <Button variant="secondary" onClick={() => setState({ status: "idle" })}>
            Submit another requirement
          </Button>
        }
      >
        Thank you. A member of the HireBridge360 team will review your{" "}
        {variant === "employer" ? "requirement" : "enquiry"} and contact you to discuss it in more detail.
      </FormSuccess>
    );
  }

  const err = (name: string) => errors[name];
  const onInput = (e: React.FormEvent<HTMLFormElement>) => {
    const target = e.target as HTMLInputElement;
    if (target.name) clearError(target.name);
  };

  return (
    <form noValidate onSubmit={onSubmit} onInput={onInput} className="relative grid gap-5 sm:grid-cols-2" aria-describedby="form-privacy">
      <Honeypot />
      <TextField id="fullName" label="Full name" autoComplete="name" error={err("fullName")} />
      {variant === "employer" ? (
        <>
          <TextField id="company" label="Company name" autoComplete="organization" error={err("company")} />
          <TextField id="email" label="Work email" type="email" autoComplete="email" inputMode="email" error={err("email")} />
          <TextField id="phone" label="Contact number" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" error={err("phone")} />
        </>
      ) : (
        <>
          <TextField id="email" label="Work email" type="email" autoComplete="email" inputMode="email" error={err("email")} />
          <TextField id="company" label="Company name" autoComplete="organization" error={err("company")} />
          <TextField id="phone" label="Phone number" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" error={err("phone")} />
        </>
      )}
      <TextField id="designation" label="Designation" autoComplete="organization-title" error={err("designation")} />
      <SelectField id="industry" label="Industry" options={industries} placeholder="Select your industry" error={err("industry")} />
      <SelectField id="requirement" label="Hiring requirement" options={hiringRequirementOptions} placeholder="What are you hiring for?" error={err("requirement")} />
      <SelectField id="positions" label="Number of positions" options={positionCountOptions} placeholder="Select a range" error={err("positions")} />
      {variant === "employer" ? (
        <TextField
          id="location"
          label="Preferred hiring location"
          placeholder="For example, Bengaluru or Pan-India"
          error={err("location")}
          className="sm:col-span-2"
        />
      ) : null}
      <TextAreaField
        id="message"
        label={variant === "employer" ? "Additional information" : "Message"}
        optional
        placeholder={
          variant === "employer"
            ? "Roles, seniority, timelines or anything else that would help us prepare"
            : "Tell us about the roles you're hiring for"
        }
        error={err("message")}
        className="sm:col-span-2"
      />
      <div className="sm:col-span-2">
        <Turnstile />
      </div>
      {state.status === "error" ? (
        <div className="sm:col-span-2">
          <FormError message={state.message} />
        </div>
      ) : null}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-privacy" className="max-w-md text-[0.85rem] text-slate">
          We use these details only to respond to your enquiry. See our{" "}
          <Link href="/privacy-policy" className="font-medium text-blue underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={state.status === "submitting"} className="w-full sm:w-auto">
          {state.status === "submitting"
            ? "Submitting…"
            : variant === "employer"
              ? "Submit Hiring Requirement"
              : "Submit Enquiry"}
        </Button>
      </div>
    </form>
  );
}
