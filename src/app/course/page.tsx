import type { Metadata } from "next";
import { Clock3, Layers3, ListChecks } from "lucide-react";
import { CourseCurriculum, CourseProgressSummary } from "@/components/course/course-curriculum";
import { availableLessons, courseStats } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Course",
  description:
    "The complete BeyondTS curriculum: six modules from first programs to practical Go and Rust backend development.",
};

export default function CoursePage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border bg-card/30">
        <div
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[320px] opacity-40"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-16">
            <div className="reveal">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="size-1 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                Curriculum
              </div>
              <h1 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl sm:leading-[1.03]">
                The path, module by module.
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-[16.5px] leading-7 text-muted-foreground">
                {availableLessons.length === courseStats.totalLessons
                  ? "All 34 lessons are ready. Start with lesson 01, or jump to the topic you need. Progress is saved in this browser."
                  : "Start with the ready lessons, or open the full path. Completed lessons are saved in this browser."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Layers3 className="size-3.5 text-[var(--brand)]" />
                  {courseStats.modules} modules
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ListChecks className="size-3.5 text-[var(--brand)]" />
                  {courseStats.totalLessons} lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-3.5 text-[var(--brand)]" />
                  {availableLessons.length === courseStats.totalLessons
                    ? "All ready"
                    : `${availableLessons.length} ready now`}
                </span>
              </div>
            </div>

            <div className="reveal reveal-delay-1">
              <CourseProgressSummary />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <CourseCurriculum />
      </div>
    </main>
  );
}
