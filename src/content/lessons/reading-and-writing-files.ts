import type { Lesson } from "./types";

export const readingAndWritingFiles: Lesson = {
  slug: "reading-and-writing-files",
  number: 22,
  title: "Reading and writing files",
  description:
    "Write a text file, read it back, and remove it when you are done.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "backend-development",
  learn: [
    "How to write and read a file in each language",
    "How Go returns file errors",
    "How `finally`, `defer`, and `Result` handle file errors",
  ],
  typescript: {
    intro:
      "Node's `node:fs/promises` module returns promises. You can wait with `await` while the program keeps running. File calls can still fail.",
    points: [
      "A promise gives a result later. `node:fs/promises` uses promises. The older `node:fs` module uses callbacks.",
      "`writeFile` and `readFile` return promises. A failed call rejects the promise.",
      "`finally` runs after `try`, whether the call succeeds or fails. Use it to delete a temporary file.",
      "Close files opened with `fs.open`. `writeFile` and `readFile` close their files for you.",
    ],
  },
  comparison: {
    problem:
      "Write “cache: ready” to a temporary file. Read it back, print it without extra spaces, and remove the file. All three examples print the same text.",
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
            note: "`package main` marks this file as a program you can run.",
            typescript: "TypeScript has no `package` line.",
          },
          {
            from: 3,
            to: 7,
            note: "The imports add printing, file tools, and text trimming. Go rejects imports you do not use.",
            typescript: "TypeScript imports these jobs from `node:fs/promises`, `node:os`, and `node:path`.",
          },
          {
            from: 9,
            to: 19,
            note: "`os.CreateTemp` creates and opens a uniquely named file. The code checks the error. `defer` removes the file when `main` ends.",
            typescript: "`join(tmpdir(), name)` builds the path. A `finally` block removes the file.",
          },
          {
            from: 21,
            to: 30,
            note: "The code writes the text and checks the error. It closes the file before reading, so Windows does not keep it locked.",
            typescript: "`await writeFile(...)` writes the text and closes the file for you.",
          },
          {
            from: 32,
            to: 41,
            note: "`os.ReadFile` reads bytes. The code turns them into text, trims spaces, and prints them. Then `main` ends and `defer` removes the file.",
            typescript: "`await readFile(path, 'utf8')` reads text. `trim()` removes spaces, and `finally` removes the file.",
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
            note: "The imports add the temp folder, file tools, and `io` for file errors.",
            typescript: "TypeScript uses `node:fs/promises`, `node:os`, and `node:path` for these jobs.",
          },
          {
            from: 5,
            to: 11,
            note: "`main` returns `io::Result`, so `?` can return a file error early. The path uses the process id in the temp folder.",
            typescript: "TypeScript builds a similar path. A failed file call rejects its promise.",
          },
          {
            from: 13,
            to: 16,
            note: "`fs::write` creates or replaces the file. `&file` borrows the path. `?` returns early if the write fails.",
            typescript: "`await writeFile(file, text)` writes the file.",
          },
          {
            from: 18,
            to: 23,
            note: "The code reads and prints the text, then removes the file. `Ok(())` means success. Any failed step returns an error. The last `}` ends `main`.",
            typescript: "`await readFile` reads the text, `console.log` prints it, and `unlink` in `finally` removes the file.",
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
      "All use real files. Go closes the file before reading because Windows can lock it. Rust returns file errors from `main`. TypeScript uses `finally` for cleanup.",
  },
  differences: {
    go: {
      summary: "Go returns errors as values. `defer` runs cleanup when the function ends.",
      points: [
        "`os.CreateTemp` creates and opens a file with a unique name. Go chooses the temp folder.",
        "`defer os.Remove(path)` schedules deletion. It runs when `main` returns.",
        "Close the file before reading it. On Windows, an open write handle can block readers.",
        "`os.ReadFile` returns bytes and an error. Use `string(data)` to turn the bytes into text.",
        "Errors are values. This demo uses `panic`. A real program should return or log the error.",
      ],
    },
    rust: {
      summary: "Rust file calls return a `Result`. It holds either success or an error.",
      points: [
        "`std::env::temp_dir` gives the temp folder. The process id makes a filename clash less likely.",
        "`fs::write` creates or replaces a file. `fs::read_to_string` reads its text.",
        "`?` returns early after an error. `main` can return a `Result` to report that error.",
        "`fs::remove_file` deletes the file. Each helper closes its file when finished.",
        "Rust does not throw file errors. The `Result` holds the error as a value.",
      ],
    },
    caveat:
      "In a real service, choose paths with care. Do not trust user paths. Shared temp files are not private. A failed `finally` cleanup can replace the first error.",
  },
  takeaways: [
    "File calls can fail. Plan how your program will handle each error.",
    "TypeScript uses `try` and `finally` to clean up after an error.",
    "Go uses `defer` for cleanup and returns errors as values.",
    "Rust uses `?` to pass errors upward. `io::Result` shows that `main` can return an error.",
    "Close a file before another part of the program reads it. This matters most on Windows.",
  ],
  exercise: {
    task: "Write three log lines to a temporary file. Read them back, count the lines, and print the count.",
    requirements: [
      "Use a temporary filename that belongs only to this process.",
      "Handle file errors in all three languages, or let them show on purpose.",
      "Remove the file after reading it.",
      "Print only the number of lines.",
      "Try the exercise in a folder you cannot write to. Explain the error.",
    ],
    hint: "Write all three lines as one string. Split it at each new line. On Windows, close a file before reading it. In Rust, return `io::Result` from `main` to use `?`.",
  },
  quiz: [
    {
      question: "Which Rust symbol passes a file error out of `main`?",
      options: ["`throw`", "`?`", "`recover`"],
      correctIndex: 1,
      explanation:
        "`?` returns early with the error. If `main` returns a `Result`, that error becomes the program's exit result.",
    },
    {
      question: "Why does the Go example close the file before reading it?",
      options: [
        "Go cannot read a file twice",
        "An open write handle can block readers on Windows",
        "Closing changes how the file is stored",
      ],
      correctIndex: 1,
      explanation:
        "Closing releases the write handle. On Windows, an open handle can block or interfere with another read of the same file.",
    },
    {
      question: "What do `try` and `finally` do in the TypeScript example?",
      options: [
        "Retry a failed write",
        "Run cleanup after success or failure",
        "Turn the file into JSON",
      ],
      correctIndex: 1,
      explanation:
        "`finally` runs after the `try` block, even after an error. It removes the file with `unlink`. It does not retry the write.",
    },
  ],
};
