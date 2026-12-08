import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Check, ShieldAlert } from "lucide-react";
import { PromptBuilder } from "@/components/prompts/prompt-builder";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "AI study prompts",
  description:
    "Copy-paste prompts that turn any AI assistant into a patient Go and Rust tutor for TypeScript developers.",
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
              Turn any AI into a patient Go and Rust tutor.
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-[16px] leading-7 text-muted-foreground">
              BeyondTS does not call an AI for you. Instead, it gives you carefully written prompts
              that explain the context, ask for simple words, and keep the AI honest about
              TypeScript comparisons.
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
              The AI learning loop
            </div>
            <h2 className="mt-4 max-w-sm text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-[2.25rem] sm:leading-[1.1]">
              Let AI write. Stay the engineer.
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-7 text-muted-foreground">
              You do not need to type every line to learn a language. You do need to recognize
              what the code is doing, why it exists and what to check before running it.
            </p>
            <div className="mt-5 grid gap-2 text-[12.5px] leading-5">
              <p className="rounded-lg border border-border bg-card px-3 py-2">
                <span className="font-medium text-foreground">Learn:</span> syntax shapes, error
                handling, ownership, concurrency and review.
              </p>
              <p className="rounded-lg border border-border bg-card px-3 py-2">
                <span className="font-medium text-foreground">Delegate:</span> boilerplate,
                scaffolding and first drafts. Always verify the result.
              </p>
            </div>
          </div>

          <ol className="border-t border-border">
            {[
              {
                title: "Ask for a small variation",
                body: "Use the Generate code prompt. Keep the task small enough to read.",
              },
              {
                title: "Read the line comments",
                body: "Open the matching lesson and use the inline Why notes to understand unfamiliar lines.",
              },
              {
                title: "Make the AI justify itself",
                body: "Ask why each unfamiliar line exists and what TypeScript would do instead.",
              },
              {
                title: "Review, run and test",
                body: "Compile it, run the output and check the edge cases before trusting it.",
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
                Review AI-generated Go or Rust
              </h2>
            </div>
            <span className="rounded-full border border-[var(--brand-border)] bg-[var(--brand-soft)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--brand)]">
              Review checklist
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ["Types & compile", "Does it compile? Are types explicit and idiomatic?"],
              ["Errors", "Are errors handled, or did the AI reach for panic or unwrap?"],
              ["Ownership", "In Rust, are clones, borrows and lifetimes justified?"],
              ["Concurrency", "In Go, is shared state synchronized? Are channels closed correctly?"],
              ["Security", "Is input validated? Any SQL injection or secret leakage?"],
              ["Behavior", "Run it. Check the output, edge cases and at least one failure path."],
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
            The AI can generate plausible code that is wrong. Understanding and verification are
            the skills this course is building.
          </p>
        </section>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-4">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
              <Bot className="size-4" />
            </span>
            <h2 className="mt-3 text-[14px] font-semibold">1. Pick a goal</h2>
            <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
              Explain, quiz, debug or build. Each prompt changes the AI&apos;s job and output
              format.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
              <Check className="size-4" />
            </span>
            <h2 className="mt-3 text-[14px] font-semibold">2. Add context</h2>
            <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
              Paste the code, error or topic you are stuck on. The prompt already tells the AI that
              you know TypeScript.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
              <ShieldAlert className="size-4" />
            </span>
            <h2 className="mt-3 text-[14px] font-semibold">3. Verify the answer</h2>
            <p className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">
              AI can be confidently wrong. Run the code, compare it with official docs, and never
              paste secrets into a prompt.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[14px] font-semibold">Want a lesson-specific prompt?</p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Every lesson has a “Still confused? Ask an AI” card with its code already included.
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
