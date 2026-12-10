import type { Lesson } from "./types";

export const mutability: Lesson = {
  slug: "mutability",
  number: 19,
  title: "Mutability",
  description:
    "Learn how `const`, `let`, and `mut` control names and values. See what changes when objects are shared.",
  difficulty: "Intermediate",
  minutes: 8,
  moduleId: "language-differences",
  learn: [
    "Why a TypeScript `const` object can still change",
    "What a Go `const` prevents",
    "Why Rust values cannot change unless you allow it",
  ],
  typescript: {
    intro:
      "TypeScript's `const` protects the name, not the object. `readonly` checks properties while you write. `Object.freeze` freezes only the top level at runtime.",
    points: [
      "`const` stops a new assignment to the name. It does not freeze the object's properties.",
      "`readonly` checks property assignments while you write. It has no effect at runtime.",
      "`Object.freeze` freezes only the top level. Nested objects can still change.",
      "Spread syntax, `...`, makes a changed copy. The original object stays the same.",
    ],
  },
  comparison: {
    problem:
      "Start with a config value of 2. Create an updated value of 3 and print both. Focus on the difference between the name and the value it holds.",
    code: {
      typescript: {
        filename: "config.ts",
        code: `type Config = {
  readonly retries: number;
};

const base: Config = { retries: 2 };
const next = { ...base, retries: 3 };

console.log(base.retries, next.retries);`,
        output: "2 3",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`package main` marks this file as a runnable Go program.",
            typescript: "TypeScript needs no package line.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` to print the two numbers.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 7,
            note: "`Config` groups named fields. Go variables can change, but fields have no `readonly` option.",
            typescript: "TypeScript's `readonly` blocks assignments to `retries` while you write. It has no effect at runtime.",
          },
          {
            from: 9,
            to: 12,
            note: "`base` holds the struct. Assigning it to `n` copies the struct, so changes to `n` do not affect `base`.",
            typescript: "The spread syntax creates a new object. Only that object's `retries` becomes 3.",
          },
          {
            from: 13,
            to: 14,
            note: "Print both retry counts. The last `}` ends `main`.",
            typescript: "The log prints 2 for `base.retries` and 3 for `next.retries`.",
          },
        ],
        code: `package main

import "fmt"

type Config struct {
    Retries int
}

func main() {
    base := Config{Retries: 2}
    n := base
    n.Retries = 3
    fmt.Println(base.Retries, n.Retries)
}`,
        output: "2 3",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "`Config` groups named fields. `Copy` lets assignment copy the value instead of moving it. A Rust name needs `mut` before its value can change.",
            typescript: "A TypeScript object name refers to an object. Spread copies its top-level fields into a new object.",
          },
          {
            from: 6,
            to: 15,
            note: "`base` cannot change. `updated` is `mut`, so it can. Changing the copy leaves `base` alone. The print shows 2 and 3, and the last `}` ends `main`.",
            typescript: "The original stays at 2 because spread created a new object with 3.",
          },
        ],
        code: `#[derive(Clone, Copy)]
struct Config {
    retries: u32,
}

fn main() {
    let base = Config { retries: 2 };
    let mut updated = base;
    updated.retries = 3;
    println!(
        "{} {}",
        base.retries,
        updated.retries
    );
}`,
        output: "2 3",
      },
    },
    note:
      "All print `2 3`. TypeScript `const` blocks a new value for the name. Go variables can change, and struct assignment copies. Rust needs `mut` for changes.",
  },
  differences: {
    go: {
      summary: "Go variables can change. A `const` holds a value fixed at compile time.",
      points: [
        "`const` accepts only values the compiler can calculate at compile time. It cannot hold a struct created at runtime.",
        "Structs and arrays are copied on assignment. Slices and maps refer to shared storage.",
        "Go has no `readonly` field or `const` method. Use lowercase field names to hide them from other packages. Design methods to show whether they change values.",
        "A pointer receiver can change the struct. A value receiver gets a copy and cannot change the caller's struct.",
      ],
    },
    rust: {
      summary: "A name cannot change unless you write `mut`.",
      points: [
        "`let x = 3` cannot be reassigned. `let mut x = 3` can.",
        "Mark the name `mut` before taking `&mut`. The borrow checker allows only one mutable reference at a time.",
        "Shadowing creates a new name with the same spelling. It is often clearer than changing the old value.",
        "`Cell`, `RefCell`, and `Mutex` allow changes through shared references. Their checks run at runtime or when you take the lock.",
      ],
    },
    caveat:
      "`readonly` has no runtime effect. `Object.freeze` leaves nested objects changeable. Go `const` is fixed at compile time. Rust `mut` does not freeze heap data.",
  },
  takeaways: [
    "TypeScript `const` blocks a new value for the name. The object can still change.",
    "Both `readonly` and `Object.freeze` affect only the level you apply them to. Nested values need their own checks.",
    "A Go variable can change. A `const` holds a value fixed at compile time.",
    "Rust values cannot change by default. Add `mut` when the value should change.",
    "Decide whether you need a new value or a visible change before choosing a tool.",
  ],
  exercise: {
    task: "Create a settings object with a retry count. Make an updated copy without changing the original.",
    requirements: [
      "TypeScript: use a `readonly` type and object spread, `{ ...base }`.",
      "Go: use a struct and assignment to show the copy.",
      "Rust: derive `Copy` and mark the updated name `mut`.",
      "Print both retry counts on one line.",
      "Explain why the original stays unchanged in each language.",
    ],
    hint: "Use 2 and 3. Go's `updated := base` copies the struct. Rust's assignment copies because `Config` is `Copy`. TypeScript spread creates a new object.",
  },
  quiz: [
    {
      question: "What does a TypeScript `const` prevent?",
      options: [
        "Changing properties on the object",
        "Assigning a new value to the name",
        "Passing the object to a function",
      ],
      correctIndex: 1,
      explanation:
        "A `const` name cannot be assigned a new value. The object can still change unless you use `readonly` or freeze it.",
    },
    {
      question: "What can a Go `const` hold?",
      options: [
        "Any struct created at runtime",
        "Only values fixed at compile time",
        "A pointer you can change",
      ],
      correctIndex: 1,
      explanation:
        "A Go constant holds a value fixed at compile time, such as a number, string, or boolean. A struct value cannot be a `const`.",
    },
    {
      question: "When does Rust require `mut` on a name?",
      options: [
        "Only when the value is a `String`",
        "Whenever the name or a value reached through it will change",
        "Only inside a function",
      ],
      correctIndex: 1,
      explanation:
        "`mut` allows assignment and mutable borrows. Without it, the compiler rejects changes, even to a small integer.",
    },
  ],
};
