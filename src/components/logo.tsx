import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
        className,
      )}
      aria-label="BeyondTS home"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[var(--inverse)] text-[var(--inverse-foreground)] shadow-sm ring-1 ring-white/10 transition-transform duration-300 group-hover:-rotate-2">
        <svg viewBox="0 0 32 32" className="size-[22px]" aria-hidden="true" fill="none">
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
      <span className="text-[16px] font-semibold tracking-[-0.02em]">
        Beyond<span className="text-[var(--brand)]">TS</span>
      </span>
    </Link>
  );
}
