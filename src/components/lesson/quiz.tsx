"use client";

import { useMemo, useRef, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/content/lessons/types";
import { InlineCode } from "@/components/inline-code";
import { QUIZ_PREFIX, parseQuizAnswers } from "@/lib/profile-storage";
import { useLocalStorageValue, writeLocalStorage } from "@/lib/use-local-storage";
import { cn } from "@/lib/utils";

function hashQuestion(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Moves each correct answer to a different position. Every three-question quiz
 * gets exactly one A, one B and one C, so the answer is never guessable by
 * position. The seed keeps the server render and hydration identical.
 */
function prepareQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  if (questions.length < 2) return questions;

  const random = mulberry32(hashQuestion(questions.map((question) => question.question).join("|")));
  const positions = questions.map((_, index) => index);

  for (let index = positions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [positions[index], positions[swapIndex]] = [positions[swapIndex], positions[index]];
  }

  return questions.map((question, questionIndex) => {
    if (question.options.length < 2) return question;

    const target = positions[questionIndex] % question.options.length;
    const options = [...question.options];
    const [correct] = options.splice(question.correctIndex, 1);
    options.splice(target, 0, correct);

    return { ...question, options, correctIndex: target };
  });
}

export function Quiz({
  questions,
  lessonSlug,
}: {
  questions: QuizQuestion[];
  lessonSlug?: string;
}) {
  const storageKey = lessonSlug ? `${QUIZ_PREFIX}${lessonSlug}` : null;
  const storedAnswers = useLocalStorageValue(storageKey);
  const answers = useMemo(
    () => parseQuizAnswers(storedAnswers) as Record<number, number>,
    [storedAnswers],
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const quizRef = useRef<HTMLDivElement>(null);
  const displayQuestions = useMemo(() => prepareQuestions(questions), [questions]);

  function selectAnswer(questionIndex: number, optionIndex: number) {
    if (!storageKey) return;
    const next = { ...answers, [questionIndex]: optionIndex };
    writeLocalStorage(storageKey, JSON.stringify(next));
    setSavedNotice(true);
  }

  const answeredCount = Object.keys(answers).length;
  const correctCount = useMemo(
    () =>
      displayQuestions.reduce(
        (total, question, index) =>
          total + (answers[index] === question.correctIndex ? 1 : 0),
        0,
      ),
    [answers, displayQuestions],
  );
  const allAnswered = answeredCount === displayQuestions.length;
  const progress = displayQuestions.length ? (answeredCount / displayQuestions.length) * 100 : 0;
  const resetControlClass =
    "inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-[11.5px] font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground";

  function resetQuiz() {
    setSavedNotice(false);
    if (storageKey) writeLocalStorage(storageKey, null);
    quizRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div
      ref={quizRef}
      className="panel max-w-3xl scroll-mt-24 overflow-hidden rounded-[var(--radius-panel)]"
    >
      <div className="border-b border-border bg-muted/25">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="text-[12.5px] font-medium text-muted-foreground">
              Quick quiz
            </span>
            <span className="text-[12.5px] text-muted-foreground">
              {allAnswered
                ? `${correctCount} of ${displayQuestions.length} correct`
                : `${answeredCount}/${displayQuestions.length} answered`}
            </span>
            {savedNotice ? (
              <span className="rounded-full bg-[var(--success-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--success)]">
                Saved
              </span>
            ) : null}
          </div>
          {answeredCount > 0 && !allAnswered ? (
            <button type="button" onClick={resetQuiz} className={resetControlClass}>
              <RotateCcw className="size-3" aria-hidden="true" />
              Reset
            </button>
          ) : null}
        </div>
        <div className="h-0.5 bg-border/60" aria-hidden="true">
          <div
            className="h-full bg-[var(--brand)] transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="divide-y divide-border">
        {displayQuestions.map((question, questionIndex) => {
          const answer = answers[questionIndex];
          const answered = answer !== undefined;
          const isCorrect = answer === question.correctIndex;

          return (
            <fieldset key={question.question} className="px-5 py-5 sm:px-6">
              <legend className="flex w-full select-none items-start gap-3 pt-2">
                <span
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border font-mono text-[10.5px]",
                    answered && isCorrect && "border-[var(--success)] text-[var(--success)]",
                    answered && !isCorrect && "border-[var(--rust)] text-[var(--rust)]",
                    !answered && "border-border-strong text-muted-foreground",
                  )}
                >
                  {answered ? (
                    isCorrect ? (
                      <CheckCircle2 className="size-3" aria-hidden="true" />
                    ) : (
                      <XCircle className="size-3" aria-hidden="true" />
                    )
                  ) : (
                    questionIndex + 1
                  )}
                </span>
                <span className="min-w-0 flex-1 text-pretty text-[15px] font-medium leading-6 tracking-[-0.01em]">
                  <InlineCode text={question.question} />
                </span>
              </legend>

              <div className="mt-2 grid gap-2 pl-0 sm:pl-8">
                {question.options.map((option, optionIndex) => {
                  const selected = answer === optionIndex;
                  const isTheCorrectOption = optionIndex === question.correctIndex;
                  const showCorrect = answered && isTheCorrectOption;
                  const showWrong = answered && selected && !isTheCorrectOption;

                  return (
                    <label
                      key={option}
                      className={cn(
                        "group press flex cursor-pointer select-none items-center gap-3 rounded-[var(--radius-card)] border px-3.5 py-3 text-[14px] leading-5 transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--ring)] has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-card",
                        !answered &&
                          (selected
                            ? "border-[var(--brand-border)] bg-[var(--brand-soft)]"
                            : "border-border bg-background/50 hover:border-border-strong hover:bg-muted/50"),
                        showCorrect && "border-[var(--success-border)] bg-[var(--success-soft)]",
                        showWrong && "border-[var(--rust-border)] bg-[var(--rust-soft)]",
                        answered &&
                          !showCorrect &&
                          !showWrong &&
                          "border-border bg-background/40",
                      )}
                    >
                      <input
                        type="radio"
                        name={`quiz-question-${questionIndex}`}
                        checked={selected}
                        onChange={() => selectAnswer(questionIndex, optionIndex)}
                        className="sr-only"
                      />
                      <span
                        className={cn(
                          "grid size-6 shrink-0 place-items-center rounded-full border font-mono text-[11px]",
                          showCorrect && "border-[var(--success)] text-[var(--success)]",
                          showWrong && "border-[var(--rust)] text-[var(--rust)]",
                          !answered && "border-border-strong text-muted-foreground",
                        )}
                      >
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      <span
                        className={cn(
                          "min-w-0 flex-1",
                          showCorrect || showWrong
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground",
                        )}
                      >
                        <InlineCode text={option} />
                      </span>
                      {showCorrect ? (
                        <>
                          <span className="sr-only">Correct answer. </span>
                          <CheckCircle2
                            className="size-4 shrink-0 text-[var(--success)]"
                            aria-hidden="true"
                          />
                        </>
                      ) : null}
                      {showWrong ? (
                        <>
                          <span className="sr-only">Your answer, incorrect. </span>
                          <XCircle
                            className="size-4 shrink-0 text-[var(--rust)]"
                            aria-hidden="true"
                          />
                        </>
                      ) : null}
                    </label>
                  );
                })}
              </div>

              {answered ? (
                <div
                  className={cn(
                    "mt-3 flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-[13.5px] leading-5 sm:ml-8",
                    isCorrect
                      ? "bg-[var(--success-soft)] text-[var(--success)]"
                      : "bg-[var(--rust-soft)] text-[var(--rust)]",
                  )}
                  aria-live="polite"
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <div>
                    <span className="font-semibold">
                      {isCorrect ? "Correct. " : "Not quite. "}
                    </span>
                    <span className="text-foreground">
                      <InlineCode text={question.explanation} />
                    </span>
                  </div>
                </div>
              ) : null}
            </fieldset>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/20 px-5 py-3.5 sm:px-6">
        <p className="text-[12.5px] text-muted-foreground" aria-live="polite">
          {allAnswered
            ? correctCount === displayQuestions.length
              ? `All ${displayQuestions.length} correct. You've got the mental model down.`
              : "Review the explanations, then try any missed questions again."
            : "Pick an answer to see the explanation."}
        </p>
        {allAnswered ? (
          <button type="button" onClick={resetQuiz} className={resetControlClass}>
            <RotateCcw className="size-3" aria-hidden="true" />
            Reset quiz
          </button>
        ) : null}
      </div>
    </div>
  );
}
