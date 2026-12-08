"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { availableLessons } from "@/content/catalog";
import { useProgress } from "@/components/progress-provider";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type NavLesson = {
  number: number;
  slug: string;
  title: string;
};

export function LessonFooter({
  lessonSlug,
  prev,
  next,
}: {
  lessonSlug: string;
  prev?: NavLesson;
  next?: NavLesson;
}) {
  const { completed, hydrated, isComplete, toggleLesson } = useProgress();
  const complete = isComplete(lessonSlug);
  const completedAvailable = availableLessons.filter((lesson) => completed.includes(lesson.slug)).length;
  const percent = (completedAvailable / availableLessons.length) * 100;

  return (
    <div className="mt-14 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Course progress
          </p>
          <p className="mt-1.5 text-[14.5px] font-medium">
            {hydrated ? completedAvailable : "–"} of {availableLessons.length} available lessons completed
          </p>
        </div>
        <div className="w-full sm:max-w-[220px]">
          <ProgressBar value={hydrated ? percent : 0} label="Course progress" />
          <p className="mt-1.5 text-right font-mono text-[10px] text-muted-foreground">
            {hydrated ? Math.round(percent) : 0}%
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-start gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:gap-4">
        <Button
          type="button"
          variant={complete ? "outline" : "primary"}
          onClick={() => toggleLesson(lessonSlug)}
          aria-pressed={complete}
          className={cn("w-full sm:w-auto", complete && "border-[var(--success-border)] text-[var(--success)]")}
        >
          {complete ? <CheckCircle2 className="size-4" /> : <Check className="size-4" />}
          {complete ? "Lesson complete" : "Mark lesson complete"}
        </Button>
        <p className="text-[12px] leading-5 text-muted-foreground" aria-live="polite">
          {complete
            ? "Saved in this browser. Click again to undo."
            : "Finishing is a signal to yourself, not a gate. You can undo it."}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/lessons/${prev.slug}`}
            className="group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background/40 px-4 py-3.5 transition-colors hover:border-border-strong hover:bg-muted/40"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-hover:text-foreground">
              <ArrowLeft className="size-3.5" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                Previous · {String(prev.number).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block truncate text-[13px] font-medium">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-dashed border-border px-4 py-3.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-dashed border-border text-muted-foreground">
              <ArrowLeft className="size-3.5" />
            </span>
            <span className="text-[12.5px] text-muted-foreground">This is the first ready lesson.</span>
          </div>
        )}

        {next ? (
          <Link
            href={`/lessons/${next.slug}`}
            className="group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background/40 px-4 py-3.5 transition-colors hover:border-border-strong hover:bg-muted/40 sm:text-right"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                Next · {String(next.number).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block truncate text-[13px] font-medium">{next.title}</span>
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-hover:text-foreground">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        ) : (
          <Link
            href="/course"
            className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border bg-background/40 px-4 py-3.5 transition-colors hover:border-border-strong hover:bg-muted/40"
          >
            <span>
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                End of the ready path
              </span>
              <span className="mt-0.5 block text-[13px] font-medium">View the full curriculum</span>
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-hover:text-foreground">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        )}
      </div>

      <div className="mt-4 text-center">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-[12px] text-muted-foreground"
        >
          Back to top
        </Button>
      </div>
    </div>
  );
}
