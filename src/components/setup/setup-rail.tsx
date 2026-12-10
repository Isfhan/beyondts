"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type SetupStepLink = { id: string; number: string; label: string };

/**
 * The list of steps beside the page. It follows the reader down so they always
 * know which step they are on and how many are left.
 */
export function SetupRail({ steps }: { steps: SetupStepLink[] }) {
  const [active, setActive] = useState(steps[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = 180;
      let current = steps[0]?.id ?? "";

      for (const step of steps) {
        const element = document.getElementById(step.id);
        if (element && element.getBoundingClientRect().top - marker <= 0) current = step.id;
      }
      // The last step is short, so the bottom of the page has to count as reaching it.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 8) {
        current = steps[steps.length - 1]?.id ?? current;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [steps]);

  return (
    <nav aria-label="Setup steps">
      <p className="px-2.5 text-[12px] font-semibold text-muted-foreground">Steps</p>
      <ol className="mt-3 space-y-1">
        {steps.map((step) => {
          const isActive = step.id === active;
          return (
            <li key={step.id}>
              <a
                href={`#${step.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "press flex items-center gap-2.5 rounded-[var(--radius-row)] px-2.5 py-2 text-[13.5px]",
                  isActive
                    ? "bg-[var(--brand-soft)] font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full border font-mono text-[10.5px]",
                    isActive
                      ? "border-[var(--brand-border)] bg-card text-[var(--brand)]"
                      : "border-border text-muted-foreground",
                  )}
                >
                  {step.number}
                </span>
                {step.label}
              </a>
            </li>
          );
        })}
      </ol>
      <p className="mt-5 px-2.5 text-[12px] leading-5 text-muted-foreground">
        Already set up?{" "}
        <Link href="/lessons/why-go-and-rust" className="underline-slide text-[var(--brand)]">
          Start lesson 01
        </Link>
        .
      </p>
    </nav>
  );
}
