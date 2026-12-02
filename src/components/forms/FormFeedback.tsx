import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { ReactNode, RefObject } from "react";

export function FormError({ message }: { message: string }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-[var(--radius-control)] bg-danger-50 px-4 py-3 text-[0.92rem] text-danger">
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export function FormSuccess({
  title,
  children,
  reference,
  action,
  focusRef,
}: {
  title: string;
  children: ReactNode;
  reference?: string;
  action?: ReactNode;
  focusRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={focusRef}
      tabIndex={-1}
      role="status"
      className="rounded-[var(--radius-card)] bg-white p-8 text-center ring-1 ring-line outline-none sm:p-12"
    >
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-available-50 text-available">
        <CheckCircle2 className="size-7" aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-h3 font-bold">{title}</h3>
      <div className="mx-auto mt-3 max-w-[46ch] text-slate">{children}</div>
      {reference ? (
        <p className="mt-5 text-[0.85rem] text-slate">
          Reference: <span className="font-semibold text-navy">{reference}</span>
        </p>
      ) : null}
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
