import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Code2,
  Info,
  ShieldCheck,
} from "lucide-react";
import { HeroPreview } from "@/components/home/hero-preview";
import { CodeCompare } from "@/components/code-compare";
import { CountUp, Reveal, ScrollLine } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { availableLessons, courseStats, modulesWithLessons } from "@/content/catalog";
import { getLesson } from "@/content/lessons";

const previewLesson = getLesson("objects-structs-enums");

const methodSteps = [
  {
    number: "01",
    title: "Start with TypeScript",
    description: "Name the concept in the language you already know.",
  },
  {
    number: "02",
    title: "Read common Go and Rust patterns",
    description: "See how Go and Rust write it. The code follows each language's style.",
  },
  {
    number: "03",
    title: "Learn why it works",
    description: "Learn the rule behind the difference, so the compiler errors make sense.",
  },
];

export default function HomePage() {
  if (!previewLesson) {
    throw new Error("The lesson used by the home page is missing.");
  }

  return (
    <main>
      <section className="relative overflow-hidden border-b border-border hero-wash">
        <div
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-55"
          aria-hidden="true"
        />
        <div
          className="glow-drift pointer-events-none absolute -left-44 -top-44 size-[460px] rounded-full bg-[var(--logo-ts)]/[0.11] blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="glow-drift pointer-events-none absolute -right-48 top-10 size-[480px] rounded-full bg-[var(--logo-go)]/[0.09] blur-[150px] [animation-delay:-7s]"
          aria-hidden="true"
        />
        <div
          className="glow-drift pointer-events-none absolute -bottom-52 left-1/3 size-[420px] rounded-full bg-[var(--logo-rust)]/[0.08] blur-[150px] [animation-delay:-13s]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20 xl:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 py-1.5 pl-2.5 pr-3.5 text-[12.5px] font-medium text-muted-foreground shadow-sm backdrop-blur">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--brand)] opacity-30" />
                  <span className="relative inline-flex size-2 rounded-full bg-[var(--brand)]" />
                </span>
                A course for TypeScript developers
              </div>

              <h1 className="mt-6 text-balance text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[3.5rem] lg:text-[4.15rem]">
                You know <span className="text-[var(--ts)]">TypeScript</span>.
                <span className="mt-1 block">
                  Now learn <span className="text-[var(--go)]">Go</span> and{" "}
                  <span className="text-[var(--rust)]">Rust</span>.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-[17.5px] leading-7 text-muted-foreground sm:text-[18.5px] sm:leading-8">
                Compare the same concept in TypeScript, Go and Rust. Learn each
                language&apos;s style and the reason for it.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/lessons/why-go-and-rust"
                  className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
                >
                  Start learning
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/course"
                  className={buttonVariants({
                    size: "lg",
                    variant: "outline",
                    className: "w-full sm:w-auto",
                  })}
                >
                  <BookOpen className="size-4" />
                  See all lessons
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-[var(--success)]" />
                  <CountUp value={courseStats.availableLessons} /> complete lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-[var(--success)]" />
                  <CountUp value={availableLessons.length * 3} /> runnable examples
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-[var(--success)]" />
                  <CountUp value={courseStats.totalLessons} />
                  -lesson course
                </span>
              </div>
            </div>

            <HeroPreview />
          </div>
        </div>
      </section>

      <section className="border-b border-border band">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="kicker">How it works</p>
              <h2 className="mt-3 max-w-sm text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.1]">
                One concept. Three languages.
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-7 text-muted-foreground">
                Most courses teach one language at a time. BeyondTS shows all
                three versions together, so you can see what actually changes.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 font-mono text-[11.5px] text-muted-foreground">
                <span className="text-[var(--ts)]">TS</span>
                <ArrowRight className="size-3 opacity-40" />
                <span className="text-[var(--go)]">Go</span>
                <span className="text-muted-foreground">/</span>
                <span className="text-[var(--rust)]">Rust</span>
                <span className="ml-1 text-muted-foreground">same lesson</span>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <ol className="relative lg:pt-2">
                <span
                  className="absolute left-[15px] top-4 hidden h-[calc(100%-2rem)] w-px bg-border sm:block"
                  aria-hidden="true"
                >
                  <ScrollLine />
                </span>
                {methodSteps.map((step) => (
                  <li
                    key={step.number}
                    className="group relative grid grid-cols-[32px_1fr] gap-5 py-5 first:pt-0 last:pb-0 sm:grid-cols-[32px_1fr]"
                  >
                    <span className="relative z-10 grid size-8 place-items-center rounded-full border border-border bg-card font-mono text-[11px] text-muted-foreground transition-colors duration-200 group-hover:border-[var(--brand-border)] group-hover:text-[var(--brand)]">
                      {step.number}
                    </span>
                    <div className="pt-1">
                      <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-[15px] leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
            <Reveal>
              <p className="kicker">Learn with AI</p>
              <h2 className="mt-3 max-w-md text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.35rem] sm:leading-[1.1]">
                Let AI write code. Learn to review it.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted-foreground">
                You do not need to type every line to learn Go or Rust. Ask AI for
                a small change, read why it works, and check it before running.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/prompts" className={buttonVariants({ size: "sm" })}>
                  <Bot className="size-3.5" />
                  Open AI practice prompts
                </Link>
                <Link
                  href="/setup"
                  className={buttonVariants({ size: "sm", variant: "outline" })}
                >
                  Run code locally
                </Link>
              </div>
            </Reveal>

            <Reveal delay={90} className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: <Code2 className="size-4" />,
                  title: "Generate",
                  body: "Ask for a small change with a prompt that includes your TypeScript background.",
                },
                {
                  icon: <BookOpen className="size-4" />,
                  title: "Understand",
                  body: "Read the note on each line, including the TypeScript comparison.",
                },
                {
                  icon: <ShieldCheck className="size-4" />,
                  title: "Review",
                  body: "Check types, errors, ownership and real output before trusting the code.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="panel panel-lift rounded-[var(--radius-card)] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
                      {item.icon}
                    </span>
                    <span className="font-mono text-[10.5px] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[14px] font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            kicker="Live comparison"
            title="One user. Three data models."
            description="A familiar TypeScript shape becomes a Go struct and a Rust enum. Compare the same idea in three different forms."
            action={
              <Link
                href="/lessons/objects-structs-enums"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Open lesson 09
                <ArrowUpRight className="size-3.5" />
              </Link>
            }
          />
        </Reveal>

        <Reveal delay={90} className="mt-9">
          <CodeCompare comparison={previewLesson.comparison} fullWidth />
        </Reveal>

        <Reveal delay={160} className="mt-4">
          <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-border bg-card px-4 py-3.5">
            <Info className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
            <p className="text-[13.5px] leading-6 text-muted-foreground">
              <span className="font-medium text-foreground">Not a one-to-one comparison: </span>
              TypeScript unions and Go constants are not closed at runtime. A Rust
              enum is. That is why adding a variant can break every match
              statement in your codebase, in a good way.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border band">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="kicker">The path</p>
              <h2 className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.1]">
                From first programs to backend services.
              </h2>
              <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted-foreground">
                {courseStats.availableLessons} complete lessons are ready,
                ordered from first program to backend services.
              </p>
            </div>
            <Link
              href="/course"
              className={buttonVariants({ variant: "outline", size: "sm", className: "w-fit" })}
            >
              View all lessons
              <ArrowRight className="size-3.5" />
            </Link>
          </Reveal>

          <Reveal delay={90} className="mt-10 grid gap-3 md:grid-cols-2">
            {modulesWithLessons.map((module) => {
              const ready = module.lessons.filter((lesson) => lesson.available).length;
              return (
                <Link
                  key={module.id}
                  href={`/course#${module.id}`}
                  className="panel panel-lift group flex flex-col rounded-[var(--radius-card)] p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Module {String(module.number).padStart(2, "0")}
                    </span>
                    <Badge variant={ready > 0 ? "available" : "soon"}>
                      {ready > 0 ? `${ready} ready` : "In development"}
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em]">
                    {module.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-5 text-muted-foreground">
                    {module.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
                    <span className="text-[12.5px] text-muted-foreground">
                      {module.lessons.length} lessons
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                </Link>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-4 pt-12 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-[var(--radius-panel)] border border-[var(--inverse-border)] bg-[var(--inverse)] text-[var(--inverse-foreground)]">
          <span
            className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-[var(--logo-ts)]/25 blur-3xl"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -right-16 top-1/3 size-64 rounded-full bg-[var(--logo-go)]/20 blur-3xl"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-28 left-1/3 size-72 rounded-full bg-[var(--logo-rust)]/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12 lg:py-12">
            <div>
              <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[var(--inverse-muted)]">
                <ShieldCheck className="size-3.5 text-[var(--logo-go)]" aria-hidden="true" />
                We check every example
              </div>
              <h2 className="mt-4 max-w-xl text-balance text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                Compiled, not copy-pasted.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-6 text-[var(--inverse-muted)]">
                TypeScript is type-checked. Go and Rust are compiled. Every
                expected output is checked against real stdout.
              </p>
              <Link
                href="/about#accuracy"
                className="mt-5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--logo-go)]"
              >
                <span className="underline-slide">How we check the code</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="w-full rounded-[var(--radius-row)] border border-[var(--inverse-border)] bg-white/[0.04] p-4 font-mono text-[12.5px] leading-6 text-[var(--inverse-foreground)]/85 lg:min-w-[310px]">
              <div className="text-[var(--inverse-muted)]">$ bun run validate:examples</div>
              <div className="mt-2 text-[var(--logo-go)]">✓ TypeScript type-checked</div>
              <div className="text-[var(--logo-go)]">✓ Go compiled &amp; executed</div>
              <div className="text-[var(--logo-go)]">✓ Rust compiled &amp; executed</div>
              <div className="mt-2 border-t border-[var(--inverse-border)] pt-2 text-[var(--inverse-muted)]">
                {availableLessons.length * 3} examples passed
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="kicker justify-center">Ready when you are</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-5xl sm:leading-[1.05]">
            Start with the TypeScript you already know.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-[16.5px] leading-7 text-muted-foreground">
            Lesson one takes about eight minutes. No account, no setup, no
            distractions.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/lessons/why-go-and-rust"
              className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}
            >
              Start lesson 01
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/course"
              className={buttonVariants({
                size: "lg",
                variant: "ghost",
                className: "w-full sm:w-auto",
              })}
            >
              Browse all lessons
            </Link>
          </div>
          <p className="mt-4 text-[12.5px] text-muted-foreground">
            Progress is saved locally in your browser.
          </p>
        </Reveal>
      </section>
    </main>
  );
}

function SectionHeading({
  kicker,
  title,
  description,
  action,
}: {
  kicker: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="kicker">{kicker}</p>
        <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.1]">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-7 text-muted-foreground">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
