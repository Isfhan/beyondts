import type { Lesson } from "./types";

export const firstProgram: Lesson = {
  slug: "first-program",
  number: 3,
  title: "Your first program in all three languages",
  description:
    "Compare program startup, imports, printing, and run commands in all three languages.",
  difficulty: "Beginner",
  minutes: 6,
  moduleId: "getting-started",
  learn: [
    "Where each program starts",
    "How imports and printing differ",
    "The commands that build and run each example",
  ],
  typescript: {
    intro:
      "A TypeScript file can hold top-level code. You need no `main` function. The program runs from the first line to the last.",
    points: [
      "`console.log` prints a line in Node.js.",
      "You can omit the type label here. TypeScript works out `string` from the text.",
      "In a project, you usually run TypeScript with Node and a loader such as `tsx`. Or compile it to JavaScript with `tsc` first.",
      "A TypeScript file can also run in a browser. The output appears in the developer tools.",
    ],
  },
  comparison: {
    problem:
      "Print the same greeting in three programs. The task is small. Focus on startup, imports, and printing.",
    code: {
      typescript: {
        filename: "hello.ts",
        code: `const message: string = "Hello, World!";

console.log(message);`,
        output: "Hello, World!",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`package main` marks this as a runnable program. Every Go file must name its package.",
            typescript: "TypeScript needs no package line. It can run top-level code.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` for printing. You must use every import.",
            typescript: "`console.log` is built in. Import a tool only when you need something extra.",
          },
          {
            from: 5,
            to: 8,
            note: "`main` starts the program. `:=` creates `message` and works out `string`. `fmt.Println` prints it and adds a new line.",
            typescript: "TypeScript can run top-level code. `const message = ...` and `console.log` do the same jobs.",
          },
        ],
        code: `package main

import "fmt"

func main() {
    message := "Hello, World!"
    fmt.Println(message)
}`,
        output: "Hello, World!",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "`main` starts the program. `&str` marks borrowed text that the function does not own. `println!` prints it and checks the format before runtime.",
            typescript: "TypeScript can run top-level code, with no `main`. A template string and `console.log` handle printing.",
          },
        ],
        code: `fn main() {
    let message: &str = "Hello, World!";
    println!("{message}");
}`,
        output: "Hello, World!",
      },
    },
    note:
      "Go and Rust need complete programs. TypeScript can use a short script with `console` from Node or a browser. Their startup rules differ.",
  },
  differences: {
    go: {
      summary:
        "Go code is grouped into packages. A runnable program starts at `main`.",
      points: [
        "`package main` marks a runnable program. Library packages use another name.",
        "`func main()` is where the program starts. A `package main` without it cannot build as a program.",
        "`fmt` comes with Go. An unused import is an error before runtime.",
        "`:=` creates a name and works out its type. It works only inside a function.",
        "Use `go run main.go` to run it. Use `go build` to build a program file.",
      ],
    },
    rust: {
      summary:
        "A runnable Rust program starts at `main`. `println!` is a macro that generates code before runtime.",
      points: [
        "`fn main()` is where a runnable program starts.",
        "`println!` is a macro, so its name has `!`. It fills the placeholders and checks their types before runtime.",
        "Quoted text has type `&str`. It points to text in the program file. The function does not own a copy.",
        "Build with `rustc main.rs`. In a real project, use `cargo run`.",
        "A semicolon ends a statement. A block's last expression can return a value without one. `main` returns `()`.",
      ],
    },
    caveat:
      "You can compile TypeScript to JavaScript, bundle it, and split it into modules. Compare the usual startup here. Go and Rust need an explicit start function.",
  },
  takeaways: [
    "Runnable Go programs use `package main` and `func main`.",
    "Runnable Rust programs use `fn main`. `println!` is a macro, not a function.",
    "TypeScript can run top-level code in Node or a browser. Go and Rust need a start function.",
    "Practice building and running code in the terminal. Both languages make checks a regular part of your work.",
  ],
  exercise: {
    task: "Print a three-line receipt in all three languages. Use one message variable.",
    requirements: [
      "Print a title, a total, and a thank-you line.",
      "Store at least one line in a variable. Do not repeat the same text.",
      "Use `console.log`, `fmt.Println`, and `println!` in that order.",
      "Print exactly three lines. Do not add a blank line.",
    ],
    hint: "Go's `fmt.Println` adds a new line each time. Rust replaces braces in the format string with values. In TypeScript, use three calls or a template string.",
  },
  quiz: [
    {
      question: "Which line marks a Go file as part of a runnable program?",
      options: ["`package main`", "`import fmt`", "`func start()`"],
      correctIndex: 0,
      explanation:
        "`package main` tells Go to build a runnable program. That package must also contain `func main`.",
    },
    {
      question: "Why does Rust use `println!` instead of `println`?",
      options: [
        "`println` is a reserved type",
        "`println!` is a macro that checks the format before runtime",
        "`println` works only on Windows",
      ],
      correctIndex: 1,
      explanation:
        "`println!` is a macro that generates code before runtime. The `!` is part of its name. It fills the placeholders and checks values before runtime.",
    },
    {
      question: "Where does a runnable Rust program start?",
      options: ["The first line of the file", "`fn main()`", "The first `impl` block"],
      correctIndex: 1,
      explanation:
        "A runnable Rust program starts at `fn main()`. Top-level lines cannot run by themselves as they can in a TypeScript script.",
    },
  ],
};
