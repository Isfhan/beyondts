import type { Lesson } from "./types";

export const whyGoAndRust: Lesson = {
  slug: "why-go-and-rust",
  number: 1,
  title: "Why learn Go and Rust?",
  description:
    "Two backend languages, two different promises. See what each one offers a TypeScript developer.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "getting-started",
  learn: [
    "What Go and Rust are actually designed to optimize for",
    "How both differ from TypeScript at runtime",
    "Which language is the easier next step, and why",
  ],
  typescript: {
    intro:
      "You already know how to model data, write functions and handle async work. That knowledge transfers directly. What changes is the set of rules around it.",
    points: [
      "TypeScript types are checked, then erased. At runtime, JavaScript sees plain values.",
      "The JavaScript engine manages memory with a garbage collector, so you rarely think about who owns a value.",
      "A Node.js service runs inside a JavaScript runtime. A Go or Rust service usually runs as its own executable.",
    ],
  },
  comparison: {
    problem:
      "Represent a user and generate a profile line. You have written this exact TypeScript a hundred times. The interesting part is what each compiler asks you to say out loud.",
    code: {
      typescript: {
        filename: "profile.ts",
        code: `type User = {
  name: string;
  years: number;
};

function describe(user: User): string {
  const years = user.years;
  return \`\${user.name}: \${years} years\`;
}

const user: User = {
  name: "Ada",
  years: 6,
};
console.log(describe(user));`,
        output: "Ada: 6 years",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Declares that this file belongs to the executable `main` package. Go needs a package before any declarations.",
            typescript: "TypeScript has no package declaration. A file is a module, and Node can execute it directly.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` for printing and formatting text. Go only allows imports that are actually used.",
            typescript: "TypeScript imports modules too, but `console.log` is available globally without an import.",
          },
          {
            from: 5,
            to: 8,
            note: "A struct defines the fields of a user. Capitalized fields are exported, and each field has an explicit type.",
            typescript: "A `type User = { ... }` describes the same shape. TypeScript checks it, then erases it at runtime.",
          },
          {
            from: 10,
            to: 16,
            note: "The function takes a User by value and returns a string. `fmt.Sprintf` replaces placeholders instead of using a template literal.",
            typescript: "A function parameter and return can be annotated. Template strings usually replace `Sprintf`.",
          },
          {
            from: 18,
            to: 24,
            note: "`main` is the entry point. `:=` creates the user and infers its type; the fields are named in the composite literal.",
            typescript: "A TypeScript script can run top-level code. An object literal looks similar but does not require `:=` or a main function.",
          },
        ],
        code: `package main

import "fmt"

type User struct {
    Name  string
    Years int
}

func describe(user User) string {
    return fmt.Sprintf(
        "%s: %d years",
        user.Name,
        user.Years,
    )
}

func main() {
    user := User{
        Name:  "Ada",
        Years: 6,
    }
    fmt.Println(describe(user))
}`,
        output: "Ada: 6 years",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "A struct owns its data. `name: String` owns heap text, while `years: u32` is a fixed-width unsigned integer.",
            typescript: "A `type User` describes the same shape. TypeScript strings do not expose ownership; the garbage collector manages memory.",
          },
          {
            from: 6,
            to: 12,
            note: "`&User` borrows the value so the function can read it without taking ownership. `format!` builds and returns an owned String.",
            typescript: "A function can take a User by reference implicitly and return a template string. There is no borrow marker.",
          },
          {
            from: 14,
            to: 20,
            note: "`main` is the entry point. `String::from` creates owned text. `describe(&user)` borrows the user, and `println!` is a formatting macro.",
            typescript: "Top-level code can run without `main`. Strings are primitives, and `console.log` is a function rather than a macro.",
          },
        ],
        code: `struct User {
    name: String,
    years: u32,
}

fn describe(user: &User) -> String {
    format!(
        "{}: {} years",
        user.name,
        user.years
    )
}

fn main() {
    let user = User {
        name: String::from("Ada"),
        years: 6,
    };
    println!("{}", describe(&user));
}`,
        output: "Ada: 6 years",
      },
    },
    note:
      "This tiny program does not show performance or safety differences. Those appear as programs grow. Here, notice the shape of the type and the fact that every value is explicit.",
  },
  differences: {
    go: {
      summary: "Go keeps the shape familiar, then makes the labels explicit.",
      points: [
        "A struct is a named product type. There is no separate object literal syntax: you write User{Name: ...}.",
        "Any field you leave out gets its zero value. An int becomes 0 and a string becomes an empty string, not undefined.",
        "Capitalization controls visibility across packages. Exported fields start with a capital letter.",
        "The compiler rejects unused variables and imports, so small mistakes are caught before the program runs.",
      ],
    },
    rust: {
      summary: "Rust keeps the data model, then adds strict rules about who owns it.",
      points: [
        "String owns heap-allocated text. In this example the function takes &User, which borrows the value instead of taking ownership.",
        "Every field must be initialized. There is no undefined, no null and no implicit default.",
        "Fields are private by default. This example lives in one module, so it can access them directly.",
        "The compiler works hard to prove memory safety, which is why the first Rust programs can feel like a negotiation.",
      ],
    },
    caveat:
      "It is tempting to say Go is “simple” and Rust is “complex”. A more useful distinction is where each language spends complexity. Go spends it on explicit, predictable code. Rust spends it on compile-time guarantees. Both trade away some conveniences you get from TypeScript.",
  },
  takeaways: [
    "Go optimizes for small, explicit programs, fast builds and a very readable standard library.",
    "Rust optimizes for memory safety and performance without a garbage collector.",
    "TypeScript runs on a JavaScript runtime. Go and Rust compile to native executables.",
    "Learn the mental model before the syntax. Most migration pain comes from importing TypeScript assumptions that no longer hold.",
  ],
  exercise: {
    task: "Create a Project type or struct in all three languages with a name and a star count, then print a one-line summary.",
    requirements: [
      "Use a string for the name and an integer for the star count.",
      "Create one project called “BeyondTS” with 12 stars.",
      "Print: BeyondTS has 12 stars.",
      "In Rust, avoid cloning the String just to print it.",
    ],
    hint: "Start with the TypeScript version you would write in ten seconds. Now ask: which parts are types, which parts are values, and who owns those values? In Rust, borrowing a string is cheaper than cloning it.",
  },
  quiz: [
    {
      question: "What happens to TypeScript types when the program runs?",
      options: [
        "They are enforced at runtime by the JavaScript engine",
        "They are erased during compilation",
        "They are converted into Go interfaces",
      ],
      correctIndex: 1,
      explanation:
        "TypeScript types are a compile-time tool. The emitted JavaScript contains no type annotations, so runtime validation requires separate code.",
    },
    {
      question: "Which language uses ownership and borrowing to manage memory?",
      options: ["TypeScript", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust enforces ownership rules at compile time. Go and JavaScript use garbage collection instead.",
    },
    {
      question: "Why can a Go or Rust service be easier to deploy than a Node.js one?",
      options: [
        "They cannot use external libraries",
        "They usually compile to an executable that does not need a language runtime installed",
        "They do not need any operating system",
      ],
      correctIndex: 1,
      explanation:
        "A compiled Go or Rust service typically ships as an executable. That removes the Node.js runtime and node_modules directory from the deployment artifact.",
    },
  ],
};
