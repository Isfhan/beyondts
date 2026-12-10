import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Check, ShieldAlert } from "lucide-react";
import { PromptBuilder } from "@/components/prompts/prompt-builder";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "AI study prompts",
  description:
    "Copy these prompts into any AI assistant to learn Go and Rust from TypeScript.",
};

export default function PromptsPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border bg-card/30">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[300px] opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="size-1 rounded-full bg-[var(--brand)]" aria-hidden="true" />
              AI study prompts
            </div>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.02]">
              Use any AI to learn Go and Rust.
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
        <PromptBuilder />

        <section className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="size-1 rounded-full bg-[var(--brand)]" aria-hidden="true" />
              How to learn with AI
            </div>
            <h2 className="mt-4 max-w-sm text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.25rem] sm:leading-[1.1]">
              Let AI write. You stay in control.
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-7 text-muted-foreground">
              You do not need to type every line. You need to know what the code does,
              why each line is there, and what to check before you run it.
            </p>
            <div className="mt-5 grid gap-2 text-[12.5px] leading-5">
              <p className="rounded-lg border border-border bg-card px-3 py-2">
                <span className="font-medium text-foreground">Learn:</span> syntax, errors,
                ownership, concurrent tasks, and code review.
              </p>
              <p className="rounded-lg border border-border bg-card px-3 py-2">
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
                className="grid grid-cols-[38px_1fr] gap-4 border-b border-border py-5 sm:grid-cols-[52px_1fr] sm:gap-5"
              >
                <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--brand)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[14px] font-semibold">{step.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-6 text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="review-checklist"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
                Before you run it
              </p>
              <h2 className="mt-2 text-[22px] font-semibold tracking-[-0.03em]">
                Check AI-written Go or Rust code
              </h2>
            </div>
            <span className="rounded-full border border-[var(--brand-border)] bg-[var(--brand-soft)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--brand)]">
              Review checklist
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ["Types", "Does it compile? Are the types clear and correct?"],
              ["Errors", "Are errors handled? Did the AI use panic or unwrap?"],
              ["Ownership", "In Rust, does each clone, borrow, and lifetime make sense?"],
              ["Concurrent tasks", "In Go, is shared data safe? Are channels closed the right way?"],
              ["Security", "Is input checked? Could SQL injection or leaked secrets be a problem?"],
              ["Behavior", "Run the code. Check normal input, edge cases, and one failure."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-xl border border-border bg-background/40 p-3.5">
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
        </section>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-4">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
              <Bot className="size-4" />
            </span>
            <h2 className="mt-3 text-[14px] font-semibold">1. Pick a goal</h2>
            <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
              Choose a goal. The prompt tells the AI what to do and how to answer.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
              <Check className="size-4" />
            </span>
            <h2 className="mt-3 text-[14px] font-semibold">2. Add context</h2>
            <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
              Add your code, error, or topic. The prompt already says that you know TypeScript.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
              <ShieldAlert className="size-4" />
            </span>
            <h2 className="mt-3 text-[14px] font-semibold">3. Verify the answer</h2>
            <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
              AI can be wrong. Run the code, check the official docs, and never paste secrets into a prompt.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-5 sm:flex-row sm:items-center">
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
        </div>
      </section>
    </main>
  );
}
