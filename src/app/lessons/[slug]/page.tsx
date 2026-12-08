import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  ChevronRight,
  Clock,
  Info,
  Languages,
  TriangleAlert,
} from "lucide-react";
import { CodeCompare } from "@/components/code-compare";
import { ExerciseCard } from "@/components/lesson/exercise-card";
import { LessonAiHelp } from "@/components/lesson/lesson-ai-help";
import { LessonFooter } from "@/components/lesson/lesson-footer";
import { LessonMobileContents, LessonSidebar } from "@/components/lesson/lesson-sidebar";
import { Quiz } from "@/components/lesson/quiz";
import { InlineCode } from "@/components/inline-code";
import { LanguageMark } from "@/components/language-mark";
import { Badge } from "@/components/ui/badge";
import {
  getModule,
  getNextAvailableLesson,
  getPreviousAvailableLesson,
} from "@/content/catalog";
import { getLesson, lessons } from "@/content/lessons";
import type { Language } from "@/content/lessons/types";
import { languageMeta } from "@/lib/languages";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return { title: "Lesson not found" };

  return {
    title: lesson.title,
    description: lesson.description,
    openGraph: {
      title: `${lesson.title} · BeyondTS`,
      description: lesson.description,
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const courseModule = getModule(lesson.moduleId);
  if (!courseModule) notFound();

  const previous = getPreviousAvailableLesson(lesson.slug);
  const next = getNextAvailableLesson(lesson.slug);

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[236px_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:block">
          <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-10 pr-1">
            <LessonSidebar currentSlug={lesson.slug} />
          </div>
        </aside>

        <article className="min-w-0 pb-6 pt-7 lg:py-12">
          <div className="mx-auto w-full max-w-[1120px]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted-foreground"
            >
              <Link href="/course" className="transition-colors hover:text-foreground">
                Course
              </Link>
              <ChevronRight className="size-3 text-muted-foreground" aria-hidden="true" />
              <Link
                href={`/course#${courseModule.id}`}
                className="transition-colors hover:text-foreground"
              >
                {courseModule.title}
              </Link>
              <ChevronRight className="size-3 text-muted-foreground" aria-hidden="true" />
              <span className="text-muted-foreground" aria-current="page">
                Lesson {String(lesson.number).padStart(2, "0")}
              </span>
            </nav>

            <header className="mt-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono text-[10px] tracking-[0.12em]">
                  Lesson {String(lesson.number).padStart(2, "0")}
                </Badge>
                <Badge variant="outline" className="font-mono text-[10px] tracking-[0.12em]">
                  Module {String(courseModule.number).padStart(2, "0")}
                </Badge>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {courseModule.title}
                </span>
              </div>

              <h1 className="mt-4 max-w-4xl text-balance text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
                {lesson.title}
              </h1>
              <p className="mt-4 max-w-3xl text-pretty text-[16.5px] leading-7 text-muted-foreground">
                {lesson.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      lesson.difficulty === "Beginner" && "bg-emerald-500",
                      lesson.difficulty === "Intermediate" && "bg-amber-500",
                      lesson.difficulty === "Advanced" && "bg-rose-500",
                    )}
                  />
                  {lesson.difficulty}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  {lesson.minutes} min
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Languages className="size-3.5" />
                  One concept · three languages
                </span>
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    What you&apos;ll leave with
                  </p>
                  <span className="font-mono text-[10px] text-muted-foreground">Objectives</span>
                </div>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-5">
                  {lesson.learn.map((item) => (
                    <li key={item} className="flex min-w-0 items-start gap-2.5 text-[13.5px] leading-5 text-muted-foreground">
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      <InlineCode text={item} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 lg:hidden">
                <LessonMobileContents currentSlug={lesson.slug} />
              </div>
            </header>

            <section id="typescript" className="mt-12 scroll-mt-24 border-t border-border pt-10">
              <LessonSectionHeader
                index="01"
                kicker="TypeScript first"
                title="Start from the model you already have."
              />
              <div className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <LanguageMark language="typescript" />
                  <span className="text-[13.5px] font-semibold">The TypeScript mental model</span>
                  <span className="ml-auto font-mono text-[9.5px] uppercase tracking-[0.13em] text-[var(--ts)]">
                    reference
                  </span>
                </div>
                <p className="mt-4 max-w-3xl text-[15px] leading-7 text-muted-foreground">
                  <InlineCode text={lesson.typescript.intro} />
                </p>
                <ul className="mt-5 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
                  {lesson.typescript.points.map((point) => (
                    <li
                      key={point}
                      className="flex min-w-0 items-start gap-2.5 text-[13.5px] leading-6 text-muted-foreground"
                    >
                      <span className="mt-[9px] size-1 shrink-0 rounded-full bg-[var(--ts)]" />
                      <InlineCode text={point} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="comparison" className="mt-12 scroll-mt-24 border-t border-border pt-10">
              <LessonSectionHeader
                index="02"
                kicker="Side by side"
                title="The same program, three ways."
              />
              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-muted-foreground">
                <InlineCode text={lesson.comparison.problem} />
              </p>
              <div className="mt-6">
                <CodeCompare comparison={lesson.comparison} />
              </div>
              {lesson.comparison.note ? (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3.5">
                  <Info className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                  <p className="text-[13.5px] leading-6 text-muted-foreground">
                    <span className="font-medium text-foreground">Read this carefully: </span>
                    <InlineCode text={lesson.comparison.note} />
                  </p>
                </div>
              ) : null}
            </section>

            <section id="differences" className="mt-12 scroll-mt-24 border-t border-border pt-10">
              <LessonSectionHeader
                index="03"
                kicker="Read the differences"
                title="Same result, different rules."
              />
              <div className="mt-6 grid gap-4 xl:grid-cols-2">
                <DifferenceCard
                  language="go"
                  title="What changes in Go"
                  summary={lesson.differences.go.summary}
                  points={lesson.differences.go.points}
                />
                <DifferenceCard
                  language="rust"
                  title="What changes in Rust"
                  summary={lesson.differences.rust.summary}
                  points={lesson.differences.rust.points}
                />
              </div>
              {lesson.differences.caveat ? (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-border-strong bg-muted/35 px-4 py-3.5">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0 text-[var(--rust)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                      Where the comparison stops
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-6 text-muted-foreground">
                      <InlineCode text={lesson.differences.caveat} />
                    </p>
                  </div>
                </div>
              ) : null}
            </section>

            <LessonAiHelp
              title={lesson.title}
              description={lesson.description}
              code={lesson.comparison.code}
            />

            <section id="remember" className="mt-12 scroll-mt-24 border-t border-border pt-10">
              <LessonSectionHeader
                index="04"
                kicker="Remember this"
                title="The rules worth carrying forward."
              />
              <div className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {lesson.takeaways.map((takeaway, index) => (
                  <div key={takeaway} className="flex items-start gap-4 px-5 py-4 sm:px-6">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-[var(--success-border)] bg-[var(--success-soft)] font-mono text-[10px] text-[var(--success)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[14px] leading-6 text-muted-foreground">
                      <InlineCode text={takeaway} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="exercise" className="mt-12 scroll-mt-24 border-t border-border pt-10">
              <LessonSectionHeader
                index="05"
                kicker="Practice"
                title="Build the same thing yourself."
              />
              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-muted-foreground">
                Reading a comparison builds recognition. Writing the code builds the mental model.
                This exercise is small on purpose.
              </p>
              <div className="mt-6">
                <ExerciseCard exercise={lesson.exercise} lessonSlug={lesson.slug} />
              </div>
            </section>

            <section id="quiz" className="mt-12 scroll-mt-24 border-t border-border pt-10">
              <LessonSectionHeader
                index="06"
                kicker="Check yourself"
                title="Three questions, no pressure."
              />
              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-muted-foreground">
                Answer first, then read the explanation. The goal is to catch a wrong assumption
                before it becomes a compiler error.
              </p>
              <div className="mt-6">
                <Quiz questions={lesson.quiz} lessonSlug={lesson.slug} />
              </div>
            </section>

            <LessonFooter
              lessonSlug={lesson.slug}
              prev={
                previous
                  ? {
                      number: previous.number,
                      slug: previous.slug,
                      title: previous.title,
                    }
                  : undefined
              }
              next={
                next
                  ? {
                      number: next.number,
                      slug: next.slug,
                      title: next.title,
                    }
                  : undefined
              }
            />
          </div>
        </article>
      </div>
    </main>
  );
}

function LessonSectionHeader({
  index,
  kicker,
  title,
}: {
  index: string;
  kicker: string;
  title: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.17em] text-muted-foreground">
        <span className="text-[var(--brand)]">{index}</span>
        <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <h2 className="mt-3 max-w-3xl text-balance text-[26px] font-semibold tracking-[-0.03em] sm:text-[30px]">
        {title}
      </h2>
    </div>
  );
}

function DifferenceCard({
  language,
  title,
  summary,
  points,
}: {
  language: Extract<Language, "go" | "rust">;
  title: string;
  summary: string;
  points: string[];
}) {
  const meta = languageMeta[language];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="h-[2px] w-full opacity-80" style={{ backgroundColor: `var(${meta.cssVar})` }} />
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
        <LanguageMark language={language} />
        <div>
          <h3 className="text-[14.5px] font-semibold leading-tight">{title}</h3>
          <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground">
            {meta.label} idiom
          </p>
        </div>
        <span className="ml-auto font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
          {meta.short}
        </span>
      </div>
      <div className="px-5 py-5">
        <p className="text-[14.5px] font-medium leading-6">
          <InlineCode text={summary} />
        </p>
        <ul className="mt-4 space-y-3 border-t border-border pt-4">
          {points.map((point) => (
            <li key={point} className="flex min-w-0 items-start gap-2.5 text-[13.5px] leading-6 text-muted-foreground">
              <span
                className="mt-[9px] size-1.5 shrink-0 rounded-full opacity-70"
                style={{ backgroundColor: `var(${meta.cssVar})` }}
              />
              <InlineCode text={point} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
