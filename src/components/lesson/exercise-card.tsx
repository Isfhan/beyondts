"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  ListChecks,
  NotebookPen,
  PencilLine,
} from "lucide-react";
import type { Exercise } from "@/content/lessons/types";
import { InlineCode } from "@/components/inline-code";
import { buttonVariants } from "@/components/ui/button";
import { EXERCISE_PREFIX, parseExerciseState } from "@/lib/profile-storage";
import { useLocalStorageValue, writeLocalStorage } from "@/lib/use-local-storage";
import { cn } from "@/lib/utils";

export function ExerciseCard({
  exercise,
  lessonSlug,
}: {
  exercise: Exercise;
  lessonSlug?: string;
}) {
  const storageKey = lessonSlug ? `${EXERCISE_PREFIX}${lessonSlug}` : null;
  const storedState = useLocalStorageValue(storageKey);
  const saved = useMemo(() => parseExerciseState(storedState), [storedState]);

  const [showHint, setShowHint] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  // Holds unsaved edits to the notes textarea until it loses focus.
  const [draftNotes, setDraftNotes] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const notes = draftNotes ?? saved.notes;

  function persist(nextNotes: string, nextCompleted: boolean) {
    if (!storageKey) return;
    writeLocalStorage(
      storageKey,
      JSON.stringify({ notes: nextNotes, completed: nextCompleted }),
    );
    setDraftNotes(null);
    setSavedNotice(true);
  }

  return (
    <div className="panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/25 px-5 py-3.5">
        <div className="flex items-center gap-2 text-[12.5px] font-medium text-muted-foreground">
          <PencilLine className="size-3.5 text-[var(--brand)]" />
          Your task
        </div>
        <div className="flex items-center gap-2">
          {savedNotice ? (
            <span className="rounded-full bg-[var(--success-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--success)]">
              Saved
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => persist(notes, !saved.completed)}
            className={cn(
              "press inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium sm:min-h-0",
              saved.completed
                ? "border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)]"
                : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            <CheckCircle2 className="size-3" />
            {saved.completed ? "Done" : "Mark done"}
          </button>
        </div>
      </div>

      <div className="px-5 py-5 sm:px-6">
        <p className="max-w-3xl text-[16px] leading-7 text-foreground">
          <InlineCode text={exercise.task} />
        </p>

        <div className="mt-6 rounded-[var(--radius-row)] border border-border bg-background/45 p-4">
          <div className="flex items-center gap-2 text-[12.5px] font-medium text-muted-foreground">
            <ListChecks className="size-3.5 text-[var(--brand)]" />
            Requirements
          </div>
          <ul className="mt-3 grid gap-2.5">
            {exercise.requirements.map((requirement, index) => (
              <li
                key={requirement}
                className="flex min-w-0 items-start gap-2.5 text-[13.5px] leading-6 text-muted-foreground"
              >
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
          <div className="flex flex-wrap items-center gap-2">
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
            <button
              type="button"
              onClick={() => setShowNotes((current) => !current)}
              aria-expanded={showNotes}
              className={buttonVariants({ variant: "outline", size: "default" })}
            >
              <NotebookPen className={cn("size-3.5", showNotes && "text-[var(--brand)]")} />
              My notes
            </button>
          </div>
          <p className="text-[12px] text-muted-foreground">
            Try it in your own editor. No spoiled solution here.
          </p>
        </div>

        {showHint ? (
          <div
            id="exercise-hint"
            className="mt-4 flex items-start gap-2.5 rounded-[var(--radius-row)] border border-[var(--brand-border)] bg-[var(--brand-soft)]/45 px-4 py-3.5 text-[13.5px] leading-6"
          >
            <ArrowRight className="mt-1 size-3.5 shrink-0 text-[var(--brand)]" />
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Hint: </span>
              <InlineCode text={exercise.hint} />
            </p>
          </div>
        ) : null}

        {showNotes ? (
          <div className="mt-4">
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => {
                setDraftNotes(e.target.value);
                setSavedNotice(false);
              }}
              onBlur={() => {
                if (draftNotes !== null) persist(draftNotes, saved.completed);
              }}
              placeholder="Jot down your solution approach, gotchas, or commands you ran…"
              className="w-full rounded-[var(--radius-row)] border border-border bg-background px-3.5 py-2.5 text-[16px] leading-6 outline-none placeholder:text-muted-foreground/60 focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/20 sm:text-[13.5px]"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
