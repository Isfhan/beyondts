import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
        className,
      )}
      aria-label="BeyondTS home"
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-[10px] shadow-sm ring-1 transition-transform duration-300 group-hover:-rotate-3",
          inverse
            ? "bg-[var(--inverse-foreground)] text-[var(--inverse)] ring-white/20"
            : "bg-[var(--inverse)] text-[var(--inverse-foreground)] ring-black/10",
        )}
      >
        <svg viewBox="0 0 32 32" className="size-[23px]" aria-hidden="true" fill="none">
          <defs>
            <linearGradient
              id="logo-languages"
              x1="8"
              y1="16"
              x2="24"
              y2="16"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" style={{ stopColor: "var(--logo-ts)" }} />
              <stop offset="0.5" style={{ stopColor: "var(--logo-go)" }} />
              <stop offset="1" style={{ stopColor: "var(--logo-rust)" }} />
            </linearGradient>
          </defs>
          <path
            d="M8.5 9.5L15 16l-6.5 6.5"
            stroke="url(#logo-languages)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 9.5L23 16l-6.5 6.5"
            stroke="url(#logo-languages)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-[19px] font-semibold tracking-[-0.04em]">
        Beyond<span className={inverse ? "text-[var(--on-inverse-ts)]" : "text-[var(--brand)]"}>TS</span>
      </span>
    </Link>
  );
}
