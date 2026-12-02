import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "block w-full rounded-[var(--radius-control)] bg-white px-3.5 text-[0.975rem] text-navy ring-1 ring-inset ring-line-strong placeholder:text-slate/70 transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-blue aria-[invalid=true]:ring-danger aria-[invalid=true]:bg-danger-50/40";

type FieldShellProps = {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label, control, hint and error wired together for screen readers. */
export function FieldShell({ id, label, error, hint, optional, className, children }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.9rem] font-semibold text-navy">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-slate">(optional)</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-[0.82rem] text-slate">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-[0.85rem] font-medium text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: ReactNode) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

type Base = { id: string; label: string; error?: string; hint?: ReactNode; optional?: boolean; className?: string };

export function TextField({
  id,
  label,
  error,
  hint,
  optional,
  className,
  ...input
}: Base & Omit<ComponentProps<"input">, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
      <input
        id={id}
        name={id}
        className={cn(control, "h-12")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        required={!optional}
        {...input}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  optional,
  className,
  options,
  placeholder = "Select an option",
  ...select
}: Base & { options: readonly string[]; placeholder?: string } & Omit<
    ComponentProps<"select">,
    "id" | "className"
  >) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
      <div className="relative">
        <select
          id={id}
          name={id}
          className={cn(control, "h-12 appearance-none pr-10")}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          required={!optional}
          defaultValue=""
          {...select}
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
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate"
        >
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  optional,
  className,
  ...area
}: Base & Omit<ComponentProps<"textarea">, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
      <textarea
        id={id}
        name={id}
        rows={5}
        className={cn(control, "min-h-32 resize-y py-3")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        required={!optional}
        {...area}
      />
    </FieldShell>
  );
}

export function CheckboxField({
  id,
  error,
  children,
  ...input
}: { id: string; error?: string; children: ReactNode } & Omit<ComponentProps<"input">, "id" | "type">) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={id}
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-[5px] accent-blue"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...input}
        />
        <label htmlFor={id} className="cursor-pointer text-[0.9rem] leading-relaxed text-ink">
          {children}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="pl-8 text-[0.85rem] font-medium text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Visually hidden honeypot. Real visitors never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
