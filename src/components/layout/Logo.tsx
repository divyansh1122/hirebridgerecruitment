import { cn } from "@/lib/utils";

/** HireBridge360 mark: two people (nodes) joined by a bridge arc, with the match point at its crest. */
export function LogoMark({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("shrink-0", className)}>
      <rect width="32" height="32" rx="9" fill={onDark ? "#FFFFFF" : "#101D35"} />
      <path
        d="M7.5 22.5C7.5 13 24.5 13 24.5 22.5"
        fill="none"
        stroke="#65B8FF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M12 17.2v5.3M20 17.2v5.3" stroke={onDark ? "#4263EB" : "#4263EB"} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      <circle cx="7.5" cy="22.5" r="3" fill={onDark ? "#101D35" : "#FFFFFF"} />
      <circle cx="24.5" cy="22.5" r="3" fill={onDark ? "#101D35" : "#FFFFFF"} />
      <circle cx="16" cy="15.4" r="2.2" fill="#4263EB" />
    </svg>
  );
}

export function Logo({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-8" onDark={onDark} />
      <span
        className={cn(
          "text-[1.2rem] font-extrabold tracking-[-0.03em]",
          onDark ? "text-white" : "text-navy",
        )}
      >
        HireBridge
        <span className={cn("ml-px font-bold", onDark ? "text-sky" : "text-blue")}>360</span>
      </span>
    </span>
  );
}
