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
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { availableLessons, courseStats, modulesWithLessons } from "@/content/catalog";
import { getLesson } from "@/content/lessons";
import { cn } from "@/lib/utils";

const previewLesson = getLesson("objects-structs-enums");

const methodSteps = [
  {
    number: "01",
    title: "Start with TypeScript",
    description: "Name the concept in the language you already know.",
  },
  {
    number: "02",
    title: "Read the real idioms",
    description: "See how Go and Rust actually write it, not a word-for-word translation.",
  },
  {
    number: "03",
    title: "Understand the why",
    description: "Learn the rule behind the difference, so the compiler errors make sense.",
  },
];

export default function HomePage() {
  if (!previewLesson) {
    throw new Error("The lesson used by the home page is missing.");
  }

  return (
    <main>
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-55"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20 xl:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 py-1.5 pl-2.5 pr-3.5 text-[12px] font-medium text-muted-foreground shadow-sm backdrop-blur">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--brand)] opacity-30" />
                  <span className="relative inline-flex size-2 rounded-full bg-[var(--brand)]" />
                </span>
                A learning path for TypeScript developers
              </div>

              <h1 className="mt-6 text-balance text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[3.5rem] lg:text-[4.15rem]">
                You know <span className="text-[var(--ts)]">TypeScript</span>.
                <span className="mt-1 block">
                  Now learn <span className="text-[var(--go)]">Go</span> and{" "}
                  <span className="text-[var(--rust)]">Rust</span>.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-[17.5px] leading-7 text-muted-foreground sm:text-[18.5px] sm:leading-8">
                See the same concept side by side in TypeScript, Go and Rust. Learn the idiom once,
                then the reason behind it.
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
                  See the curriculum
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-[var(--success)]" />
                  {courseStats.availableLessons} complete lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-[var(--success)]" />
                  {availableLessons.length * 3} runnable examples
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-[var(--success)]" />
                  {courseStats.totalLessons}-lesson path
                </span>
              </div>
            </div>

            <HeroPreview />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Eyebrow>The method</Eyebrow>
              <h2 className="mt-4 max-w-sm text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.1]">
                One concept. Three languages. No context switching.
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-7 text-muted-foreground">
                Most courses teach one language at a time and hope you connect the dots. BeyondTS
                puts the three implementations next to each other while the idea is still fresh.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 font-mono text-[11.5px] text-muted-foreground">
                <span className="text-[var(--ts)]">TS</span>
                <ArrowRight className="size-3 opacity-40" />
                <span className="text-[var(--go)]">Go</span>
                <span className="text-muted-foreground">/</span>
                <span className="text-[var(--rust)]">Rust</span>
                <span className="ml-1 text-muted-foreground">same lesson</span>
              </div>
            </div>

            <div className="lg:pt-2">
              {methodSteps.map((step, index) => (
                <div
                  key={step.number}
                  className={cn(
                    "grid grid-cols-[40px_1fr] gap-4 py-6 sm:grid-cols-[64px_1fr] sm:gap-6",
                    index === 0 ? "border-t border-border" : "border-t border-border",
                    index === methodSteps.length - 1 && "border-b border-border",
                  )}
                >
                  <span className="pt-0.5 font-mono text-[12px] font-medium tracking-[0.12em] text-[var(--brand)]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{step.title}</h3>
                    <p className="mt-1.5 max-w-lg text-[15px] leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow>AI-native learning</Eyebrow>
              <h2 className="mt-4 max-w-md text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.35rem] sm:leading-[1.1]">
                AI can write the first draft. You learn to review it.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted-foreground">
                You do not need to type every line to learn Go or Rust. Use AI to generate a small
                variation, read why each unfamiliar line exists, then check it before you run it.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/prompts" className={buttonVariants({ size: "sm" })}>
                  <Bot className="size-3.5" />
                  Open AI study prompts
                </Link>
                <Link
                  href="/setup"
                  className={buttonVariants({ size: "sm", variant: "outline" })}
                >
                  Run code locally
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: <Code2 className="size-4" />,
                  title: "Generate",
                  body: "Ask for a small variation with a prompt that includes your TypeScript background.",
                },
                {
                  icon: <BookOpen className="size-4" />,
                  title: "Understand",
                  body: "Read the inline Why comments and the TypeScript comparison for every unfamiliar line.",
                },
                {
                  icon: <ShieldCheck className="size-4" />,
                  title: "Review",
                  body: "Check types, errors, ownership, security and real output before trusting the code.",
                },
              ].map((item, index) => (
                <div key={item.title} className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex items-center justify-between">
                    <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
                      {item.icon}
                    </span>
                    <span className="font-mono text-[10.5px] text-muted-foreground" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[14px] font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Live comparison"
          title="The same user. Three data models."
          description="A familiar TypeScript shape becomes a Go struct and a Rust enum. Watch the same idea take three different forms."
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

        <div className="mt-9">
          <CodeCompare comparison={previewLesson.comparison} fullWidth />
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3.5">
          <Info className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
          <p className="text-[13.5px] leading-5 text-muted-foreground">
            <span className="font-medium text-foreground">Not a one-to-one comparison: </span>
            TypeScript unions and Go constants are not closed at runtime. A Rust enum is. That is why
            adding a variant can break every match statement in your codebase, in a good way.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-card/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>The curriculum</Eyebrow>
              <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.1]">
                A path from hello world to backend services.
              </h2>
              <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted-foreground">
                {courseStats.availableLessons} complete lessons are ready, ordered from first
                program to backend services.
              </p>
            </div>
            <Link
              href="/course"
              className={buttonVariants({ variant: "outline", size: "sm", className: "w-fit" })}
            >
              View full curriculum
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {modulesWithLessons.map((module) => {
              const ready = module.lessons.filter((lesson) => lesson.available).length;
              return (
                <Link
                  key={module.id}
                  href={`/course#${module.id}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                      Module {String(module.number).padStart(2, "0")}
                    </span>
                    <Badge variant={ready > 0 ? "available" : "soon"} className="px-2 text-[10.5px]">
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
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-[#181512] text-[#f6f2ec]">
          <div className="grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12 lg:py-12">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8f8780]">
                <ShieldCheck className="size-3.5 text-[#5eead4]" aria-hidden="true" />
                Accuracy, not vibes
              </div>
              <h2 className="mt-4 max-w-xl text-balance text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                Compiled, not copy-pasted.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-6 text-[#b6afa8]">
                TypeScript is type-checked. Go and Rust are compiled. Every expected output is
                checked against real stdout.
              </p>
              <Link
                href="/about#accuracy"
                className="mt-5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#99f6e4] underline-offset-4 hover:underline"
              >
                How validation works
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="w-full rounded-xl border border-white/10 bg-white/[0.035] p-4 font-mono text-[12.5px] leading-6 text-[#cfc8c1] lg:min-w-[310px]">
              <div className="text-[#8f8780]">$ bun run validate:examples</div>
              <div className="mt-2 text-[#7dd3c7]">✓ TypeScript type-checked</div>
              <div className="text-[#7dd3c7]">✓ Go compiled &amp; executed</div>
              <div className="text-[#7dd3c7]">✓ Rust compiled &amp; executed</div>
              <div className="mt-2 border-t border-white/10 pt-2 text-[#8f8780]">
                {availableLessons.length * 3} examples passed
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">Ready when you are</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-5xl sm:leading-[1.05]">
            Start with the TypeScript you already know.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-[16.5px] leading-7 text-muted-foreground">
            Lesson one takes about eight minutes. No account, no setup, no distractions.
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
        </div>
      </section>
    </main>
  );
}

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-[var(--brand)]" aria-hidden="true" />
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.1]">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-[16px] leading-7 text-muted-foreground">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
