import type { Language } from "@/content/lessons/types";

export type PromptGoal =
  | "explain"
  | "quiz"
  | "debug"
  | "project"
  | "generate"
  | "review";

type CodeSamples = Record<Language, { code: string; output: string }>;

const roleContext = `You are a patient senior Go and Rust engineer teaching a TypeScript developer. I already understand TypeScript types, functions, objects, promises, async/await and basic backend concepts. Do not reteach programming fundamentals.`;

const guardrails = `Use short paragraphs and plain English. Do not invent language features or APIs. If a claim depends on a library or framework, say so. If something is uncertain, ask for the missing context instead of guessing.`;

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

Teach me this lesson in this order:
1. Explain the core idea in two sentences, starting from TypeScript.
2. Walk through the important Go and Rust lines. For each line, say what it does, why it is needed, and what TypeScript does instead or why TypeScript does not need it.
3. Point out any place where a one-to-one comparison would be misleading.
4. Give me one tiny modification to try, without giving me the solution yet.
5. Finish with three short questions and wait for my answers before revealing the explanations.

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

Ask five questions, one at a time, starting easy and getting harder. Cover:
- the TypeScript mental model
- Go syntax and behavior
- Rust syntax, ownership or types where relevant
- one misleading comparison or common mistake

Wait for my answer before revealing whether it is correct. Then explain briefly and continue. Do not give me all questions at once.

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

Act as a senior Go and Rust engineer. Create a new small variation of this lesson that I can use to practice. Show:
1. A short TypeScript reference version.
2. A complete, idiomatic Go version.
3. A complete, idiomatic Rust version.

Add comments only on lines where a TypeScript developer is likely to ask "why is this here?" or "why is this different?" Then give me three review questions to answer before I run the code.

Do not use unnecessary libraries. Do not invent APIs. Keep the example small enough to read in one sitting. Wait for my review before offering fixes.`;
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

Act as a strict but constructive reviewer. Check:
- compile and type correctness
- Go error handling, goroutine and shared-state safety
- Rust ownership, borrowing, unnecessary clones and panic paths
- input validation and security
- idiomatic style and missing tests
- any TypeScript assumption that does not transfer

Separate "must fix" from "nice to have". Quote the relevant line, explain why it matters to a TypeScript developer, and show the smallest safe patch. Do not rewrite the whole program unless I ask.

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

Ask five questions one at a time. Start with the TypeScript mental model, then test Go, then Rust, then one comparison or debugging question. Wait for my answer before explaining. Adapt the difficulty to my answers.

${guardrails}`;
  }

  if (goal === "debug") {
    return `${roleContext}

Help me debug a Go or Rust problem related to: ${subject}${codeContext}

First restate what the code or error is trying to do. Then:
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

Act as a senior Go and Rust engineer. Generate:
1. A TypeScript reference version.
2. An idiomatic Go version.
3. An idiomatic Rust version.

Explain the important Go and Rust lines, especially lines that have no TypeScript equivalent. Point out anything I must review manually before running it. End with three questions that test whether I understand the code.

Do not use unnecessary dependencies. Do not invent APIs. If the task is underspecified, ask one clarifying question first.

${guardrails}`;
  }

  if (goal === "review") {
    return `${roleContext}

Review AI-generated Go or Rust code for this task: ${subject}${codeContext}

Act as a strict but constructive code reviewer. Check:
- compile and type correctness
- idiomatic style
- error handling
- ownership, borrowing and unnecessary clones in Rust
- goroutine, channel and shared-state safety in Go
- input validation and security
- missing tests

For each issue, explain why it matters to a TypeScript developer. Separate "must fix" from "nice to have". Do not rewrite the whole program unless I ask; show the smallest safe patch.

${guardrails}`;
  }

  if (goal === "project") {
    return `${roleContext}

Give me a small practice project about: ${subject}.

Make it achievable in 20–40 minutes. Include:
- a one-paragraph goal
- functional requirements
- acceptance criteria
- three hints
- one stretch goal
- a suggested Go implementation shape and a suggested Rust implementation shape

Do not give me the full solution yet. Wait for me to ask for a review.${codeContext}

${guardrails}`;
  }

  return `${roleContext}

Teach me this topic in simple words: ${subject}${codeContext}

Start with the TypeScript idea I already know. Then show the idiomatic Go version and the idiomatic Rust version. Explain:
1. What changes in Go.
2. What changes in Rust.
3. Why each language works that way.
4. What a TypeScript developer should remember.
5. Where the comparison is not one-to-one.

Finish with three quick check-your-understanding questions, but do not reveal the answers yet.

${guardrails}`;
}
