"use client";

import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

/**
 * Accessible modal built on the native <dialog> element: focus trapping,
 * Escape to close and an inert background come from the browser.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="modal-title"
      className="m-auto w-[min(100%-2rem,720px)] max-h-[90dvh] overflow-y-auto rounded-[var(--radius-panel)] bg-white p-0 text-ink shadow-[var(--shadow-lift)] backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-white px-6 py-5 sm:px-8">
        <div>
          <h2 id="modal-title" className="text-h3 font-bold">
            {title}
          </h2>
          {description ? <p className="mt-1 text-[0.95rem] text-slate">{description}</p> : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="grid size-10 shrink-0 place-items-center rounded-full text-slate hover:bg-paper hover:text-navy"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="px-6 py-6 sm:px-8">{children}</div>
    </dialog>
  );
}
