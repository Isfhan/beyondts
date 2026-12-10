import type { Language } from "@/content/lessons/types";

export type PromptGoal =
  | "explain"
  | "quiz"
  | "debug"
  | "project"
  | "generate"
  | "review";

type CodeSamples = Record<Language, { code: string; output: string }>;

const roleContext = `Teach a TypeScript developer who already knows types, functions, objects, and async code. Skip basic programming lessons.`;

const guardrails = `Use plain English and short paragraphs. Do not invent APIs. Name any library or framework you use. If context is missing, ask before you guess.`;

function codeFence(language: string, code: string) {
  return `\`\`\`${language}\n${code.trim()}\n\`\`\``;
}

function comparisonCode(code: CodeSamples) {
  return [
    `TypeScript:\n${codeFence("ts", code.typescript.code)}`,
    `Go:\n${codeFence("go", code.go.code)}`,
    `Rust:\n${codeFence("rust", code.rust.code)}`,
  ].join("\n\n");
}

export function buildLessonExplainPrompt({
  title,
  description,
  code,
}: {
  title: string;
  description: string;
  code: CodeSamples;
}) {
  return `${roleContext}

Lesson: ${title}
What it teaches: ${description}

Here is the same program written three ways:

${comparisonCode(code)}

Expected output:
\`\`\`text
${code.typescript.output.trim()}
\`\`\`

Teach me in this order:
1. Start with TypeScript and explain the idea in two sentences.
2. Explain the key Go and Rust lines. Say what each line does, why it is there, and what TypeScript does instead.
3. Note any comparison that does not match exactly.
4. Give me one small change to try. Do not show the answer yet.
5. Ask three short questions. Wait for my answers before explaining them.

${guardrails}`;
}

export function buildLessonQuizPrompt({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return `${roleContext}

Quiz me on this lesson: ${title}
Concept: ${description}

Ask five questions, one at a time. Start easy and get harder. Cover TypeScript, Go, Rust, and one common mistake or misleading comparison.

Wait for my answer before saying if it is correct. Explain briefly, then ask the next question.

${guardrails}`;
}

export function buildLessonGeneratePrompt({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return `${roleContext}

I am learning this lesson: ${title}
Concept: ${description}

Create a small version of this lesson for practice. Show:
1. A short TypeScript version.
2. A complete Go version that follows common Go style.
3. A complete Rust version that follows common Rust style.

Comment only on lines that may look new or strange to a TypeScript developer. Then ask three review questions. Wait for my answers before suggesting fixes.

Use few libraries. Do not invent APIs. Keep the code short.`;
}

export function buildLessonReviewPrompt({
  title,
  description,
  code,
}: {
  title: string;
  description: string;
  code: CodeSamples;
}) {
  return `${roleContext}

Review the code from this lesson as if an AI assistant generated it:
Lesson: ${title}
What it teaches: ${description}

${comparisonCode(code)}

Expected output:
\`\`\`text
${code.typescript.output.trim()}
\`\`\`

Review the code. Check:
- compile and type correctness
- Go error handling, goroutine and shared-state safety
- Rust ownership, borrowing, unnecessary clones and panic paths
- input validation and security
- idiomatic style and missing tests
- any TypeScript assumption that does not transfer

Split issues into "must fix" and "nice to have". Quote the line, explain the risk, and show the smallest safe fix. Do not rewrite the whole program unless I ask.

${guardrails}`;
}

export function buildGenericPrompt({
  topic,
  goal,
  code,
}: {
  topic: string;
  goal: PromptGoal;
  code?: string;
}) {
  const subject = topic.trim() || "a programming concept";
  const codeContext = code?.trim()
    ? `\nHere is the code or compiler error I am working with:\n\`\`\`\n${code.trim()}\n\`\`\``
    : "";

  if (goal === "quiz") {
    return `${roleContext}

Quiz me on: ${subject}${codeContext}

Ask five questions, one at a time. Cover TypeScript, Go, Rust, and one comparison or debugging question. Wait for each answer before explaining. Adjust the difficulty to my answers.

${guardrails}`;
  }

  if (goal === "debug") {
    return `${roleContext}

Help me debug a Go or Rust problem related to: ${subject}${codeContext}

First say what the code is trying to do. Then:
1. Explain the error in plain English.
2. List the most likely causes, in order.
3. Show the smallest safe fix.
4. Tell me how to verify the fix.
5. Point out any TypeScript assumption that may have caused the mistake.

Do not invent APIs or rewrite unrelated code. If the snippet is missing information, ask for it.

${guardrails}`;
  }

  if (goal === "generate") {
    return `${roleContext}

I want to practice by reading AI-generated code, not by typing every line: ${subject}${codeContext}

Generate:
1. A TypeScript version.
2. A complete Go version that follows common Go style.
3. A complete Rust version that follows common Rust style.

Explain the key Go and Rust lines, especially lines with no TypeScript match. Say what I should check. End with three questions about the code.

Use few dependencies. Do not invent APIs. Ask one question first if the task is unclear.

${guardrails}`;
  }

  if (goal === "review") {
    return `${roleContext}

Review AI-generated Go or Rust code for this task: ${subject}${codeContext}

Review the code. Check:
- compile and type correctness
- idiomatic style
- error handling
- ownership, borrowing and unnecessary clones in Rust
- goroutine, channel and shared-state safety in Go
- input validation and security
- missing tests

For each issue, explain why it matters. Split issues into "must fix" and "nice to have". Show the smallest safe fix. Do not rewrite the whole program unless I ask.

${guardrails}`;
  }

  if (goal === "project") {
    return `${roleContext}

Give me a small practice project about: ${subject}.

Make a project I can finish in 20–40 minutes. Include:
- a short goal
- required features
- a checklist for success
- three hints
- one harder extra goal
- a basic plan for Go and Rust

Do not give the full solution yet. Wait until I ask for a review.${codeContext}

${guardrails}`;
  }

  return `${roleContext}

Teach me this topic in simple words: ${subject}${codeContext}

Start with the TypeScript idea I know. Then show Go and Rust versions that follow each language&apos;s style. Explain:
1. What changes in Go.
2. What changes in Rust.
3. Why each language works this way.
4. What I should remember.
5. Where the comparison does not match exactly.

End with three questions. Do not show the answers yet.

${guardrails}`;
}
