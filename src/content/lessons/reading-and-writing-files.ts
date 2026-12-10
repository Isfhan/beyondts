import type { Lesson } from "./types";

export const readingAndWritingFiles: Lesson = {
  slug: "reading-and-writing-files",
  number: 22,
  title: "Reading and writing files",
  description:
    "Write a text file, read it back, and delete it when you are done.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "backend-development",
  learn: [
    "How to write a file and read it back in each language",
    "Why Go hands back an error value when a file step fails",
    "How `try`/`finally`, `defer`, and `Result` make sure the file is removed",
  ],
  typescript: {
    intro:
      "Node includes file tools in `node:fs`. The version that returns a promise lets you start the work and continue when it finishes, without freezing the program. People call that style async/await. The computer can still refuse the work. The disk may be full, the path may be wrong, or you may not have permission.",
    points: [
      "Use `node:fs/promises` so each call returns a promise. A promise is a value that arrives later. The older `node:fs` style uses a callback instead.",
      "`writeFile` and `readFile` return promises. If the step fails, the promise is rejected.",
      "A `finally` block runs whether the `try` block succeeds or fails. That is a good place to delete a temporary file.",
      "A file you open with `fs.open` must be closed. `writeFile` and `readFile` close the file for you.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 7,
            note: "These lines bring in printing, file tools, and a way to trim extra space from text. An import you never use stops the program from being built.",
            typescript: "In TypeScript, the same jobs come from `node:fs/promises`, `node:os`, and `node:path`.",
          },
          {
            from: 9,
            to: 19,
            note: "`os.CreateTemp` opens a new file with a unique name in the temporary folder. The error is checked, and the path is saved. `defer` removes the file when `main` ends.",
            typescript: "In TypeScript, `join(tmpdir(), name)` builds a path. `try` and `finally` make sure the file is removed.",
          },
          {
            from: 21,
            to: 30,
            note: "The text is written, and the error is checked. The file is then closed before it is read. Closing it lets Windows stop holding the file.",
            typescript: "In TypeScript, `await writeFile(...)` writes the file and closes it for you.",
          },
          {
            from: 32,
            to: 41,
            note: "The file is read as bytes, turned into text, trimmed, and printed. The closing `}` ends `main`, and then the removal scheduled with `defer` runs.",
            typescript: "In TypeScript, `await readFile(path, 'utf8')` reads the text, `trim()` removes extra space, and the `finally` block removes the file.",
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
            note: "These lines bring in the temporary folder, file tools, and the error type used for file work.",
            typescript: "In TypeScript, `node:fs/promises`, `node:os`, and `node:path` cover the same jobs.",
          },
          {
            from: 5,
            to: 11,
            note: "`main` gives back `io::Result`, so `?` can stop early and pass a file error upward. The file name includes the process id and lives in the temporary folder.",
            typescript: "In TypeScript, the temp path is built in a similar way. If a file call fails, the promise is rejected.",
          },
          {
            from: 13,
            to: 16,
            note: "`fs::write` creates the file, or replaces it if it is already there. `&file` looks at the path without taking it. `?` stops and hands the error back if the write fails.",
            typescript: "In TypeScript, `await writeFile(file, text)` does the write.",
          },
          {
            from: 18,
            to: 23,
            note: "The text is read and printed, then the file is removed. `Ok(())` means success with no extra value. Any of these steps can fail and hand back the same kind of error. The closing `}` ends `main`.",
            typescript: "In TypeScript, `await readFile` reads the text, it is printed, and `unlink` in `finally` removes the file.",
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
      "The programs write real bytes and read them back. Go closes the file before reading it, because Windows can lock a file that is still open. Rust's `main` gives back `io::Result`, so an error is handed back instead of ignored. TypeScript uses `finally` so the file is always closed.",
  },
  differences: {
    go: {
      summary: "Go hands back an error value, and `defer` runs cleanup when the function ends.",
      points: [
        "`os.CreateTemp` creates a file with a unique name and opens it. Go picks the temporary folder for you.",
        "`defer os.Remove(path)` plans the delete. It runs when `main` returns.",
        "The file is closed before it is read. On Windows, a file that is still open for writing can block a reader.",
        "`os.ReadFile` returns all the bytes and an error. Turn the bytes into text with `string(data)`.",
        "Errors are ordinary values. This example stops the program with `panic` to keep the demo short. A real program would return the error or write it to a log.",
      ],
    },
    rust: {
      summary: "In Rust, a file step can fail. The answer is a `Result`: success, or an error you pass upward.",
      points: [
        "`std::env::temp_dir` gives the temporary folder. Putting the process id in the file name makes a name clash less likely.",
        "`fs::write` creates the file, or replaces it if it is already there. `fs::read_to_string` reads the text.",
        "`?` returns early when a file step fails. `main` can return a `Result` so the program reports that error.",
        "`fs::remove_file` deletes the file. Each helper closes the file when it finishes.",
        "Rust does not throw for file errors. The error is a value inside the `Result`.",
      ],
    },
    caveat:
      "All three examples use the shared temporary folder. In a real service, choose paths on purpose. Do not trust path pieces that a user supplies. A temporary file is not private only because it is temporary. The TypeScript `finally` block can also fail while deleting the file. That new error would replace the first error.",
  },
  takeaways: [
    "File steps can fail. Plan for those errors as part of the program.",
    "In TypeScript, `try` and `finally` still run the cleanup when a step fails.",
    "In Go, `defer` keeps the cleanup next to the line that opened the file. Errors come back as values.",
    "In Rust, `?` passes a file error upward. The return type `io::Result` says that can happen.",
    "Close a file before another part of the program reads it. This matters most on Windows.",
  ],
  exercise: {
    task: "Write three log lines to a temporary file, read them back, count the lines, and print the count.",
    requirements: [
      "Use a temporary file whose name belongs only to this running program.",
      "In all three languages, handle the file error, or let it show up on purpose.",
      "Delete the file after you read it.",
      "Print only the number of lines.",
      "Try the exercise once in a folder you cannot write to, and explain the error you get.",
    ],
    hint: "Write the three lines as one string, then split that string where each new line starts. Close a file before you read it on Windows. In Rust, if `main` returns `io::Result`, you can use `?` inside the example.",
  },
  quiz: [
    {
      question: "Which Rust symbol passes a file error out of `main`?",
      options: ["the word `throw`", "the `?` symbol", "the word `recover`"],
      correctIndex: 1,
      explanation:
        "The `?` symbol returns early and carries the error with it. `main` can return a `Result`, so that error becomes the program's result when it exits.",
    },
    {
      question: "Why does the Go example close the file before it reads the file?",
      options: [
        "Go cannot read a file twice",
        "A file still open for writing can block a reader on Windows",
        "Closing changes how the file is stored",
      ],
      correctIndex: 1,
      explanation:
        "Closing lets go of the write handle. On Windows, a handle that is still open can stop another read of the same file, or get in its way.",
    },
    {
      question: "What does `try` and `finally` do in the TypeScript example?",
      options: [
        "It tries the write again on its own when the write fails",
        "It runs the cleanup whether the step succeeds or fails",
        "It turns the file into JSON, a text format for data",
      ],
      correctIndex: 1,
      explanation:
        "`finally` always runs after the `try` block. That is the right place to delete the file with `unlink`. It does not try the write again.",
    },
  ],
};
