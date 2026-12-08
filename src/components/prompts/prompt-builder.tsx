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
    description: "Simple words, TS first, then Go and Rust.",
    icon: <GraduationCap className="size-4" />,
  },
  {
    id: "quiz",
    label: "Quiz me",
    description: "Five questions, one at a time, with feedback.",
    icon: <ClipboardList className="size-4" />,
  },
  {
    id: "debug",
    label: "Debug my code",
    description: "Explain the error and find the smallest fix.",
    icon: <Bug className="size-4" />,
  },
  {
    id: "generate",
    label: "Generate code",
    description: "AI writes a variation; you review it.",
    icon: <Code2 className="size-4" />,
  },
  {
    id: "review",
    label: "Review AI code",
    description: "Find bugs, unsafe shortcuts and missing tests.",
    icon: <ShieldCheck className="size-4" />,
  },
  {
    id: "project",
    label: "Give me a project",
    description: "A small practice task with hints, not a full solution.",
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
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div>
          <label htmlFor="prompt-topic" className="text-[12.5px] font-semibold">
            What do you want to understand?
          </label>
          <input
            id="prompt-topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="e.g. Rust ownership, Go interfaces, HTTP handlers"
            className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-[13.5px] outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-border)]"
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
                    "rounded-xl border p-3 text-left transition-colors",
                    selected
                      ? "border-[var(--brand-border)] bg-[var(--brand-soft)]"
                      : "border-border bg-background/40 hover:border-border-strong hover:bg-muted/40",
                  )}
                >
                  <span
                    className={cn(
                      "flex items-center gap-2 text-[12px] font-medium",
                      selected ? "text-[var(--brand-strong)]" : "text-foreground",
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </span>
                  <span className="mt-1.5 block text-[11.5px] leading-5 text-muted-foreground">
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="prompt-code" className="text-[12.5px] font-semibold">
            Paste code or an error <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="prompt-code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows={5}
            placeholder="Paste a snippet or compiler error here. Do not include secrets."
            className="mt-2 w-full resize-y rounded-xl border border-border bg-background px-3.5 py-3 font-mono text-[11.5px] leading-5 outline-none transition-colors placeholder:font-sans placeholder:text-muted-foreground/60 focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-border)]"
          />
        </div>

        <p className="mt-3 text-[11.5px] leading-5 text-muted-foreground">
          The prompt is generated locally in your browser. Nothing is sent anywhere by BeyondTS.
        </p>
      </div>

      <div className="flex min-h-[420px] flex-col overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border bg-[var(--code-header)] px-4 py-3">
          <div>
            <p className="text-[12.5px] font-semibold">Your prompt</p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              Paste this into your AI assistant
            </p>
          </div>
          <CopyPromptButton prompt={prompt} variant="outline">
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
