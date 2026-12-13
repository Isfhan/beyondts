import type { Metadata } from "next";
import { Clock3, Layers3, ListChecks } from "lucide-react";
import { CourseCurriculum, CourseProgressSummary } from "@/components/course/course-curriculum";
import { availableLessons, courseStats } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Course",
  description:
    "Learn Go and Rust in six modules, from your first program to backend projects.",
};

export default function CoursePage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border hero-wash">
        <div
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[320px] opacity-40"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-16">
            <div className="reveal">
              <p className="kicker">Curriculum</p>
              <h1 className="display mt-4 max-w-2xl text-[2.9rem] sm:text-[3.8rem] lg:text-[4.1rem]">
                Learn <span className="text-[var(--brand)]">one module</span> at a time.
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-[16.5px] leading-7 text-muted-foreground">
                {availableLessons.length === courseStats.totalLessons
                  ? "All 34 lessons are ready. Start at lesson 01 or choose a topic. Your progress is saved in this browser."
                  : "Start with the ready lessons or view the full path. Your progress is saved in this browser."}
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
