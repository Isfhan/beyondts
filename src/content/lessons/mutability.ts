import type { Lesson } from "./types";

export const mutability: Lesson = {
  slug: "mutability",
  number: 19,
  title: "Mutability",
  description:
    "`const`, `let`, and `mut`. The difference between the name, the value, and state that is shared.",
  difficulty: "Intermediate",
  minutes: 8,
  moduleId: "language-differences",
  learn: [
    "Why a TypeScript `const` object can still change",
    "What a Go `const` actually prevents",
    "How Rust makes “cannot change” the default",
  ],
  typescript: {
    intro:
      "TypeScript's `const` stops you from pointing the name at a new value. It does not freeze the value. A `const` object can still have its properties changed. `readonly` adds a check while you write. `Object.freeze` freezes only the top level when the program runs. Making every nested value unable to change is a separate choice.",
    points: [
      "`const` protects the name. It does not protect the object's properties.",
      "A `readonly` property is a limit while you write. It is removed when the program runs.",
      "`Object.freeze` freezes only the top level. Nested objects can still change.",
      "Copy-on-write with `...` spread makes a changed copy. The original stays as it was.",
    ],
  },
  comparison: {
    problem:
      "Start with a config value of 2, create an updated value of 3, and print both. The example separates the name from the value it holds.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the tool that prints the two numbers.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 7,
            note: "`Config` is a group of named fields. In Go, a variable can change. A field cannot be marked as one that cannot change.",
            typescript: "In TypeScript, `readonly` marks `retries` as a field that should not change. That check is gone when the program runs.",
          },
          {
            from: 9,
            to: 12,
            note: "`base` holds the whole group of fields. Copying it into `n` makes a separate copy, so changing `n` does not change `base`.",
            typescript: "In TypeScript, `{ ...base, retries: 3 }` makes a new object and changes `retries` only on that copy.",
          },
          {
            from: 13,
            to: 14,
            note: "Both numbers are printed. The closing `}` ends `main`.",
            typescript: "In TypeScript, the log prints the original number and the number from the copy.",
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
            note: "`Config` is a group of named fields. `Copy` means a new name gets its own copy, instead of taking the only one. In Rust, a name cannot change its value unless you write `mut`.",
            typescript: "In TypeScript, an object name points at the object. `{ ...base }` copies the top-level fields into a new object.",
          },
          {
            from: 6,
            to: 15,
            note: "`base` cannot change. `updated` is marked `mut`, so it can. Changing the copy does not change the original. The print shows both numbers, and the closing `}` ends `main`.",
            typescript: "In TypeScript, the original stays at 2 because the spread made a new object with 3.",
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
      "The printed result is the same. The rules are not. In TypeScript, `const` stops the name from pointing at a new value, but the object's fields can still change. In Go, a normal variable can change, and assigning a struct copies it. In Rust, a name cannot change unless you write `mut`.",
  },
  differences: {
    go: {
      summary: "A variable can change. `const` is a value fixed while the program is built.",
      points: [
        "`const` only accepts values the compiler can compute while you write. It cannot hold a struct, a group of named fields, created when the program runs.",
        "Assignment copies structs and arrays. A slice, a view of a list, and a map hold a look at shared storage.",
        "There is no `readonly` field and no `const` method. Use a field whose name starts with a lowercase letter, so other packages cannot see it, and design the functions to show what you meant.",
        "A pointer receiver can change the struct. A pointer is an address that points at the value. A value receiver gets a copy, so it cannot change the caller's struct.",
      ],
    },
    rust: {
      summary: "A name cannot change unless you write `mut`.",
      points: [
        "`let x = 3` cannot point at a new value. `let mut x = 3` can.",
        "The name must be `mut` before you take `&mut`. The borrow checker allows only one look that can change the value. A borrow is a look at the value without taking it.",
        "Shadowing creates a new name with the same spelling. That is often clearer than changing the old value.",
        "Changing a value through a shared look uses types such as `Cell`, `RefCell`, and `Mutex`. You write them down. The check happens when the program runs, or when you take the lock.",
      ],
    },
    caveat:
      "TypeScript's `readonly` is removed when the program is built, so it cannot protect data then. `Object.freeze` freezes only the top level. Nested objects can still change unless you freeze them too. Go's `const` is for values fixed while the program is built. It is not a rule about a name. Rust's `mut` is about the name and its borrows, looks at the value without taking it. It does not promise that the heap memory underneath is frozen.",
  },
  takeaways: [
    "TypeScript `const` stops you from pointing the name at a new value. The object can still change.",
    "`readonly` and `Object.freeze` cover the top level. Apply them to every nested value if those must stay fixed too.",
    "A Go variable can change. `const` only covers values fixed while the program is built.",
    "Rust makes “cannot change” the default. You write `mut` when a local value should change.",
    "Decide whether you need a new value, or a change that others can see, before you pick the tool.",
  ],
  exercise: {
    task: "Create a settings object with a retry count, then produce an updated copy without changing the original.",
    requirements: [
      "TypeScript: use a `readonly` type and object spread, `{ ...base }`.",
      "Go: use a struct, a group of named fields, and assignment to show the copy.",
      "Rust: derive `Copy`, so assignment copies the value, and use a local name marked `mut` for the updated version.",
      "Print both retry counts on one line.",
      "Explain why the original is unchanged in each language.",
    ],
    hint: "The original value is 2 and the updated value is 3. In Go, `updated := base` copies the struct, a group of named fields. In Rust, `let mut updated = base` copies because `Config` is `Copy`. In TypeScript, `{ ...base, retries: 3 }` creates a new object.",
  },
  quiz: [
    {
      question: "What does a TypeScript `const` prevent?",
      options: [
        "Changing properties on the object",
        "Pointing the name at a new value",
        "Passing the object to a function",
      ],
      correctIndex: 1,
      explanation:
        "A `const` name cannot point at a different value. The object it points at can still change unless you add `readonly` or freeze it.",
    },
    {
      question: "What can a Go `const` hold?",
      options: [
        "Any struct, a group of named fields, created when the program runs",
        "Only values fixed while the program is built",
        "A pointer, an address that points at a value, that you can change",
      ],
      correctIndex: 1,
      explanation:
        "A Go constant is a value fixed while the program is built, such as a number, a string, or a boolean. A struct value cannot be a Go `const`.",
    },
    {
      question: "When does Rust require `mut` on a name?",
      options: [
        "Only when the value is a `String`",
        "Whenever the name, or the value you are looking at through it, will change",
        "Only inside a function",
      ],
      correctIndex: 1,
      explanation:
        "`mut` allows a new assignment and a borrow that can change the value. A borrow is a look at the value without taking it. Without `mut`, the compiler rejects the change, even for a small whole number.",
    },
  ],
};
