"use client";

import { useState } from "react";
import { ArrowRight, Lightbulb, ListChecks, PencilLine } from "lucide-react";
import type { Exercise } from "@/content/lessons/types";
import { InlineCode } from "@/components/inline-code";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/25 px-5 py-3.5">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          <PencilLine className="size-3.5" />
          Your task
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
          <span className="size-1 rounded-full bg-[var(--brand)]" />
          Open-ended
        </span>
      </div>

      <div className="px-5 py-5 sm:px-6">
        <p className="max-w-3xl text-[16px] leading-7 text-foreground">
          <InlineCode text={exercise.task} />
        </p>

        <div className="mt-6 rounded-xl border border-border bg-background/45 p-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            <ListChecks className="size-3.5" />
            Requirements
          </div>
          <ul className="mt-3 grid gap-2.5">
            {exercise.requirements.map((requirement, index) => (
              <li key={requirement} className="flex min-w-0 items-start gap-2.5 text-[13.5px] leading-6 text-muted-foreground">
                <span className="mt-1 font-mono text-[10px] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <InlineCode text={requirement} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowHint((current) => !current)}
            aria-expanded={showHint}
            aria-controls="exercise-hint"
            className={buttonVariants({ variant: "outline", size: "default" })}
          >
            <Lightbulb className={cn("size-3.5", showHint && "text-[var(--brand)]")} />
            {showHint ? "Hide hint" : "Need a hint?"}
          </button>
          <p className="text-[12px] text-muted-foreground">
            Try it in your own editor. No solution is shown on this page.
          </p>
        </div>

        {showHint ? (
          <div
            id="exercise-hint"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-soft)]/45 px-4 py-3.5 text-[13.5px] leading-6"
          >
            <ArrowRight className="mt-1 size-3.5 shrink-0 text-[var(--brand)]" />
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Hint: </span>
              <InlineCode text={exercise.hint} />
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
