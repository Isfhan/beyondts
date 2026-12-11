"use client";

import { useMemo, useState } from "react";
import {
  Braces,
  Bug,
  ClipboardList,
  Code2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import { buildGenericPrompt, type PromptGoal } from "@/lib/prompts";
import { cn } from "@/lib/utils";

const goals: {
  id: PromptGoal;
  label: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "explain",
    label: "Explain a topic",
    description: "Start with TypeScript, then Go and Rust.",
    icon: <GraduationCap className="size-4" />,
  },
  {
    id: "quiz",
    label: "Quiz me",
    description: "Five questions, one at a time.",
    icon: <ClipboardList className="size-4" />,
  },
  {
    id: "debug",
    label: "Debug my code",
    description: "Explain the error and show a small fix.",
    icon: <Bug className="size-4" />,
  },
  {
    id: "generate",
    label: "Generate code",
    description: "AI writes code for you to review.",
    icon: <Code2 className="size-4" />,
  },
  {
    id: "review",
    label: "Review AI code",
    description: "Find bugs, unsafe code, and missing tests.",
    icon: <ShieldCheck className="size-4" />,
  },
  {
    id: "project",
    label: "Give me a project",
    description: "A small task with hints, not the full answer.",
    icon: <Braces className="size-4" />,
  },
];

export function PromptBuilder() {
  const [topic, setTopic] = useState("Variables and constants");
  const [goal, setGoal] = useState<PromptGoal>("explain");
  const [code, setCode] = useState("");

  const prompt = useMemo(
    () => buildGenericPrompt({ topic, goal, code }),
    [topic, goal, code],
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-[var(--inverse)] p-5 text-[var(--inverse-foreground)] shadow-[7px_7px_0_var(--logo-go)] sm:p-6">
        <div className="language-line absolute inset-x-0 top-0 h-1" aria-hidden="true" />
        <div>
          <label htmlFor="prompt-topic" className="text-[12.5px] font-semibold">
            What do you want to understand?
          </label>
          <input
            id="prompt-topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="e.g. Rust ownership, Go interfaces, HTTP"
            className="mt-2 h-11 w-full rounded-[var(--radius-row)] border border-white/15 bg-white/[0.06] px-3.5 text-[16px] text-[var(--inverse-foreground)] outline-none transition-colors placeholder:text-[var(--inverse-muted)]/80 focus:border-[var(--logo-go)] focus:ring-2 focus:ring-[var(--logo-go)]/25 sm:text-[13.5px]"
          />
        </div>

        <div className="mt-5">
          <p className="text-[12.5px] font-semibold">What should the AI do?</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {goals.map((item) => {
              const selected = goal === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGoal(item.id)}
                  aria-pressed={selected}
                  className={cn(
                    "press rounded-[var(--radius-row)] border p-3 text-left",
                    selected
                      ? "border-transparent bg-[var(--inverse-foreground)] text-[var(--inverse)]"
                      : "border-white/12 bg-white/[0.03] text-[var(--inverse-foreground)] hover:border-white/30 hover:bg-white/[0.07]",
                  )}
                >
                  <span className="flex items-center gap-2 text-[12px] font-medium">
                    <span
                      className={cn(
                        "shrink-0",
                        selected ? "text-[var(--logo-ts)]" : "text-[var(--on-inverse-go)]",
                      )}
                    >
                      {item.icon}
                    </span>
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 block text-[11.5px] leading-5",
                      selected ? "text-[var(--inverse)]/65" : "text-[var(--inverse-muted)]",
                    )}
                  >
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="prompt-code" className="text-[12.5px] font-semibold">
            Paste code or an error{" "}
            <span className="font-normal text-[var(--inverse-muted)]">(optional)</span>
          </label>
          <textarea
            id="prompt-code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows={5}
            placeholder="Paste code or an error. Do not include passwords or keys."
            className="mt-2 w-full resize-y rounded-[var(--radius-row)] border border-white/15 bg-white/[0.06] px-3.5 py-3 font-mono text-[16px] leading-5 text-[var(--inverse-foreground)] outline-none transition-colors placeholder:font-sans placeholder:text-[var(--inverse-muted)]/80 focus:border-[var(--logo-go)] focus:ring-2 focus:ring-[var(--logo-go)]/25 sm:text-[11.5px]"
          />
        </div>

        <p className="mt-3 text-[11.5px] leading-5 text-[var(--inverse-muted)]">
          BeyondTS creates the prompt in your browser. It does not send your code anywhere.
        </p>
      </div>

      <div className="panel flex min-h-[420px] flex-col overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--inverse-border)] bg-[var(--inverse)] px-4 py-3 text-[var(--inverse-foreground)]">
          <div>
            <p className="text-[12.5px] font-semibold">Your prompt</p>
            <p className="mt-0.5 text-[11.5px] text-[var(--inverse-muted)]">
              Paste this into ChatGPT, Claude, or another AI tool
            </p>
          </div>
          <CopyPromptButton
            prompt={prompt}
            variant="outline"
            className="border-white/25 bg-white/10 text-[var(--inverse-foreground)] hover:border-white/40 hover:bg-white/20 hover:text-[var(--inverse-foreground)]"
          >
            Copy prompt
          </CopyPromptButton>
        </div>
        <pre className="code-scroll min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words bg-[var(--code-bg)] p-4 font-mono text-[12px] leading-6 text-muted-foreground">
          {prompt}
        </pre>
      </div>
    </div>
  );
}
