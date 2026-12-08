"use client";

import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, ListTree } from "lucide-react";
import { availableLessons, courseStats, modulesWithLessons } from "@/content/catalog";
import { useProgress } from "@/components/progress-provider";
import { ProgressBar } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function LessonSidebar({ currentSlug }: { currentSlug: string }) {
  return <LessonNavContent currentSlug={currentSlug} />;
}

export function LessonMobileContents({ currentSlug }: { currentSlug: string }) {
  const { completed, hydrated } = useProgress();
  const completedCount = availableLessons.filter((lesson) => completed.includes(lesson.slug)).length;

  return (
    <details className="group overflow-hidden rounded-xl border border-border bg-card lg:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2.5 px-4 py-3.5 text-[14px] font-medium [&::-webkit-details-marker]:hidden">
        <ListTree className="size-4 text-muted-foreground" />
        Course contents
        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
          {hydrated ? completedCount : "–"}/{availableLessons.length}
        </span>
        <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="max-h-[60vh] overflow-y-auto border-t border-border p-3">
        <LessonNavContent currentSlug={currentSlug} compact />
      </div>
    </details>
  );
}

function LessonNavContent({
  currentSlug,
  compact = false,
}: {
  currentSlug: string;
  compact?: boolean;
}) {
  const { completed, hydrated, isComplete } = useProgress();
  const completedCount = availableLessons.filter((lesson) => completed.includes(lesson.slug)).length;
  const percent = (completedCount / availableLessons.length) * 100;

  return (
    <nav aria-label="Course contents" className={cn(!compact && "text-[14px]")}>
      {!compact ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Course contents
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {hydrated ? completedCount : "–"}/{availableLessons.length}
            </span>
          </div>
          <div className="mt-2.5">
            <ProgressBar value={hydrated ? percent : 0} className="h-1" label="Course progress" />
          </div>
          <Link
            href="/course"
            className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Curriculum overview
            <ArrowUpRight className="size-3" />
          </Link>
        </>
      ) : null}

      <div className={cn("space-y-4", compact ? "mt-1" : "mt-6")}>
        {modulesWithLessons
          .filter((module) => module.lessons.some((lesson) => lesson.available))
          .map((module) => {
            const ready = module.lessons.filter((lesson) => lesson.available);
            return (
              <div key={module.id}>
                <div className="flex items-center gap-2 px-2">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {String(module.number).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-muted-foreground">
                    {module.title}
                  </span>
                </div>

                <div className="mt-1 space-y-0.5">
                  {ready.map((lesson) => {
                    const current = lesson.slug === currentSlug;
                    const complete = isComplete(lesson.slug);
                    return (
                      <Link
                        key={lesson.slug}
                        href={`/lessons/${lesson.slug}`}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "group flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-[13px] leading-5 transition-colors",
                          current
                            ? "bg-[var(--brand-soft)] font-medium text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border font-mono text-[10px]",
                            complete
                              ? "border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)]"
                              : current
                                ? "border-[var(--brand-border)] bg-card text-[var(--brand)]"
                                : "border-border text-muted-foreground",
                          )}
                        >
                          {complete ? (
                            <Check className="size-3" strokeWidth={3} />
                          ) : (
                            String(lesson.number).padStart(2, "0")
                          )}
                        </span>
                        <span className="line-clamp-2">{lesson.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
      </div>

      <div className="mt-5 border-t border-border pt-3">
        <Link
          href="/course"
          className="flex items-center justify-between gap-2 px-2 py-1 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>{courseStats.totalLessons} lessons in the full path</span>
          <ArrowUpRight className="size-3" />
        </Link>
      </div>
    </nav>
  );
}
