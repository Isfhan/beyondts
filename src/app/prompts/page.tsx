import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Check, ShieldAlert } from "lucide-react";
import { PromptBuilder } from "@/components/prompts/prompt-builder";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "AI study prompts",
  description:
    "Copy these prompts into any AI assistant to learn Go and Rust from TypeScript.",
};

export default function PromptsPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border hero-wash">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[300px] opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="kicker">AI study prompts</p>
            <h1 className="display mt-4 max-w-3xl text-[2.9rem] sm:text-[3.8rem] lg:text-[4.2rem]">
              Use any AI to learn{" "}
              <span className="text-[var(--go)]">Go</span> and{" "}
              <span className="text-[var(--rust)]">Rust</span>.
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-[16px] leading-7 text-muted-foreground">
              BeyondTS gives you ready-made prompts to copy into an AI assistant.
              They ask for simple words and clear TypeScript comparisons.
              BeyondTS does not send your code to an AI service.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Reveal>
          <PromptBuilder />
        </Reveal>

        <Reveal as="section" className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="kicker">How to learn with AI</p>
            <h2 className="display mt-4 max-w-sm text-[2.5rem] sm:text-[3rem]">
              Let AI write.
              <span className="block text-[var(--brand)]">You stay in control.</span>
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-7 text-muted-foreground">
              You do not need to type every line. You need to know what the code does,
              why each line is there, and what to check before you run it.
            </p>
            <div className="mt-5 grid gap-2 text-[12.5px] leading-5">
              <p className="rounded-lg border border-border border-l-[3px] border-l-[var(--logo-ts)] bg-card px-3 py-2">
                <span className="font-medium text-foreground">Learn:</span> syntax, errors,
                ownership, concurrent tasks, and code review.
              </p>
              <p className="rounded-lg border border-border border-l-[3px] border-l-[var(--logo-go)] bg-card px-3 py-2">
                <span className="font-medium text-foreground">Let AI handle:</span> repeated code,
                project setup, and first drafts. Always check the result.
              </p>
            </div>
          </div>

          <ol className="border-t border-border">
            {[
              {
                title: "Ask for a small change",
                body: "Use the Generate code prompt. Keep the task small.",
              },
              {
                title: "Read the line comments",
                body: "Open the lesson and read the notes for each line.",
              },
              {
                title: "Ask the AI to explain its choices",
                body: "Ask why each unfamiliar line exists and what TypeScript would do instead.",
              },
              {
                title: "Review, run and test",
                body: "Compile the code, run it, and test a few edge cases.",
              },
            ].map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[44px_1fr] gap-4 border-b border-border py-5 sm:grid-cols-[62px_1fr] sm:gap-5"
              >
                <span
                  className="font-display text-[1.65rem] font-semibold leading-none tracking-[-0.04em]"
                  style={{
                    color: ["var(--logo-ts)", "var(--logo-go)", "var(--logo-rust)", "var(--logo-ts)"][index],
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold">{step.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-6 text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal as="section"
          id="review-checklist"
          className="mt-10 scroll-mt-24 overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card shadow-[var(--shadow-soft)]"
        >
          <div className="language-line h-1" />
          <div className="bg-[var(--inverse)] px-5 py-5 text-[var(--inverse-foreground)] sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--inverse-muted)]">
                  Before you run it
                </p>
                <h2 className="display mt-2 text-[1.9rem] sm:text-[2.3rem]">
                  Check AI-written Go or Rust code
                </h2>
              </div>
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-[10.5px] text-[var(--inverse-foreground)]">
                Review checklist
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Types", "Does it compile? Are the types clear and correct?"],
                ["Errors", "Are errors handled? Did the AI use panic or unwrap?"],
                ["Ownership", "In Rust, does each clone, borrow, and lifetime make sense?"],
                ["Concurrent tasks", "In Go, is shared data safe? Are channels closed the right way?"],
                ["Security", "Is input checked? Could SQL injection or leaked secrets be a problem?"],
                ["Behavior", "Run the code. Check normal input, edge cases, and one failure."],
              ].map(([title, body]) => (
                <div key={title} className="rounded-[var(--radius-row)] border border-border bg-background/40 p-3.5">
                  <p className="flex items-center gap-2 text-[12px] font-medium">
                    <Check className="size-3.5 text-[var(--success)]" />
                    {title}
                  </p>
                  <p className="mt-1 text-[12px] leading-5 text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[12px] leading-5 text-muted-foreground">
              AI can write code that looks right but is wrong.
              This course helps you understand it and check it.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: <Bot className="size-4" />,
              title: "Pick a goal",
              body: "Choose a goal. The prompt tells the AI what to do and how to answer.",
              color: "var(--logo-ts)",
              ink: "#ffffff",
            },
            {
              icon: <Check className="size-4" />,
              title: "Add context",
              body: "Add your code, error, or topic. The prompt already says that you know TypeScript.",
              color: "var(--logo-go)",
              ink: "#042a33",
            },
            {
              icon: <ShieldAlert className="size-4" />,
              title: "Verify the answer",
              body: "AI can be wrong. Run the code, check the official docs, and never paste secrets into a prompt.",
              color: "var(--logo-rust)",
              ink: "#ffffff",
            },
          ].map((step, index) => (
            <div
              key={step.title}
              className="panel relative overflow-hidden rounded-[var(--radius-card)] p-5"
            >
              <span
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: step.color }}
                aria-hidden="true"
              />
              <span
                className="grid size-9 place-items-center rounded-lg"
                style={{ backgroundColor: step.color, color: step.ink }}
              >
                {step.icon}
              </span>
              <h2 className="mt-4 text-[15px] font-semibold">
                {index + 1}. {step.title}
              </h2>
              <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-8 flex flex-col items-start justify-between gap-4 panel px-5 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[14px] font-semibold">Want a lesson-specific prompt?</p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Every lesson has an AI help card with its code already included.
            </p>
          </div>
          <Link
            href="/lessons/why-go-and-rust"
            className={buttonVariants({ size: "sm", variant: "outline", className: "shrink-0" })}
          >
            Open a lesson
            <ArrowRight className="size-3.5" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
