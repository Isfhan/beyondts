import type { Lesson } from "./types";

export const firstProgram: Lesson = {
  slug: "first-program",
  number: 3,
  title: "Your first program in all three languages",
  description:
    "From console.log to a compiled binary: entry points, imports, printing and running code.",
  difficulty: "Beginner",
  minutes: 6,
  moduleId: "getting-started",
  learn: [
    "Where execution begins in each language",
    "How imports and printing differ",
    "The commands that build and run each example",
  ],
  typescript: {
    intro:
      "A TypeScript file can contain top-level statements. You do not need a main function: the runtime executes the file from the first line to the last.",
    points: [
      "console.log writes a line to standard output in Node.js.",
      "The type annotation can be omitted here, because TypeScript infers string from the literal.",
      "In a project you usually run TypeScript through Node with a loader such as tsx, or compile it first with tsc.",
      "A TypeScript file can also target the browser, where console output appears in developer tools.",
    ],
  },
  comparison: {
    problem:
      "Print the same greeting from three programs. The task is deliberately tiny so you can focus on how each language starts, imports and prints.",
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
            note: "A Go file must declare a package. `main` makes it an executable program.",
            typescript: "No equivalent line is required; a TypeScript file can run as a module or script.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports the standard formatting package. Go requires every import to be used.",
            typescript: "`console.log` is available without an import; a runtime-specific API may still need an import.",
          },
          {
            from: 5,
            to: 8,
            note: "Execution starts at `func main`. `:=` declares the message and infers `string`; `fmt.Println` adds a newline.",
            typescript: "TypeScript can execute top-level statements. `const message = ...` and `console.log` play the same role.",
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
            note: "`fn main` is the entry point of a binary. The annotation marks borrowed string data, and `println!` is a compile-time-checked formatting macro.",
            typescript: "Top-level code can run without a main function. Template strings and `console.log` replace the macro.",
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
      "The Go and Rust examples are complete executable programs. The TypeScript example is a script fragment: it assumes console is available from the runtime or browser. That is a genuine difference in the default execution model, not just syntax.",
  },
  differences: {
    go: {
      summary: "Every Go program is organized into packages, and executables start at main.",
      points: [
        "The first line, package main, declares an executable package. Library packages use a different name.",
        "func main() is the entry point. A package main without it cannot be built as a program.",
        "fmt is imported from the standard library. Unused imports are a compile error.",
        ":= declares a new variable and infers its type. It is only valid inside a function.",
        "Run it with go run main.go, or build a binary with go build.",
      ],
    },
    rust: {
      summary: "Rust binaries have a main function, and printing is a macro.",
      points: [
        "fn main() is the entry point for a binary crate.",
        "println! is a macro, which is why it has an exclamation mark. It can format arguments at compile time while checking them for type correctness.",
        "A string literal has type &str: a borrowed view of text stored in the binary.",
        "Build with rustc main.rs or, in a real project, cargo run.",
        "Semicolons end statements. The final expression without a semicolon is the block's value, though main returns ().",
      ],
    },
    caveat:
      "TypeScript is not limited to scripts. You can compile it, bundle it, and organize it into modules. The comparison is about the default starting point: a TypeScript file is a module or script, while Go and Rust programs have an explicit entry function.",
  },
  takeaways: [
    "Go executables use package main and func main.",
    "Rust binaries use fn main; println! is a macro, not a normal function.",
    "TypeScript can run top-level code through Node.js or a browser; Go and Rust need an entry point.",
    "Get comfortable building and running from the terminal. Both languages make the compiler a regular part of your workflow.",
  ],
  exercise: {
    task: "Print a three-line receipt in all three languages using a single message variable.",
    requirements: [
      "Print a title line, a total line and a thank-you line.",
      "Store at least one line in a variable instead of repeating a literal.",
      "Use console.log, fmt.Println and println! respectively.",
      "Make sure the output is exactly three lines with no extra blank line.",
    ],
    hint: "In Go, fmt.Println adds a newline after every call. In Rust, braces inside a formatted string are replaced by arguments, so keep the literal text simple. In TypeScript, a template literal makes multi-line output easy, but three separate calls are equally valid.",
  },
  quiz: [
    {
      question: "Which declaration marks a Go source file as part of an executable program?",
      options: ["package main", "import fmt", "func start()"],
      correctIndex: 0,
      explanation:
        "package main tells the Go toolchain to produce an executable. That package must also contain a func main.",
    },
    {
      question: "Why does Rust use println! instead of println?",
      options: [
        "println is a reserved type",
        "println! is a macro that performs compile-time format checking",
        "println only works on Windows",
      ],
      correctIndex: 1,
      explanation:
        "println! is a macro. The exclamation mark is part of its name, and Rust uses it to expand formatting code and check arguments at compile time.",
    },
    {
      question: "Where does execution start in a Rust binary?",
      options: ["The first line of the file", "fn main()", "The first impl block"],
      correctIndex: 1,
      explanation:
        "A Rust binary starts at fn main(). Top-level statements cannot execute on their own as they can in a TypeScript script.",
    },
  ],
};
