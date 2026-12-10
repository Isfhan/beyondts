import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { LanguageMark } from "@/components/language-mark";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courseStats } from "@/content/catalog";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "See why TypeScript developers should learn Go and Rust. Learn how BeyondTS teaches the differences with verified examples.",
};

const method = [
  {
    number: "01",
    title: "Name the concept in TypeScript",
    description:
      "Each lesson starts with a familiar idea: a union type, a lookup or an error path. It assumes you already know how to program.",
  },
  {
    number: "02",
    title: "Show common Go and Rust code",
    description:
      "The Go and Rust versions use each language's common patterns, not direct translations. Each includes a complete program and its real output.",
  },
  {
    number: "03",
    title: "Explain the rule behind it",
    description:
      "The lessons explain design choices, not trivia. If a comparison does not fit, the lesson says so.",
  },
  {
    number: "04",
    title: "Check your understanding",
    description:
      "Short exercises and three-question quizzes check your understanding. You see explanations right away, and progress stays on your device.",
  },
];

const accuracyChecks = [
  "We type-check TypeScript examples with strict settings, then run them.",
  "We compile and run Go examples with the Go toolchain.",
  "We compile and run Rust examples with rustc.",
  "We compare actual stdout with the output shown in the lesson.",
  "We check curriculum details against every lesson file.",
];

export default function AboutPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-45"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div className="reveal">
              <Eyebrow>About BeyondTS</Eyebrow>
              <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[3.6rem]">
                BeyondTS: one course, three languages.
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-[17px] leading-7 text-muted-foreground">
                BeyondTS is for developers who know types, functions and async work. It does not
                reteach programming, but shows how ideas differ in TypeScript, Go and Rust.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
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
                    variant: "outline",
                    className: "w-full sm:w-auto",
                  })}
                >
                  See all lessons
                </Link>
              </div>
            </div>

            <div className="reveal reveal-delay-1">
              <BridgeDiagram />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <Eyebrow>Why these two?</Eyebrow>
            <h2 className="mt-4 max-w-sm text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.08]">
              Two languages. Two different strengths.
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-7 text-muted-foreground">
              Go and Rust are not TypeScript with extra features, and they solve different
              problems with different defaults. Learning both helps you compare trade-offs.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <LanguageReason
              language="go"
              title="Go: build backend services"
              body="Go is deliberately small, with a strong standard library, fast builds and built-in concurrency. It can be an easier move from TypeScript into backend work."
              points={["Fast compile and run cycles", "Clear error returns", "Simple deployment"]}
            />
            <LanguageReason
              language="rust"
              title="Rust: control without garbage collection"
              body="Rust offers performance and memory safety without a garbage collector. You must define ownership, which helps keep APIs safe as systems grow."
              points={["Ownership and borrowing", "Enums that model state", "Traits over inheritance"]}
            />
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card px-5 py-5 sm:px-6">
          <div className="flex items-start gap-3">
            <GitBranch className="mt-0.5 size-4 shrink-0 text-[var(--brand)]" />
            <p className="max-w-4xl text-[14px] leading-6 text-muted-foreground">
              <span className="font-medium text-foreground">TypeScript: </span>
              You know structural typing, discriminated unions, promises and value/reference behavior.
              These transfer. Its runtime does not. We focus there.
            </p>
          </div>
        </div>
      </section>

      <section id="method" className="scroll-mt-24 border-y border-border bg-card/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <Eyebrow>How we teach</Eyebrow>
              <h2 className="mt-4 max-w-sm text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.08]">
                Learn the reasons, not just the syntax.
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-7 text-muted-foreground">
                A useful comparison must be honest. Each lesson gives the practical rule, the
                trade-off and where a direct comparison would mislead you.
              </p>
              <div className="mt-6 flex items-center gap-2 text-[12.5px] text-muted-foreground">
                <Compass className="size-3.5 text-[var(--brand)]" />
                Made for working developers
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {method.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-border-strong"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--brand)]">
                      {item.number}
                    </span>
                    <span className="size-1.5 rounded-full bg-border-strong" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-[16px] font-semibold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="accuracy" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow>Code checks</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.08]">
              We verify every example.
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted-foreground">
              Code examples can become outdated, and copied code can hide errors. BeyondTS stores
              each example in typed content files and checks it with the real tools.
            </p>

            <ul className="mt-7 space-y-3">
              {accuracyChecks.map((check) => (
                <li key={check} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  <span className="text-[14px] leading-6 text-muted-foreground">{check}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <Badge variant="available">
                {courseStats.availableLessons * 3} examples checked
              </Badge>
              <Badge variant="outline">Strict TypeScript</Badge>
              <Badge variant="outline">Go toolchain</Badge>
              <Badge variant="outline">Rust stable</Badge>
            </div>

            <p className="mt-6 max-w-xl text-[13px] leading-5 text-muted-foreground">
              Validation checks compilation and output, not that one solution is the only common
              choice. Lessons cover trade-offs, and the repo&apos;s validator can be rerun.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <Terminal className="size-3.5" />
                validation
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                scripts/validate-examples.ts
              </span>
            </div>
            <div className="bg-[#151310] p-5 font-mono text-[12.5px] leading-6 text-[#cfc8c1]">
              <p className="text-[#8f8780]">$ bun run validate:examples</p>
              <p className="mt-3">
                <span className="text-[#7dd3c7]">✓</span> Curriculum and lesson files consistent
              </p>
              <p>
                <span className="text-[#7dd3c7]">✓</span> TypeScript: type-checked + executed
              </p>
              <p>
                <span className="text-[#7dd3c7]">✓</span> Go: compiled + executed
              </p>
              <p>
                <span className="text-[#7dd3c7]">✓</span> Rust: compiled + executed
              </p>
              <p>
                <span className="text-[#7dd3c7]">✓</span> Outputs match expected stdout
              </p>
              <div className="mt-4 border-t border-white/10 pt-3 text-[#8f8780]">
                <p>
                  {courseStats.availableLessons} lessons · {courseStats.availableLessons * 3}{" "}
                  examples · 3 languages
                </p>
                <p className="mt-1 text-[#7dd3c7]">
                  ✓ all examples passed
                </p>
              </div>
            </div>
            <div className="border-t border-border px-4 py-3 text-[12px] leading-5 text-muted-foreground">
              We also parse TypeScript examples and type-check them with strict settings before
              running them.
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <Eyebrow>Course limits</Eyebrow>
              <h2 className="mt-4 max-w-sm text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.5rem] sm:leading-[1.08]">
                A clear focus and clear limits.
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-7 text-muted-foreground">
                BeyondTS focuses on comparing languages. It does not replace official references or
                teach every framework.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <ScopeCard
                icon={<Layers className="size-4" />}
                title="What it is"
                items={[
                  "Lessons that teach Go and Rust concepts to TypeScript developers.",
                  "Complete, runnable examples with the reasons behind each common pattern.",
                  "A simple progress tracker that stays in your browser.",
                ]}
                positive
              />
              <ScopeCard
                icon={<ShieldCheck className="size-4" />}
                title="What it is not"
                items={[
                  "A replacement for the Rust Book, Go docs or TypeScript handbook.",
                  "A framework tutorial, benchmark or debate about which language is best.",
                  "A promise that every comparison matches exactly. Some do not.",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">Start learning</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            The first lesson is about eight minutes.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-7 text-muted-foreground">
            See a familiar TypeScript type in Go and Rust, then learn why each version is
            different. That is the whole method.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
              Explore all lessons
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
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

function BridgeDiagram() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card card-shadow">
      <div className="flex items-center justify-between border-b border-border bg-[var(--code-header)] px-4 py-3">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          How the comparisons work
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
          <span className="size-1 rounded-full bg-[var(--brand)]" />
          one concept
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-xl border border-[var(--ts-border)] bg-[var(--ts-soft)]/55 p-4">
          <div className="flex items-center gap-2.5">
            <LanguageMark language="typescript" />
            <div>
              <p className="text-[14px] font-semibold">TypeScript</p>
              <p className="text-[11.5px] text-muted-foreground">The language you know</p>
            </div>
            <span className="ml-auto font-mono text-[10px] text-[var(--ts)]">familiar</span>
          </div>
          <p className="mt-3 overflow-x-auto whitespace-nowrap rounded-md bg-card/70 px-3 py-2 font-mono text-[12px] text-muted-foreground">
            <span className="text-[var(--ts)]">type</span> User = {`{ ... }`}
          </p>
        </div>

        <div className="relative h-8" aria-hidden="true">
          <span className="absolute left-1/2 top-0 h-full w-px bg-border-strong" />
          <span className="absolute left-1/4 right-1/4 top-1/2 h-px bg-border-strong" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--go-border)] bg-[var(--go-soft)]/45 p-4">
            <div className="flex items-center gap-2">
              <LanguageMark language="go" size="sm" />
              <p className="text-[13px] font-semibold">Go</p>
              <span className="ml-auto font-mono text-[9.5px] text-[var(--go)]">explicit</span>
            </div>
            <p className="mt-3 overflow-x-auto whitespace-nowrap rounded-md bg-card/70 px-2.5 py-2 font-mono text-[11.5px] text-muted-foreground">
              <span className="text-[var(--go)]">struct</span> User
            </p>
          </div>
          <div className="rounded-xl border border-[var(--rust-border)] bg-[var(--rust-soft)]/45 p-4">
            <div className="flex items-center gap-2">
              <LanguageMark language="rust" size="sm" />
              <p className="text-[13px] font-semibold">Rust</p>
              <span className="ml-auto font-mono text-[9.5px] text-[var(--rust)]">precise</span>
            </div>
            <p className="mt-3 overflow-x-auto whitespace-nowrap rounded-md bg-card/70 px-2.5 py-2 font-mono text-[11.5px] text-muted-foreground">
              <span className="text-[var(--rust)]">struct</span> User
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-[12px] text-muted-foreground">
          <LanguageMark language="typescript" size="sm" />
          <ArrowRight className="size-3 text-muted-foreground" />
          <LanguageMark language="go" size="sm"  />
          <LanguageMark language="rust" size="sm"  />
          <span className="ml-1">Same idea. Different code in each language.</span>
        </div>
      </div>
    </div>
  );
}

function LanguageReason({
  language,
  title,
  body,
  points,
}: {
  language: "go" | "rust";
  title: string;
  body: string;
  points: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2.5">
        <LanguageMark language={language} />
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
          {language === "go" ? "The practical choice" : "For precise control"}
        </span>
      </div>
      <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.02em]">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">{body}</p>
      <ul className="mt-4 space-y-2 border-t border-border pt-4">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: `var(--${language})` }}
              aria-hidden="true"
            />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ScopeCard({
  icon,
  title,
  items,
  positive = false,
}: {
  icon: ReactNode;
  title: string;
  items: string[];
  positive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5",
        positive ? "border-[var(--brand-border)] bg-[var(--brand-soft)]/30" : "border-border bg-card",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 text-[13.5px] font-semibold",
          positive ? "text-[var(--brand-strong)]" : "text-foreground",
        )}
      >
        {icon}
        {title}
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[13px] leading-5 text-muted-foreground">
            <span
              className={cn(
                "mt-2 size-1 shrink-0 rounded-full",
                positive ? "bg-[var(--brand)]" : "bg-border-strong",
              )}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
