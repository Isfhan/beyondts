import type { Lesson } from "./types";

export const firstProgram: Lesson = {
  slug: "first-program",
  number: 3,
  title: "Your first program in all three languages",
  description:
    "From `console.log` to a program file you can run: where the program starts, bringing tools in, printing, and running code.",
  difficulty: "Beginner",
  minutes: 6,
  moduleId: "getting-started",
  learn: [
    "Where the program starts in each language",
    "How bringing tools in, and printing, differ",
    "The commands that build and run each example",
  ],
  typescript: {
    intro:
      "A TypeScript file can hold lines at the top. You do not need a `main` function. The program runs the file from the first line to the last.",
    points: [
      "`console.log` writes a line of output in Node.js.",
      "You can skip the type label here, because TypeScript works out `string` from the text you wrote.",
      "In a project you usually run TypeScript through Node with a loader such as `tsx`, or turn it into JavaScript first with `tsc`.",
      "A TypeScript file can also run in the browser, where that output shows up in the developer tools.",
    ],
  },
  comparison: {
    problem:
      "Print the same greeting from three programs. The task is deliberately tiny so you can focus on how each language starts, brings tools in, and prints.",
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
            note: "A Go file must say which package it belongs to. `main` means this is a program you can run.",
            typescript: "TypeScript does not need this line. The file can run on its own.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in Go's printing tools. You have to use whatever you bring in.",
            typescript: "`console.log` is already there. You only import something when you need a tool that is not built in.",
          },
          {
            from: 5,
            to: 8,
            note: "The program starts at `func main`. `:=` creates `message` and sees that it is text. `fmt.Println` prints it and moves to the next line.",
            typescript: "TypeScript can run lines at the top of the file. `const message = ...` and `console.log` do the same job.",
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
            note: "`fn main` is where a Rust program starts. The type on the text says this is borrowed text: the function looks at it, but does not keep it. `println!` prints it, and Rust checks the blanks before the program runs.",
            typescript: "TypeScript can run code at the top of the file, with no `main`. A template string and `console.log` do the printing.",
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
      "The Go and Rust examples are complete programs you can run. The TypeScript example is a short script. It assumes `console` is already there, in Node or in the browser. That is a real difference in how each language starts, not just different spelling.",
  },
  differences: {
    go: {
      summary:
        "Every Go program is split into packages, and a program you can run starts at `main`.",
      points: [
        "The first line, `package main`, says this package is a program you can run. Library packages use a different name.",
        "`func main()` is where the program starts. A `package main` without it cannot be built as a program.",
        "`fmt` comes from the tools that ship with Go. An import you never use is an error before the program runs.",
        "`:=` creates a new name and works out its type from the value. It is only allowed inside a function.",
        "Run it with `go run main.go`, or build a program file with `go build`.",
      ],
    },
    rust: {
      summary:
        "A Rust program you can run has a `main` function, and printing uses a macro, a tool that writes code for you before the program runs.",
      points: [
        "`fn main()` is where a program you can run starts.",
        "`println!` is a macro, which is why it has an exclamation mark. It fills in the blanks and checks their types before the program runs.",
        "Text in quotes has type `&str`. That is a look at text stored inside the program file. The function does not keep its own copy.",
        "Build with `rustc main.rs` or, in a real project, `cargo run`.",
        "A semicolon ends a line that does something. If the last line of a block produces a value and has no semicolon, that value is the result of the block. `main` returns `()`.",
      ],
    },
    caveat:
      "TypeScript can be more than a short script. You can turn it into JavaScript, pack the files into one, and split the code into files that bring each other in. This comparison is about the usual starting point. A TypeScript file is a script, or a file other files can bring in. A Go or Rust program has a function, written out, where it starts.",
  },
  takeaways: [
    "Go programs you can run use `package main` and `func main`.",
    "Rust programs you can run use `fn main`. `println!` is a macro, not a normal function.",
    "TypeScript can run code at the top of a file, in Node.js or a browser. Go and Rust need a function where the program starts.",
    "Get used to building and running from the terminal. Both languages make the checker a regular part of your work.",
  ],
  exercise: {
    task: "Print a three-line receipt in all three languages, using one message variable.",
    requirements: [
      "Print a title line, a total line, and a thank-you line.",
      "Store at least one line in a variable instead of repeating the same text.",
      "Use `console.log`, `fmt.Println`, and `println!` in that order.",
      "Make sure the output is exactly three lines, with no extra blank line.",
    ],
    hint: "In Go, `fmt.Println` adds a new line after every call. In Rust, braces inside the printed string are replaced by the values you pass, so keep the fixed text simple. In TypeScript, a string written with backticks makes several lines easy, but three separate calls work too.",
  },
  quiz: [
    {
      question: "Which line marks a Go file as part of a program you can run?",
      options: ["`package main`", "`import fmt`", "`func start()`"],
      correctIndex: 0,
      explanation:
        "`package main` tells Go's tools to make a program you can run. That package must also contain `func main`.",
    },
    {
      question: "Why does Rust use `println!` instead of `println`?",
      options: [
        "`println` is a reserved type",
        "`println!` is a macro that checks the format before the program runs",
        "`println` only works on Windows",
      ],
      correctIndex: 1,
      explanation:
        "`println!` is a macro, a tool that writes code for you before the program runs. The exclamation mark is part of its name. Rust uses it to fill in the blanks and check the values before the program runs.",
    },
    {
      question: "Where does a Rust program you can run start?",
      options: ["The first line of the file", "`fn main()`", "The first `impl` block"],
      correctIndex: 1,
      explanation:
        "A Rust program you can run starts at `fn main()`. Lines at the top of the file cannot run on their own the way they can in a TypeScript script.",
    },
  ],
};
