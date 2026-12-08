import type { Lesson } from "./types";

export const readingAndWritingFiles: Lesson = {
  slug: "reading-and-writing-files",
  number: 22,
  title: "Reading and writing files",
  description:
    "Write a file, read it back, and clean it up without leaking resources.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "backend-development",
  learn: [
    "How to write and read a temporary file in each language",
    "Why file operations return errors instead of throwing in Go",
    "How try/finally, defer and Result handle cleanup",
  ],
  typescript: {
    intro:
      "Node ships filesystem APIs in `node:fs`. The promise-based version lets you use async/await, but the operating system can still reject any operation: the disk may be full, the path may be wrong, or permissions may be missing.",
    points: [
      "Use `node:fs/promises` for the async API rather than the callback-based `node:fs` API.",
      "`writeFile` and `readFile` return promises. A failure rejects the promise.",
      "A `finally` block runs whether the try block succeeds or fails, which makes it a good place to delete a temporary file.",
      "Files opened with `fs.open` need to be closed. The simple writeFile/readFile helpers handle that for you.",
    ],
  },
  comparison: {
    problem:
      "Write the text “cache: ready” to a temporary file, read it back, print the trimmed content, and remove the file. The output must be identical in all three languages.",
    code: {
      typescript: {
        filename: "files.ts",
        code: `import {
  readFile,
  unlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const file = join(
  tmpdir(),
  \`beyondts-\${process.pid}.txt\`,
);

async function main() {
  try {
    await writeFile(
      file,
      "cache: ready\\n",
    );
    const text = await readFile(
      file,
      "utf8",
    );
    console.log(text.trim());
  } finally {
    await unlink(file);
  }
}

main();`,
        output: "cache: ready",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Every Go file belongs to a package. `main` makes this one a runnable program.",
            typescript: "TypeScript files are modules and can run directly.",
          },
          {
            from: 3,
            to: 7,
            note: "Imports the formatter, OS filesystem functions and string trimming. Unused imports fail the build.",
            typescript: "The equivalent APIs come from node:fs, node:os and node:path.",
          },
          {
            from: 9,
            to: 19,
            note: "`os.CreateTemp` opens a unique file in the OS temp directory. The error is checked, the path is saved, and `defer` schedules removal.",
            typescript: "Node creates a path with `join(tmpdir(), name)` and uses try/finally for cleanup.",
          },
          {
            from: 21,
            to: 30,
            note: "Write the bytes, check the error, then close the file before reading it. Closing releases the Windows handle.",
            typescript: "`await writeFile(...)` writes and closes for you.",
          },
          {
            from: 32,
            to: 41,
            note: "Read the file bytes, convert them to text, trim whitespace and print. `main` then returns and the deferred remove runs.",
            typescript: "`await readFile(path, 'utf8')`, `trim()`, then the finally block removes the file.",
          },
        ],
        code: `package main

import (
    "fmt"
    "os"
    "strings"
)

func main() {
    file, err := os.CreateTemp(
        "",
        "beyondts-*",
    )
    if err != nil {
        panic(err)
    }

    path := file.Name()
    defer os.Remove(path)

    _, err = file.WriteString(
        "cache: ready\\n",
    )
    if err != nil {
        panic(err)
    }

    if err := file.Close(); err != nil {
        panic(err)
    }

    data, err := os.ReadFile(path)
    if err != nil {
        panic(err)
    }

    text := strings.TrimSpace(
        string(data),
    )
    fmt.Println(text)
}`,
        output: "cache: ready",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "Imports the temp-directory, filesystem and I/O error types.",
            typescript: "The node:fs, node:os and node:path modules provide the same capabilities.",
          },
          {
            from: 5,
            to: 11,
            note: "`main` returns io::Result so `?` can propagate I/O errors. The filename includes the process id and lives in the OS temp directory.",
            typescript: "Node uses a similar temp path; errors reject promises instead of returning a Result.",
          },
          {
            from: 13,
            to: 16,
            note: "`fs::write` creates or replaces the file. `?` returns early if the write fails.",
            typescript: "`await writeFile(file, text)` performs the write.",
          },
          {
            from: 18,
            to: 23,
            note: "Read the text, print it, remove the file and return Ok. Every operation can fail through the same Result.",
            typescript: "`await readFile`, print, then unlink in finally.",
          },
        ],
        code: `use std::env;
use std::fs;
use std::io;

fn main() -> io::Result<()> {
    let file = env::temp_dir().join(
        format!(
            "beyondts-{}.txt",
            std::process::id()
        ),
    );

    fs::write(
        &file,
        "cache: ready\\n",
    )?;

    let text = fs::read_to_string(&file)?;
    println!("{}", text.trim());

    fs::remove_file(&file)?;
    Ok(())
}`,
        output: "cache: ready",
      },
    },
    note:
      "The programs write real bytes and read them back. The Go version closes the handle before reading because Windows can lock an open file. Rust returns io::Result from main, so errors bubble up instead of being ignored. TypeScript uses finally to guarantee cleanup.",
  },
  differences: {
    go: {
      summary: "Go returns errors and uses defer for cleanup.",
      points: [
        "`os.CreateTemp` creates a unique file and opens it. The OS temp directory is chosen for you.",
        "`defer os.Remove(path)` schedules deletion when main returns.",
        "The file is closed before reading it back. On Windows, an open writer can block a reader.",
        "`os.ReadFile` returns all bytes and an error. Convert the bytes to a string with `string(data)`.",
        "Errors are ordinary values. This example panics for simplicity; a real program would return or log them.",
      ],
    },
    rust: {
      summary: "Rust makes file I/O fallible and propagates errors with Result.",
      points: [
        "`std::env::temp_dir` gives a temporary directory. The process id makes the filename less likely to collide.",
        "`fs::write` creates or replaces the file. `fs::read_to_string` reads UTF-8 text.",
        "`?` returns early when an I/O operation fails, and `main` can return a `Result` to report it.",
        "`fs::remove_file` deletes the file. The file handle is closed automatically after each helper call.",
        "Rust does not throw exceptions for file errors. They are values in the Result.",
      ],
    },
    caveat:
      "All three examples use a global temporary directory. In a real service, choose paths deliberately, avoid trusting user-supplied path fragments, and do not assume a file is private just because it is temporary. The TypeScript finally block can also fail while deleting the file; that error would replace the original error.",
  },
  takeaways: [
    "File operations can fail. Treat I/O errors as part of the program design.",
    "Use try/finally in TypeScript to guarantee cleanup even when an operation rejects.",
    "In Go, `defer` keeps cleanup close to acquisition, and errors are returned as values.",
    "In Rust, `?` propagates I/O errors while keeping the function signature honest with `io::Result`.",
    "Close or flush a file before another process reads it, especially on Windows.",
  ],
  exercise: {
    task: "Write three log lines to a temporary file, read them back, count the lines, and print the count.",
    requirements: [
      "Use a temporary file unique to the current process.",
      "Handle or deliberately surface file errors in all three languages.",
      "Delete the file after reading it.",
      "Print only the line count.",
      "Try the exercise once with a read-only directory and explain the error you get.",
    ],
    hint: "Write the content as one string, then split it on newline characters. Remember to close a file before reading it on Windows. In Rust, returning io::Result from main makes ? usable inside the example.",
  },
  quiz: [
    {
      question: "Which Rust operator propagates an I/O error from main?",
      options: ["throw", "?", "recover"],
      correctIndex: 1,
      explanation:
        "The ? operator returns early with the error. `main` can return Result, so the error becomes the program's exit result.",
    },
    {
      question: "Why does the Go example close the file before reading it?",
      options: [
        "Go cannot read a file twice",
        "An open writer can block a reader on Windows",
        "Closing changes the file format",
      ],
      correctIndex: 1,
      explanation:
        "Closing releases the write handle. On Windows an open handle can prevent or interfere with another read of the same file.",
    },
    {
      question: "What is the purpose of try/finally in the TypeScript example?",
      options: [
        "It retries failed writes automatically",
        "It guarantees cleanup whether the operation succeeds or rejects",
        "It converts a file into JSON",
      ],
      correctIndex: 1,
      explanation:
        "Finally always runs after the try/catch flow, making it suitable for unlink/cleanup. It is not a retry mechanism.",
    },
  ],
};
