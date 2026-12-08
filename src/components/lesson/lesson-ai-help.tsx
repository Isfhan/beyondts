"use client";

import Link from "next/link";
import { ArrowUpRight, Bot, Sparkles } from "lucide-react";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import type { Language } from "@/content/lessons/types";
import {
  buildLessonExplainPrompt,
  buildLessonGeneratePrompt,
  buildLessonQuizPrompt,
  buildLessonReviewPrompt,
} from "@/lib/prompts";

type CodeSamples = Record<Language, { code: string; output: string }>;

export function LessonAiHelp({
  title,
  description,
  code,
}: {
  title: string;
  description: string;
  code: CodeSamples;
}) {
  const explainPrompt = buildLessonExplainPrompt({ title, description, code });
  const quizPrompt = buildLessonQuizPrompt({ title, description });
  const generatePrompt = buildLessonGeneratePrompt({ title, description });
  const reviewPrompt = buildLessonReviewPrompt({ title, description, code });

  return (
    <div className="mt-4 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-soft)]/35 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-[var(--brand-border)] bg-card text-[var(--brand)]">
          <Bot className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[14px] font-semibold">Still confused? Ask an AI.</p>
            <span className="rounded-full border border-[var(--brand-border)] bg-card px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--brand)]">
              Copy prompt
            </span>
          </div>
          <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted-foreground">
            Let AI write the first draft, then use this page to understand and review it. Copy a
            prompt into ChatGPT, Claude, Gemini or any assistant. It includes this lesson&apos;s
            code and asks for simple words, line explanations and TypeScript comparisons.
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <CopyPromptButton prompt={explainPrompt}>
              <Sparkles className="size-3.5" />
              Explain this lesson simply
            </CopyPromptButton>
            <CopyPromptButton prompt={quizPrompt} variant="outline">
              Quiz me on this lesson
            </CopyPromptButton>
            <CopyPromptButton prompt={generatePrompt} variant="outline">
              Generate a variation
            </CopyPromptButton>
            <CopyPromptButton prompt={reviewPrompt} variant="outline">
              Review this code
            </CopyPromptButton>
            <Link
              href="/prompts"
              className="inline-flex h-10 items-center gap-1 rounded-full px-2 text-[11.5px] font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              More prompts
              <ArrowUpRight className="size-3" />
            </Link>
          </div>

          <p className="mt-3 text-[11.5px] leading-5 text-muted-foreground">
            No AI service is connected. The prompt is copied to your clipboard. Verify generated
            code before running it.
          </p>
        </div>
      </div>
    </div>
  );
}
