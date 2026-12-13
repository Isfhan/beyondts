"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { availableLessons, courseStats, modulesWithLessons } from "@/content/catalog";
import { useProgress } from "@/components/progress-provider";
import { ProfileBackup } from "@/components/dashboard/profile-backup";
import { ContinueLearningButton } from "@/components/continue-learning-button";
import { LanguageMark } from "@/components/language-mark";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import {
  FOCUS_KEY,
  parseLearningFocus,
  type LearningFocus,
} from "@/lib/profile-storage";
import { useLocalStorageValue, writeLocalStorage } from "@/lib/use-local-storage";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion";

export function DashboardContent() {
  const { completed, hydrated, isComplete, resetProgress } = useProgress();
  const focusLanguage = parseLearningFocus(useLocalStorageValue(FOCUS_KEY));

  function handleFocusChange(next: LearningFocus) {
    writeLocalStorage(FOCUS_KEY, next);
  }

  const completedAvailable = availableLessons.filter((lesson) => completed.includes(lesson.slug));
  const percent = availableLessons.length
    ? (completedAvailable.length / availableLessons.length) * 100
    : 0;
  const nextLesson =
    availableLessons.find((lesson) => !completed.includes(lesson.slug)) ??
    availableLessons[availableLessons.length - 1];
  const allComplete = hydrated && completedAvailable.length === availableLessons.length;
  const nextModule = modulesWithLessons.find((module) =>
    module.lessons.some((lesson) => lesson.number === nextLesson?.number),
  );

  function handleReset() {
    if (window.confirm("Reset all lesson progress?")) {
      resetProgress();
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="reveal">
        <p className="kicker">Learning dashboard</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="display text-[2.9rem] sm:text-[3.7rem]">
              {completedAvailable.length > 0 ? "Welcome back." : "Your path starts here."}
            </h1>
            <p className="mt-3 max-w-xl text-[16px] leading-7 text-muted-foreground">
              {completedAvailable.length > 0
                ? "Pick up where you stopped. Your completed lessons are saved across the course."
                : "Pick one concept, compare Go and Rust side by side, and learn faster."}
            </p>
          </div>
          <Link
            href="/course"
            className={buttonVariants({ variant: "outline", size: "sm", className: "w-fit shrink-0" })}
          >
            Full curriculum
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
        <section className="panel relative overflow-hidden p-6 pt-7 sm:p-7 sm:pt-7">
          <span
            className="language-line absolute inset-x-0 top-0 h-[3px]"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[12.5px] font-medium text-muted-foreground">
              Overall progress
            </p>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-[var(--success)]" aria-hidden="true" />
              Saved in this browser
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
            <ProgressRing value={hydrated ? percent : 0} size={120} strokeWidth={7}>
              <div className="flex flex-col items-center justify-center text-center">
                <span className="inline-flex items-baseline gap-0.5 text-[26px] font-semibold leading-none tracking-[-0.04em]">
                  <span>{hydrated ? Math.round(percent) : "–"}</span>
                  <span className="text-[13px] font-medium text-muted-foreground">%</span>
                </span>
                <span className="mt-2 block text-[11px] text-muted-foreground">
                  complete
                </span>
              </div>
            </ProgressRing>

            <div className="min-w-0 flex-1">
              <h2 className="text-[23px] font-semibold tracking-[-0.03em]">
                {hydrated ? completedAvailable.length : "–"} of {availableLessons.length} lessons
                completed
              </h2>
              <p className="mt-1.5 text-[14px] leading-6 text-muted-foreground">
                {allComplete
                  ? "You completed every lesson! Revisit any comparison whenever you like."
                  : "Mark lessons complete as you go. You can undo this anytime."}
              </p>
              <div className="mt-5">
                <ContinueLearningButton />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 divide-x divide-border border-t border-border pt-5">
            <MiniStat
              label="Completed"
              value={hydrated ? completedAvailable.length : "–"}
              suffix={`/ ${availableLessons.length}`}
            />
            <MiniStat
              label="Remaining"
              value={hydrated ? availableLessons.length - completedAvailable.length : "–"}
              suffix="ready"
            />
            <MiniStat label="Path" value={courseStats.totalLessons} suffix="lessons" />
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[var(--radius-panel)] border border-[var(--inverse-border)] bg-[var(--inverse)] p-6 text-[var(--inverse-foreground)] sm:p-7">
          <span
            className="language-line absolute inset-x-0 top-0 h-[3px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-14 -top-16 size-48 rounded-full border border-white/[0.06]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-4 -top-6 size-32 rounded-full border border-white/[0.05]"
            aria-hidden="true"
          />

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--inverse-muted)]">
              <Sparkles className="size-3 text-[var(--on-inverse-go)]" />
              {allComplete ? "Review" : completedAvailable.length > 0 ? "Up next" : "Start here"}
            </span>
            <div className="flex -space-x-1.5 opacity-90" aria-hidden="true">
              <LanguageMark language="typescript" size="sm" className="ring-2 ring-[var(--inverse)]" />
              <LanguageMark language="go" size="sm" className="ring-2 ring-[var(--inverse)]" />
              <LanguageMark language="rust" size="sm" className="ring-2 ring-[var(--inverse)]" />
            </div>
          </div>

          {nextLesson ? (
            <div className="relative mt-7">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--inverse-muted)]">
                <span className="whitespace-nowrap">
                  Lesson {String(nextLesson.number).padStart(2, "0")}
                </span>
                <span
                  className="size-1 shrink-0 rounded-full bg-[var(--logo-go)]"
                  aria-hidden="true"
                />
                <span className="min-w-0">{nextModule?.title}</span>
              </div>
              <h2 className="mt-3 text-balance font-display text-[27px] font-semibold leading-[1.08] tracking-[-0.035em]">
                {nextLesson.title}
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-[var(--inverse-muted)]">{nextLesson.description}</p>

              <div className="mt-5 flex items-center gap-4 text-[11.5px] text-[var(--inverse-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      nextLesson.difficulty === "Beginner" && "bg-[var(--success)]",
                      nextLesson.difficulty === "Intermediate" && "bg-[var(--warn)]",
                      nextLesson.difficulty === "Advanced" && "bg-[var(--rust)]",
                    )}
                  />
                  {nextLesson.difficulty}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3" />
                  {nextLesson.minutes} min
                </span>
              </div>

              <Link
                href={`/lessons/${nextLesson.slug}`}
                className="press mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[var(--inverse-foreground)] px-5 text-[14px] font-medium text-[var(--inverse)] hover:bg-white"
              >
                {allComplete ? "Review lesson" : "Open lesson"}
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : null}
        </section>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px]">
        <Reveal as="section">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[12.5px] font-medium text-muted-foreground">
                Module progress
              </p>
              <h2 className="mt-2 font-display text-[26px] font-semibold tracking-[-0.03em]">
                Where you are
              </h2>
            </div>
            <Link
              href="/course"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--brand)]"
            >
              <span className="underline-slide">Curriculum</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {modulesWithLessons.map((module, index) => {
              const ready = module.lessons.filter((lesson) => lesson.available);
              const done = ready.filter((lesson) => isComplete(lesson.slug)).length;
              const modulePercent = ready.length ? (done / ready.length) * 100 : 0;
              const containsNext = ready.some((lesson) => lesson.number === nextLesson?.number);
              const accent = ["var(--logo-ts)", "var(--logo-go)", "var(--logo-rust)"][index % 3];

              return (
                <Link
                  key={module.id}
                  href={`/course#${module.id}`}
                  className={cn(
                    "panel panel-lift group relative overflow-hidden rounded-[var(--radius-card)] p-4 pt-5",
                    containsNext && "border-[var(--brand-border)]",
                  )}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ backgroundColor: accent }}
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-medium text-muted-foreground">
                      Module {String(module.number).padStart(2, "0")}
                    </span>
                    {ready.length > 0 ? (
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {hydrated ? done : "–"}/{ready.length} complete
                      </span>
                    ) : (
                      <Badge variant="soon" className="px-2 text-[10px]">
                        Soon
                      </Badge>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-[15px] font-semibold tracking-[-0.015em]">
                    {module.title}
                  </h3>
                  <div className="mt-3">
                    <ProgressBar value={modulePercent} className="h-1" label={`${module.title} progress`} />
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[11.5px] text-muted-foreground">
                      {module.lessons.length} lessons in module
                    </span>
                    <ArrowRight className="size-3 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>

        <Reveal as="aside">
          <div className="panel">
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5">
              <h2 className="text-[14.5px] font-semibold">Completed lessons</h2>
              <span className="grid size-5 place-items-center rounded-full bg-muted font-mono text-[10px] text-muted-foreground">
                {hydrated ? completedAvailable.length : 0}
              </span>
            </div>

            {completedAvailable.length === 0 ? (
              <div className="px-4 py-7 text-center">
                <span className="mx-auto grid size-9 place-items-center rounded-full bg-muted text-muted-foreground">
                  <BookOpen className="size-4" />
                </span>
                <p className="mt-3 text-[13.5px] font-medium">Nothing marked complete yet.</p>
                <p className="mx-auto mt-1 max-w-[210px] text-[12.5px] leading-5 text-muted-foreground">
                  Lesson 01 takes about eight minutes. The comparison does the heavy lifting.
                </p>
              </div>
            ) : (
              <div className="max-h-[380px] overflow-y-auto">
                {completedAvailable.map((lesson, index) => (
                  <Link
                    key={lesson.slug}
                    href={`/lessons/${lesson.slug}`}
                    className={cn(
                      "group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50",
                      index !== completedAvailable.length - 1 && "border-b border-border",
                    )}
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
                      <Check className="size-3" strokeWidth={2.5} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium">{lesson.title}</span>
                      <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground">
                        {String(lesson.number).padStart(2, "0")} · {lesson.minutes} min
                      </span>
                    </span>
                    <ArrowRight className="size-3 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="mt-3 panel rounded-[var(--radius-card)] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
                <Target className="size-3.5 text-[var(--brand)]" />
                Learning focus
              </p>
              <span className="font-mono text-[10px] text-muted-foreground">Saved</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-[var(--radius-row)] border border-border bg-muted/40 p-1">
              {(
                [
                  { id: "both", label: "Go + Rust" },
                  { id: "go", label: "Go" },
                  { id: "rust", label: "Rust" },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleFocusChange(option.id)}
                  className={cn(
                    "min-h-10 rounded-lg py-2 text-[12px] font-medium transition-all sm:min-h-0 sm:py-1.5",
                    focusLanguage === option.id
                      ? "bg-background text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <ProfileBackup />

          {completedAvailable.length > 0 ? (
            <div className="mt-3 rounded-[var(--radius-card)] border border-dashed border-border-strong bg-card/40 p-4">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-[var(--rust)]"
              >
                <RotateCcw className="size-3" />
                Reset progress
              </button>
            </div>
          ) : null}
        </Reveal>
      </div>
    </main>
  );
}

function MiniStat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string | number;
  suffix: string;
}) {
  return (
    <div className="px-2 first:pl-0 last:pr-0 sm:px-3">
      <p className="text-[11.5px] font-medium text-muted-foreground">
        {label}
      </p>
      <p className="mt-1.5 flex flex-wrap items-baseline gap-x-1 gap-y-0.5">
        <span className="text-[18px] font-semibold tracking-[-0.03em]">{value}</span>
        <span className="text-[11px] text-muted-foreground">{suffix}</span>
      </p>
    </div>
  );
}
