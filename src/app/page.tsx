import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Code2,
  Info,
  ShieldCheck,
} from "lucide-react";
import { HeroPreview } from "@/components/home/hero-preview";
import { CodeCompare } from "@/components/code-compare";
import { LanguageMark } from "@/components/language-mark";
import { CountUp, Reveal } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { availableLessons, courseStats, modulesWithLessons } from "@/content/catalog";
import { getLesson } from "@/content/lessons";

const previewLesson = getLesson("objects-structs-enums");

const moduleAccents = ["var(--logo-ts)", "var(--logo-go)", "var(--logo-rust)"] as const;

const methodSteps = [
  {
    number: "01",
    title: "Start with TypeScript",
    description: "Name the concept in the language you already know.",
    color: "var(--logo-ts)",
  },
  {
    number: "02",
    title: "Read common Go and Rust patterns",
    description: "See how Go and Rust write it. The code follows each language's style.",
    color: "var(--logo-go)",
  },
  {
    number: "03",
    title: "Learn why it works",
    description: "Learn the rule behind the difference, so the compiler errors make sense.",
    color: "var(--logo-rust)",
  },
];

const ecosystemCards = [
  {
    language: "typescript" as const,
    number: "01",
    label: "TypeScript",
    tag: "Your reference",
    copy: "Types on top of JavaScript, shipped everywhere. This is the translation layer for everything that follows.",
    photo: "/photos/silicon-chip.jpg",
    alt: "Macro photograph of a silicon processor chip on a blue circuit board",
    accent: "var(--logo-ts)",
  },
  {
    language: "go" as const,
    number: "02",
    label: "Go",
    tag: "Simple by design",
    copy: "Explicit code, quick builds, and concurrency that stays readable when the service grows.",
    photo: "/photos/network-cables.jpg",
    alt: "Cyan fibre-optic cables plugged into a rack of network switches",
    accent: "var(--logo-go)",
  },
  {
    language: "rust" as const,
    number: "03",
    label: "Rust",
    tag: "Precise by default",
    copy: "Ownership, pattern matching, and zero-cost abstractions, checked before the code ever runs.",
    photo: "/photos/precision-lens.jpg",
    alt: "Close-up of a cinema camera lens with geared focus rings",
    accent: "var(--logo-rust)",
  },
];

const aiSteps = [
  {
    icon: <Code2 className="size-4" />,
    title: "Generate",
    body: "Ask for a small change with a prompt that includes your TypeScript background.",
    color: "var(--logo-ts)",
  },
  {
    icon: <BookOpen className="size-4" />,
    title: "Understand",
    body: "Read the note on each line, including the TypeScript comparison.",
    color: "var(--logo-go)",
  },
  {
    icon: <ShieldCheck className="size-4" />,
    title: "Review",
    body: "Check types, errors, ownership and real output before trusting the code.",
    color: "var(--logo-rust)",
  },
];

export default function HomePage() {
  if (!previewLesson) {
    throw new Error("The lesson used by the home page is missing.");
  }

  return (
    <main>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-12">
          <div className="flex items-center justify-between gap-4 font-mono text-[10.5px] text-muted-foreground">
            <span>Field guide / 01</span>
            <span className="hidden sm:inline">TypeScript → Go → Rust</span>
            <span>{courseStats.availableLessons} lessons</span>
          </div>

          <div className="mt-8 grid items-center gap-14 lg:mt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-medium text-muted-foreground">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--brand)] opacity-30" />
                  <span className="relative inline-flex size-2 rounded-full bg-[var(--brand)]" />
                </span>
                A course for TypeScript developers
              </div>

              <h1 className="display mt-6 text-[3.4rem] leading-[0.9] sm:text-[4.7rem] lg:text-[4.9rem] xl:text-[5.5rem]">
                You know
                <span className="block text-[var(--ts)]">TypeScript.</span>
                <span className="mt-5 block">Now learn</span>
                <span className="block">
                  <span className="text-[var(--go)]">Go</span> and{" "}
                  <span className="text-[var(--rust)]">Rust</span>.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-pretty text-[17px] leading-7 text-muted-foreground sm:text-[18px] sm:leading-8">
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
            </div>

            <div className="relative px-1 pr-3 pb-4 sm:px-4 lg:px-0">
              <HeroPreview />
              <div
                className="absolute left-1 -top-6 grid size-20 -rotate-[8deg] place-items-center rounded-full border border-foreground bg-[var(--logo-rust)] text-center font-mono text-[8.5px] font-semibold leading-[1.4] text-white shadow-[4px_4px_0_var(--foreground)] sm:-left-7 sm:-top-7 sm:size-24 sm:text-[9.5px]"
                aria-hidden="true"
              >
                3 languages
                <br />
                1 concept
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden border-y border-border bg-border sm:grid-cols-4">
            {[
              { value: courseStats.availableLessons, label: "complete lessons" },
              { value: availableLessons.length * 3, label: "runnable examples" },
              { value: courseStats.modules, label: "modules, start to finish" },
              { value: 3, label: "languages, one lesson" },
            ].map((stat) => (
              <div key={stat.label} className="bg-background px-4 py-5 sm:px-5">
                <p className="display text-[2rem] leading-none sm:text-[2.4rem]">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-2 font-mono text-[10.5px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        className="ticker border-b border-border bg-[var(--inverse)] py-3 text-[var(--inverse-foreground)]"
        aria-hidden="true"
      >
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center gap-7 pr-7 font-mono text-[11px] tracking-[0.08em]"
            >
              <span className="text-[var(--on-inverse-ts)]">TypeScript</span>
              <span className="text-[var(--inverse-muted)]">→</span>
              <span className="text-[var(--on-inverse-go)]">Go</span>
              <span className="text-[var(--inverse-muted)]">→</span>
              <span className="text-[var(--on-inverse-rust)]">Rust</span>
              <span className="text-[var(--inverse-muted)]">/</span>
              <span>one concept, three models</span>
              <span className="text-[var(--on-inverse-ts)]">✳</span>
              <span>102 checked examples</span>
              <span className="text-[var(--on-inverse-go)]">✳</span>
              <span>34 lessons</span>
              <span className="text-[var(--on-inverse-rust)]">✳</span>
            </div>
          ))}
        </div>
      </div>

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <p className="kicker">The method</p>
              <h2 className="display mt-5 text-[3.1rem] sm:text-[4rem]">
                One concept.
                <br />
                <span className="text-outline">Three</span> languages.
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-7 text-muted-foreground">
                Most courses teach one language at a time. BeyondTS shows all
                three versions together, so you can see what actually changes.
              </p>
              <div className="mt-8 inline-flex items-center gap-3 border border-border-strong bg-card px-4 py-2.5 font-mono text-[11.5px]">
                <span className="text-[var(--ts)]">TS</span>
                <span className="text-muted-foreground">→</span>
                <span className="text-[var(--go)]">GO</span>
                <span className="text-muted-foreground">/</span>
                <span className="text-[var(--rust)]">RS</span>
                <span className="ml-2 border-l border-border pl-3 text-muted-foreground">
                  same lesson
                </span>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <ol className="border-t border-border-strong">
                {methodSteps.map((step) => (
                  <li
                    key={step.number}
                    className="group grid grid-cols-[2.75rem_1fr_auto] items-start gap-4 border-b border-border py-7 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-6"
                  >
                    <span className="display pt-1 text-[1.7rem] text-muted-foreground/40 transition-colors duration-300 group-hover:text-foreground sm:text-[2rem]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.3rem] font-semibold tracking-[-0.03em] sm:text-[1.4rem]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-[14.5px] leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    <span
                      className="mt-2 hidden size-2.5 rounded-[2px] sm:block"
                      style={{ backgroundColor: step.color }}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="kicker">Three ecosystems</p>
              <h2 className="display mt-5 max-w-2xl text-[3.1rem] sm:text-[4rem]">
                One idea. <span className="text-outline">Three</span> native homes.
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-7 text-muted-foreground lg:max-w-xs lg:text-right">
              Each language has a different centre of gravity. Learn the shape of
              all three before you pick a favourite.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {ecosystemCards.map((card, index) => (
              <Reveal key={card.language} delay={index * 80}>
                <article className="group relative isolate overflow-hidden rounded-[var(--radius-card)] border border-border-strong bg-[var(--inverse)]">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={card.photo}
                      alt={card.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover brightness-110 grayscale transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 mix-blend-color"
                      style={{ backgroundColor: card.accent }}
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between p-5 text-white sm:p-6">
                      <div className="flex items-start justify-between">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/60">
                          Plate {card.number}
                        </span>
                        <LanguageMark language={card.language} tone="onColor" size="lg" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                          {card.tag}
                        </p>
                        <h3 className="mt-2 font-display text-[2.1rem] font-semibold leading-none tracking-[-0.04em]">
                          {card.label}
                        </h3>
                        <p className="mt-3 max-w-[19rem] text-[13.5px] leading-6 text-white/75">
                          {card.copy}
                        </p>
                        <span
                          className="mt-5 block h-[3px] w-9"
                          style={{ backgroundColor: card.accent }}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-4 text-right font-mono text-[10px] text-muted-foreground">
            Photographs: Jimmy Chan, Brett Sayles, Pixabay ·{" "}
            <a
              href="https://www.pexels.com/license/"
              className="underline decoration-border-strong underline-offset-2 transition-colors hover:text-foreground"
            >
              Pexels
            </a>
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--inverse)] text-[var(--inverse-foreground)]">
        <div className="language-line h-1.5" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <Reveal>
            <p className="kicker text-[var(--on-inverse-go)]">Learn with AI</p>
            <h2 className="display mt-5 text-[2.9rem] sm:text-[3.8rem]">
              Let AI write code.
              <br />
              <span className="text-[var(--on-inverse-go)]">Learn to review it.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-7 text-[var(--inverse-muted)]">
              You do not need to type every line to learn Go or Rust. Ask AI for
              a small change, read why it works, and check it before running.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/prompts"
                className="press inline-flex h-11 items-center gap-2 rounded-full bg-[var(--inverse-foreground)] px-5 text-[14px] font-semibold text-[var(--inverse)]"
              >
                <Bot className="size-4" />
                Open AI practice prompts
              </Link>
              <Link
                href="/setup"
                className="press inline-flex h-11 items-center gap-2 rounded-full border border-[var(--inverse-border)] px-5 text-[14px] font-medium text-[var(--inverse-foreground)] hover:bg-white/5"
              >
                Run code locally
              </Link>
            </div>
          </Reveal>

          <Reveal delay={90} className="grid border border-[var(--inverse-border)] sm:grid-cols-3">
            {aiSteps.map((item, index) => (
              <div
                key={item.title}
                className="relative border-b border-[var(--inverse-border)] p-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <span className="absolute right-4 top-4 font-mono text-[10px] text-[var(--inverse-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid size-9 place-items-center rounded-lg border border-[var(--inverse-border)] bg-white/5">
                  {item.icon}
                </span>
                <h3 className="mt-8 font-display text-[1.15rem] font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-5 text-[var(--inverse-muted)]">
                  {item.body}
                </p>
                <span
                  className="mt-5 block h-[3px] w-8"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border band">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="kicker">Live comparison</p>
              <h2 className="display mt-5 text-[3rem] sm:text-[4rem]">
                One user.
                <br />
                Three data models.
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-7 text-muted-foreground">
                A familiar TypeScript shape becomes a Go struct and a Rust enum.
                Compare the same idea in three different forms.
              </p>
            </div>
            <Link
              href="/lessons/objects-structs-enums"
              className="group inline-flex items-center gap-3 justify-self-start lg:justify-self-end"
            >
              <span className="font-mono text-[11px] text-muted-foreground">
                Open lesson 09
              </span>
              <span className="grid size-12 place-items-center rounded-full border border-border-strong bg-card transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={90} className="mt-10">
            <CodeCompare comparison={previewLesson.comparison} fullWidth />
          </Reveal>

          <Reveal delay={160} className="mt-5 flex items-start gap-3 border-l-2 border-[var(--brand)] bg-card px-4 py-4">
            <Info className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
            <p className="text-[13.5px] leading-6 text-muted-foreground">
              <span className="font-medium text-foreground">Not a one-to-one comparison: </span>
              TypeScript unions and Go constants are not closed at runtime. A Rust
              enum is. That is why adding a variant can break every match
              statement in your codebase, in a good way.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="kicker">The path</p>
            <h2 className="display mt-5 max-w-2xl text-[3.1rem] sm:text-[4rem]">
              From first programs to backend services.
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-7 text-muted-foreground">
              {courseStats.availableLessons} complete lessons are ready, ordered
              from first program to backend services.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-mono text-[10.5px] text-muted-foreground">
              06 modules / 34 lessons
            </span>
            <Link
              href="/course"
              className={buttonVariants({ variant: "outline", size: "sm", className: "w-fit" })}
            >
              View all lessons
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={90} className="mt-10 grid gap-4 md:grid-cols-2">
          {modulesWithLessons.map((module, index) => {
            const ready = module.lessons.filter((lesson) => lesson.available).length;
            const number = String(module.number).padStart(2, "0");
            const accent = moduleAccents[index % moduleAccents.length];
            return (
              <Link
                key={module.id}
                href={`/course#${module.id}`}
                className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-lift)]"
              >
                <span
                  className="absolute inset-x-0 top-0 h-[3px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                    <span
                      className="size-2 rounded-[2px]"
                      style={{ backgroundColor: accent }}
                      aria-hidden="true"
                    />
                    Module {number}
                  </span>
                  <span
                    className="display text-[2.4rem] leading-none text-transparent transition-colors duration-300 group-hover:text-foreground"
                    style={{ WebkitTextStroke: `1px ${accent}` }}
                    aria-hidden="true"
                  >
                    {number}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[1.45rem] font-semibold tracking-[-0.03em]">
                  {module.title}
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-6 text-muted-foreground">
                  {module.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <Badge variant={ready > 0 ? "available" : "soon"}>
                    {ready > 0 ? `${ready} ready` : "In development"}
                  </Badge>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                    {module.lessons.length} lessons
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-[var(--radius-panel)] bg-[var(--inverse)] text-[var(--inverse-foreground)]">
          <div className="language-line h-[3px]" />
          <div className="grid gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-14">
            <div>
              <p className="kicker text-[var(--on-inverse-go)]">Quality check</p>
              <h2 className="display mt-5 text-[2.7rem] sm:text-[3.4rem]">
                Compiled,
                <br />
                not copy-pasted.
              </h2>
              <p className="mt-4 max-w-lg text-[14.5px] leading-6 text-[var(--inverse-muted)]">
                TypeScript is type-checked. Go and Rust are compiled. Every
                expected output is checked against real stdout.
              </p>
              <Link
                href="/about#accuracy"
                className="mt-6 inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--on-inverse-go)]"
              >
                <span className="underline-slide">How we check the code</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="rounded-[var(--radius-row)] border border-[var(--inverse-border)] bg-black/30 p-4 font-mono text-[12.5px] leading-6 text-[var(--inverse-foreground)]/85">
              <div className="text-[var(--inverse-muted)]">$ bun run validate:examples</div>
              <div className="mt-2 text-[var(--on-inverse-go)]">✓ TypeScript type-checked</div>
              <div className="text-[var(--on-inverse-go)]">✓ Go compiled &amp; executed</div>
              <div className="text-[var(--on-inverse-go)]">✓ Rust compiled &amp; executed</div>
              <div className="mt-2 border-t border-[var(--inverse-border)] pt-2 text-[var(--inverse-muted)]">
                {availableLessons.length * 3} examples passed
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[var(--stage)] text-[var(--stage-foreground)]">
        <div
          className="pointer-events-none absolute -right-32 -top-32 size-[30rem] rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-12 -top-12 size-[18rem] rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <Reveal>
              <p className="font-mono text-[11.5px] text-[var(--stage-muted)]">
                Lesson 01 / 8 minutes
              </p>
              <h2 className="display mt-5 max-w-3xl text-[3rem] sm:text-[4.4rem] lg:text-[5rem]">
                Start with the TypeScript you already know.
              </h2>
              <p className="mt-5 max-w-lg text-[16px] leading-7 text-[var(--stage-muted)]">
                No account, no setup, no distractions. Just one idea, seen three
                ways, and the reason each version works.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <Link
                href="/lessons/why-go-and-rust"
                aria-label="Start lesson 01"
                className="group grid size-28 place-items-center rounded-full bg-[var(--stage-foreground)] text-[var(--stage)] transition-transform duration-300 hover:scale-105 sm:size-36"
              >
                <ArrowRight className="size-10 transition-transform duration-300 group-hover:translate-x-1.5 sm:size-12" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/lessons/why-go-and-rust"
              className="press inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--stage-foreground)] px-6 text-[15px] font-semibold text-[var(--stage)]"
            >
              Start lesson 01
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/course"
              className="press inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-[15px] font-medium text-[var(--stage-foreground)] hover:bg-white/10"
            >
              Browse all lessons
            </Link>
            <span className="font-mono text-[11px] text-[var(--stage-muted)] sm:ml-auto">
              Progress stays in this browser
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
