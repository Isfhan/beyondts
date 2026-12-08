import { execFile } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { lessons } from "../src/content/lessons";
import { curriculumLessons } from "../src/content/catalog";
import type { Language, Lesson } from "../src/content/lessons/types";

const run = promisify(execFile);
const root = process.cwd();
const validationDir = path.join(root, "validation");
const tscEntry = path.join(root, "node_modules", "typescript", "bin", "tsc");

const CARGO_BIN = path.join(process.env.USERPROFILE ?? "", ".cargo", "bin");
process.env.PATH = `${CARGO_BIN}${path.delimiter}${process.env.PATH ?? ""}`;

type Result = {
  lesson: number;
  language: Language;
  status: "passed" | "failed";
  detail?: string;
};

function normalizeOutput(value: string) {
  return value.replace(/\r\n/g, "\n").trimEnd();
}

async function command(
  file: string,
  args: string[],
  timeout = 60_000,
  cwd = root,
) {
  try {
    const result = await run(file, args, {
      cwd,
      timeout,
      maxBuffer: 10 * 1024 * 1024,
      windowsHide: true,
    });
    return { stdout: result.stdout, stderr: result.stderr };
  } catch (error) {
    const failure = error as {
      stdout?: string;
      stderr?: string;
      message?: string;
    };
    throw new Error(
      [failure.message, failure.stdout, failure.stderr]
        .filter(Boolean)
        .join("\n")
        .trim(),
    );
  }
}

function assertLessonShape(lesson: Lesson) {
  if (lesson.takeaways.length < 3 || lesson.takeaways.length > 5) {
    throw new Error(`${lesson.slug}: expected 3-5 takeaways, found ${lesson.takeaways.length}`);
  }
  if (lesson.quiz.length < 2 || lesson.quiz.length > 3) {
    throw new Error(`${lesson.slug}: expected 2-3 quiz questions, found ${lesson.quiz.length}`);
  }
  for (const [index, question] of lesson.quiz.entries()) {
    if (!question.options[question.correctIndex]) {
      throw new Error(`${lesson.slug}: quiz ${index + 1} has an invalid correctIndex`);
    }
  }
  for (const language of ["typescript", "go", "rust"] as const) {
    const sample = lesson.comparison.code[language];
    if (!sample.code.trim() || !sample.output.trim()) {
      throw new Error(`${lesson.slug}: empty ${language} code or output`);
    }
    sample.code.split("\n").forEach((line, index) => {
      if (line.length > 42) {
        throw new Error(
          `${lesson.slug}: ${language} line ${index + 1} is ${line.length} chars (max 42 for the comparison panel): ${JSON.stringify(line)}`,
        );
      }
    });

    if (sample.lineNotes?.length) {
      const lines = sample.code.split("\n");
      const covered = new Set<number>();

      for (const note of sample.lineNotes) {
        if (
          !Number.isInteger(note.from) ||
          !Number.isInteger(note.to) ||
          note.from < 1 ||
          note.to < note.from ||
          note.to > lines.length
        ) {
          throw new Error(
            `${lesson.slug}: ${language} has an invalid line-note range ${note.from}-${note.to}`,
          );
        }
        if (!note.note.trim()) {
          throw new Error(
            `${lesson.slug}: ${language} line note ${note.from}-${note.to} has no explanation`,
          );
        }
        for (let line = note.from; line <= note.to; line += 1) {
          covered.add(line);
        }
      }

      lines.forEach((line, index) => {
        if (line.trim() && !covered.has(index + 1)) {
          throw new Error(
            `${lesson.slug}: ${language} line ${index + 1} has no line note: ${JSON.stringify(line)}`,
          );
        }
      });
    }
  }
}

async function validateCatalog() {
  const errors: string[] = [];
  const catalogByNumber = new Map(curriculumLessons.map((lesson) => [lesson.number, lesson]));

  for (const lesson of lessons) {
    const catalog = catalogByNumber.get(lesson.number);
    if (!catalog) {
      errors.push(`Lesson ${lesson.number} exists in content but not in the curriculum.`);
      continue;
    }
    if (!catalog.available) {
      errors.push(`Lesson ${lesson.slug} has content but is not marked available.`);
    }
    for (const field of ["slug", "title", "description", "moduleId", "difficulty", "minutes"] as const) {
      if (catalog[field] !== lesson[field]) {
        errors.push(
          `Lesson ${lesson.number}: ${field} mismatch (content: ${String(lesson[field])}, catalog: ${String(catalog[field])}).`,
        );
      }
    }
    assertLessonShape(lesson);
  }

  for (const catalog of curriculumLessons.filter((lesson) => lesson.available)) {
    if (!lessons.some((lesson) => lesson.number === catalog.number)) {
      errors.push(`Lesson ${catalog.slug} is marked available but has no content file.`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Content integrity check failed:\n${errors.join("\n")}`);
  }
  console.log(`✓ Curriculum and ${lessons.length} lesson files are consistent.`);
}

async function validateTypeScript() {
  const typeScriptDir = path.join(validationDir, "typescript");
  await mkdir(typeScriptDir, { recursive: true });

  const files: string[] = [];
  for (const lesson of lessons) {
    const file = path.join(typeScriptDir, `lesson-${String(lesson.number).padStart(2, "0")}.ts`);
    await writeFile(file, lesson.comparison.code.typescript.code, "utf8");
    files.push(file);
  }

  console.log("Type-checking TypeScript examples...");
  await command(
    process.execPath,
    [
      tscEntry,
      "--noEmit",
      "--strict",
      "--target",
      "ES2022",
      "--module",
      "commonjs",
      "--moduleResolution",
      "node",
      "--moduleDetection",
      "force",
      "--skipLibCheck",
      "--types",
      "node",
      "--lib",
      "ES2022",
      ...files,
    ],
    120_000,
  );

  console.log("Running TypeScript examples...");
  const results: Result[] = [];
  for (const lesson of lessons) {
    const sample = lesson.comparison.code.typescript;
    const file = path.join(typeScriptDir, `lesson-${String(lesson.number).padStart(2, "0")}.ts`);
    try {
      const { stdout } = await command(process.execPath, ["--import", "tsx", file]);
      const actual = normalizeOutput(stdout);
      const expected = normalizeOutput(sample.output);
      if (actual !== expected) {
        throw new Error(`output mismatch\nexpected:\n${expected}\nactual:\n${actual}`);
      }
      results.push({ lesson: lesson.number, language: "typescript", status: "passed" });
    } catch (error) {
      results.push({
        lesson: lesson.number,
        language: "typescript",
        status: "failed",
        detail: (error as Error).message,
      });
    }
  }
  return results;
}

async function validateGo() {
  const results: Result[] = [];
  console.log("Compiling and running Go examples...");

  for (const lesson of lessons) {
    const dir = path.join(validationDir, "go", `lesson-${String(lesson.number).padStart(2, "0")}`);
    const file = path.join(dir, "main.go");
    await mkdir(dir, { recursive: true });
    await writeFile(file, lesson.comparison.code.go.code, "utf8");

    try {
      const modules = lesson.comparison.code.go.goModules ?? [];
      let stdout: string;

      if (modules.length > 0) {
        await writeFile(
          path.join(dir, "go.mod"),
          "module beyondtscheck\n\ngo 1.24\n",
          "utf8",
        );
        for (const dependency of modules) {
          await command("go", ["get", dependency], 300_000, dir);
        }
        stdout = (await command("go", ["run", "."], 300_000, dir)).stdout;
      } else {
        // go run compiles the named file and executes it; no module file is necessary.
        stdout = (await command("go", ["run", file], 120_000)).stdout;
      }
      const actual = normalizeOutput(stdout);
      const expected = normalizeOutput(lesson.comparison.code.go.output);
      if (actual !== expected) {
        throw new Error(`output mismatch\nexpected:\n${expected}\nactual:\n${actual}`);
      }
      results.push({ lesson: lesson.number, language: "go", status: "passed" });
    } catch (error) {
      results.push({
        lesson: lesson.number,
        language: "go",
        status: "failed",
        detail: (error as Error).message,
      });
    }
  }
  return results;
}

async function canLinkRustLocally() {
  const dir = path.join(validationDir, "rust-link-check");
  const source = path.join(dir, "main.rs");
  const binary = path.join(dir, process.platform === "win32" ? "main.exe" : "main");
  await mkdir(dir, { recursive: true });
  await writeFile(source, 'fn main() { println!("ok"); }\n', "utf8");

  try {
    await command("rustc", ["--edition", "2021", "-o", binary, source], 120_000);
    await command(binary, [], 30_000);
    return true;
  } catch {
    return false;
  }
}

async function runOnRustPlayground(code: string): Promise<string> {
  let lastError: Error | undefined;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch("https://play.rust-lang.org/execute", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          channel: "stable",
          mode: "debug",
          edition: "2021",
          crateType: "bin",
          tests: false,
          code,
        }),
        signal: AbortSignal.timeout(60_000),
      });

      if (!response.ok) {
        throw new Error(`Rust Playground returned HTTP ${response.status}`);
      }

      const result = (await response.json()) as {
        success?: boolean;
        stdout?: string;
        stderr?: string;
        exitDetail?: string;
      };

      if (!result.success) {
        throw new Error(
          `Rust compilation failed:\n${result.stderr ?? result.exitDetail ?? "unknown error"}`,
        );
      }

      return result.stdout ?? "";
    } catch (error) {
      lastError = error as Error;
      if (attempt < 2) {
        await new Promise((resolve) => setTimeout(resolve, 1_500 * (attempt + 1)));
      }
    }
  }

  throw lastError ?? new Error("Rust Playground execution failed");
}

async function validateRust() {
  const results: Result[] = [];
  const localLinker = await canLinkRustLocally();
  const hasCrateSamples = lessons.some(
    (lesson) => (lesson.comparison.code.rust.rustCrates?.length ?? 0) > 0,
  );

  if (localLinker && !hasCrateSamples) {
    console.log("Compiling and running Rust examples locally...");
  } else if (localLinker) {
    console.log(
      "Crate-based Rust examples use the official Rust Playground; std-only examples run locally...",
    );
  } else {
    console.log(
      "Local Rust linker unavailable. Falling back to the official Rust Playground (rustc stable)...",
    );
  }

  for (const lesson of lessons) {
    try {
      let stdout: string;
      const needsPlayground =
        !localLinker ||
        (lesson.comparison.code.rust.rustCrates?.length ?? 0) > 0;

      if (!needsPlayground) {
        const dir = path.join(validationDir, "rust", `lesson-${String(lesson.number).padStart(2, "0")}`);
        const source = path.join(dir, "main.rs");
        const binary = path.join(dir, process.platform === "win32" ? "main.exe" : "main");
        await mkdir(dir, { recursive: true });
        await writeFile(source, lesson.comparison.code.rust.code, "utf8");
        await command("rustc", ["--edition", "2021", "-o", binary, source], 120_000);
        stdout = (await command(binary, [], 30_000)).stdout;
      } else {
        stdout = await runOnRustPlayground(lesson.comparison.code.rust.code);
      }

      const actual = normalizeOutput(stdout);
      const expected = normalizeOutput(lesson.comparison.code.rust.output);
      if (actual !== expected) {
        throw new Error(`output mismatch\nexpected:\n${expected}\nactual:\n${actual}`);
      }
      results.push({ lesson: lesson.number, language: "rust", status: "passed" });
    } catch (error) {
      results.push({
        lesson: lesson.number,
        language: "rust",
        status: "failed",
        detail: (error as Error).message,
      });
    }
  }
  return results;
}

async function main() {
  await rm(validationDir, { recursive: true, force: true });
  await mkdir(validationDir, { recursive: true });

  await validateCatalog();
  const results = [
    ...(await validateTypeScript()),
    ...(await validateGo()),
    ...(await validateRust()),
  ];

  const failures = results.filter((result) => result.status === "failed");
  const summary = lessons.map((lesson) => {
    const row = results.filter((result) => result.lesson === lesson.number);
    const cells = (["typescript", "go", "rust"] as const).map((language) => {
      const result = row.find((item) => item.language === language);
      return `${language}: ${result?.status === "passed" ? "ok" : "FAIL"}`;
    });
    return `  ${String(lesson.number).padStart(2, "0")}  ${lesson.slug.padEnd(26)} ${cells.join("  ")}`;
  });

  console.log("\nValidation results");
  console.log(summary.join("\n"));

  if (failures.length > 0) {
    console.error("\nFailures:");
    for (const failure of failures) {
      console.error(`\nLesson ${failure.lesson} / ${failure.language}\n${failure.detail}`);
    }
    process.exitCode = 1;
  } else {
    console.log(
      `\n✓ ${lessons.length * 3} code examples passed: TypeScript type-checked and executed, Go and Rust compiled and executed.`,
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
