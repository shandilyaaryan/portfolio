import { cn } from "@/lib/utils";

/** The A mark: three records stepping up against one solid leg. Motion lives in globals.css. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("logo", className)} fill="currentColor" aria-hidden>
      <g transform="translate(32 32) skewX(-14) translate(-32 -32)">
        <rect className="logo-leg" x="37" y="6" width="16" height="52" rx="4" />
        <rect className="logo-step" x="11" y="43" width="15" height="15" rx="4" />
        <rect className="logo-step text-accent" x="11" y="24.5" width="23" height="15" rx="4" />
        <rect className="logo-step" x="20" y="6" width="14" height="15" rx="4" />
      </g>
    </svg>
  );
}
