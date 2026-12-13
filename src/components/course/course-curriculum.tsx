"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  Lock,
} from "lucide-react";
import { availableLessons, courseStats, modulesWithLessons } from "@/content/catalog";
import { useProgress } from "@/components/progress-provider";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion";

export function CourseProgressSummary() {
  const { completed, hydrated } = useProgress();
  const completedAvailable = availableLessons.filter((lesson) => completed.includes(lesson.slug));
  const percent = availableLessons.length
    ? (completedAvailable.length / availableLessons.length) * 100
    : 0;
  const nextLesson =
    availableLessons.find((lesson) => !completed.includes(lesson.slug)) ?? availableLessons[0];

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-[var(--inverse)] text-[var(--inverse-foreground)] shadow-[7px_7px_0_var(--logo-go)]">
      <div className="language-line h-1" />
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--inverse-muted)]">
            Your progress
          </p>
          <span className="font-mono text-[10px] text-[var(--inverse-muted)]">
            Saved on this device
          </span>
        </div>

        <div className="mt-5 flex items-center gap-5">
          <ProgressRing
            value={hydrated ? percent : 0}
            size={94}
            strokeWidth={7}
            trackColor="rgb(255 255 255 / 0.16)"
            barColor="var(--logo-go)"
          >
            <div className="text-center">
              <span className="block text-[23px] font-semibold leading-none tracking-[-0.04em]">
                {hydrated ? Math.round(percent) : "–"}
                <span className="text-[12px] font-medium text-[var(--inverse-muted)]">%</span>
              </span>
            </div>
          </ProgressRing>
          <div className="min-w-0">
            <p className="text-[19px] font-semibold leading-tight tracking-[-0.025em]">
              {hydrated ? completedAvailable.length : "–"} of {availableLessons.length} lessons
            </p>
            <p className="mt-1.5 text-[13px] leading-5 text-[var(--inverse-muted)]">
              {hydrated && completedAvailable.length > 0
                ? "Keep going. The next comparison is waiting."
                : "Start with lesson 01. It takes about eight minutes."}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-start gap-3 border-t border-[var(--inverse-border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full min-w-0 sm:w-auto">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--inverse-muted)]">
              {completedAvailable.length === availableLessons.length ? "Review" : "Up next"}
            </p>
            <p className="mt-0.5 truncate text-[13.5px] font-medium">
              {nextLesson
                ? `${String(nextLesson.number).padStart(2, "0")} · ${nextLesson.title}`
                : "Curriculum"}
            </p>
          </div>
          {nextLesson ? (
            <Link
              href={`/lessons/${nextLesson.slug}`}
              className="press inline-flex h-9 w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--inverse-foreground)] px-4 text-[12.5px] font-semibold text-[var(--inverse)] sm:w-auto"
            >
              Continue
              <ArrowRight className="size-3.5" />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

type Filter = "all" | "available";

const moduleAccents = [
  {
    solid: "var(--logo-ts)",
    ink: "#ffffff",
    bar: "bg-[var(--logo-ts)]",
    rowHover: "transition-colors hover:bg-[var(--ts-soft)]/55",
  },
  {
    solid: "var(--logo-go)",
    ink: "#042a33",
    bar: "bg-[var(--logo-go)]",
    rowHover: "transition-colors hover:bg-[var(--go-soft)]/55",
  },
  {
    solid: "var(--logo-rust)",
    ink: "#ffffff",
    bar: "bg-[var(--logo-rust)]",
    rowHover: "transition-colors hover:bg-[var(--rust-soft)]/55",
  },
] as const;

export function CourseCurriculum() {
  const [filter, setFilter] = useState<Filter>("available");
  const { completed, hydrated, isComplete } = useProgress();

  const visibleModules = useMemo(
    () =>
      modulesWithLessons
        .map((module) => ({
          ...module,
          visibleLessons:
            filter === "available"
              ? module.lessons.filter((lesson) => lesson.available)
              : module.lessons,
        }))
        .filter((module) => module.visibleLessons.length > 0),
    [filter],
  );

  const completedCount = availableLessons.filter((lesson) => completed.includes(lesson.slug)).length;
  const allReady = courseStats.availableLessons === courseStats.totalLessons;

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-[19px] font-semibold tracking-[-0.02em]">Modules</h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            {completedCount}/{availableLessons.length} complete
          </span>
        </div>

        {!allReady ? (
          <div className="flex items-center gap-1 self-start rounded-full border border-border bg-card p-1 sm:self-auto" role="group" aria-label="Filter lessons">
            <FilterButton active={filter === "available"} onClick={() => setFilter("available")}>
              Ready now
              <span className="font-mono text-[10px]">{courseStats.availableLessons}</span>
            </FilterButton>
            <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>
              Full path
              <span className="font-mono text-[10px]">{courseStats.totalLessons}</span>
            </FilterButton>
          </div>
        ) : null}
      </div>

      <div className="mt-8 space-y-12">
        {visibleModules.map((module) => {
          const ready = module.lessons.filter((lesson) => lesson.available);
          const completedReady = ready.filter((lesson) => completed.includes(lesson.slug)).length;
          const modulePercent = ready.length ? (completedReady / ready.length) * 100 : 0;
          const accent = moduleAccents[(module.number - 1) % moduleAccents.length];

          return (
            <Reveal as="section" key={module.id} id={module.id} className="scroll-mt-24">
              <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
                <div className="flex gap-4">
                  <span
                    className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[7px] font-display text-[13px] font-semibold tracking-[-0.02em]"
                    style={{ backgroundColor: accent.solid, color: accent.ink }}
                    aria-hidden="true"
                  >
                    {String(module.number).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[23px] font-semibold tracking-[-0.03em]">{module.title}</h3>
                    <p className="mt-1.5 max-w-2xl text-[14.5px] leading-6 text-muted-foreground">
                      {module.description}
                    </p>
                    {ready.length > 0 ? (
                      <div className="mt-4 flex max-w-sm items-center gap-3 sm:hidden">
                        <ProgressBar
                          value={modulePercent}
                          className="h-1"
                          barClassName={accent.bar}
                          label={`${module.title} progress`}
                        />
                        <span className="whitespace-nowrap font-mono text-[10.5px] text-muted-foreground">
                          {hydrated ? completedReady : "–"}/{ready.length}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-8 sm:pl-0">
                  {ready.length > 0 ? (
                    <div className="hidden items-center gap-2.5 sm:flex">
                      <ProgressBar
                        value={modulePercent}
                        className="h-1 w-20"
                        barClassName={accent.bar}
                        label={`${module.title} progress`}
                      />
                      <span className="whitespace-nowrap font-mono text-[10.5px] text-muted-foreground">
                        {hydrated ? completedReady : "–"}/{ready.length} complete
                      </span>
                    </div>
                  ) : (
                    <Badge variant="soon">In development</Badge>
                  )}
                  <Badge variant={ready.length > 0 ? "available" : "soon"}>
                    {module.lessons.length} lessons
                  </Badge>
                </div>
              </div>

              <div className="panel relative mt-5 overflow-hidden rounded-[var(--radius-panel)]">
                <span
                  className="absolute inset-x-0 top-0 z-[1] h-[3px]"
                  style={{ backgroundColor: accent.solid }}
                  aria-hidden="true"
                />
                {module.visibleLessons.map((lesson, index) => {
                  const complete = hydrated && isComplete(lesson.slug);
                  const isLast = index === module.visibleLessons.length - 1;

                  const content = (
                    <div
                      className={cn(
                        "group grid gap-3 px-4 py-4 sm:grid-cols-[38px_1fr_auto] sm:items-center sm:gap-4 sm:px-5",
                        !isLast && "border-b border-border",
                        lesson.available ? accent.rowHover : "bg-muted/15",
                      )}
                    >
                      <div className="flex items-center gap-2 sm:block">
                        {complete ? (
                          <span className="grid size-7 place-items-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
                            <Check className="size-3.5" strokeWidth={2.5} />
                          </span>
                        ) : (
                          <span
                            className={cn(
                              "grid size-7 place-items-center rounded-full border font-mono text-[10.5px]",
                              lesson.available
                                ? "border-border-strong text-muted-foreground group-hover:border-[var(--brand)] group-hover:text-[var(--brand)]"
                                : "border-dashed border-border-strong text-muted-foreground",
                            )}
                          >
                            {String(lesson.number).padStart(2, "0")}
                          </span>
                        )}
                        <span className="text-[11.5px] text-muted-foreground sm:hidden">
                          {lesson.available
                            ? complete
                              ? "Completed"
                              : "Ready"
                            : "In development"}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <h4
                            className={cn(
                              "text-[15.5px] font-medium tracking-[-0.01em]",
                              lesson.available ? "text-foreground" : "text-muted-foreground",
                            )}
                          >
                            {lesson.title}
                          </h4>
                          {complete ? (
                            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--success)]">
                              <span className="size-1.5 rounded-full bg-[var(--success)]" aria-hidden="true" />
                              Complete
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 max-w-3xl text-[13.5px] leading-5 text-muted-foreground">
                          {lesson.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 pl-[46px] sm:justify-end sm:pl-0">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              lesson.difficulty === "Beginner" && "bg-[var(--success)]",
                              lesson.difficulty === "Intermediate" && "bg-[var(--warn)]",
                              lesson.difficulty === "Advanced" && "bg-[var(--rust)]",
                            )}
                          />
                          {lesson.difficulty}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                          <Clock className="size-3" />
                          {lesson.minutes} min
                        </span>
                        {lesson.available ? (
                          <span className="hidden size-7 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-[var(--brand-border)] group-hover:bg-[var(--brand-soft)] group-hover:text-[var(--brand)] sm:grid">
                            <ArrowRight className="size-3.5" />
                          </span>
                        ) : (
                          <span className="hidden size-7 place-items-center rounded-full border border-dashed border-border text-muted-foreground sm:grid">
                            <Lock className="size-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  );

                  return lesson.available ? (
                    <Link
                      key={lesson.slug}
                      href={`/lessons/${lesson.slug}`}
                      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div key={lesson.slug} aria-disabled="true">
                      {content}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] border border-dashed border-border-strong bg-card/50 px-5 py-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Compass className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" />
          <div>
            <p className="text-[14.5px] font-medium">
              {courseStats.availableLessons === courseStats.totalLessons
                ? "All lessons are ready."
                : "More lessons are on the way."}
            </p>
            <p className="mt-1 text-[13.5px] leading-5 text-muted-foreground">
              {courseStats.availableLessons === courseStats.totalLessons
                ? `All ${courseStats.totalLessons} lessons are ready. Start at lesson 01 or choose any topic.`
                : `${courseStats.totalLessons - courseStats.availableLessons} lessons are being written. Your progress is saved in this browser.`}
            </p>
          </div>
        </div>
        <Link
          href="/lessons/why-go-and-rust"
          className={buttonVariants({ size: "sm", variant: "outline", className: "shrink-0" })}
        >
          Start lesson 01
          <ArrowRight className="size-3.5" />
        </Link>
      </Reveal>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

