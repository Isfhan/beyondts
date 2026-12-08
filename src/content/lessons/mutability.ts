import type { Lesson } from "./types";

export const mutability: Lesson = {
  slug: "mutability",
  number: 19,
  title: "Mutability",
  description:
    "const, let, mut and the difference between binding, value and shared state.",
  difficulty: "Intermediate",
  minutes: 8,
  moduleId: "language-differences",
  learn: [
    "Why a TypeScript const object can still change",
    "What Go const actually prevents",
    "How Rust makes immutability the default",
  ],
  typescript: {
    intro:
      "TypeScript's const stops rebinding a variable; it does not freeze the value. A const object can still have its properties changed. readonly types and Object.freeze add compile-time or shallow runtime constraints, but deep immutability is a separate design choice.",
    points: [
      "`const` protects the binding, not the object's properties.",
      "A `readonly` property is a compile-time restriction; it is erased at runtime.",
      "`Object.freeze` is shallow and does not deep-freeze nested objects.",
      "Copy-on-write with spread syntax makes a changed snapshot without mutating the original.",
    ],
  },
  comparison: {
    problem:
      "Start with a config value of 2, create an updated value of 3, and print both. The example separates the binding from the value it holds.",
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
            note: "Declares an executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` for output.",
            typescript: "`console.log` is built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`Config` is a plain struct. Go variables are mutable by default; there is no readonly field.",
            typescript: "The type marks `retries` readonly, but the restriction is erased at runtime.",
          },
          {
            from: 9,
            to: 12,
            note: "`base` is a struct value. Assigning it to `updated` copies the whole struct, so changing `updated` does not touch `base`.",
            typescript: "Spreading the object creates a new top-level object with a changed property.",
          },
          {
            from: 13,
            to: 14,
            note: "Both values are printed, then the closing brace ends `main`.",
            typescript: "The same two values are printed from the original and the copy.",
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
            note: "The struct derives Copy, so assignment copies the value instead of moving it. Rust bindings are immutable by default.",
            typescript: "Objects are reference values; spreading creates a shallow copy.",
          },
          {
            from: 6,
            to: 15,
            note: "`base` is immutable, while `updated` is explicitly `mut`. Changing a copied struct does not affect the original. The multi-line print shows both values, and the closing brace ends `main`.",
            typescript: "The original object stays at 2 because the spread created a new object at 3.",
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
      "TypeScript separates the binding from the value: a const binding can point at a mutable object. Go makes variables mutable and copies structs on assignment. Rust makes bindings immutable and requires mut before a local value can change. The printed result is the same, but the guarantees are not.",
  },
  differences: {
    go: {
      summary: "Variables are mutable; const is a compile-time constant.",
      points: [
        "`const` only accepts values computable at compile time and cannot be used for a runtime struct.",
        "Assignment copies structs and arrays. Slices and maps contain references to shared storage.",
        "There is no readonly field or const method; use unexported fields and APIs to express intent.",
        "Pointer receivers can mutate a struct; value receivers cannot.",
      ],
    },
    rust: {
      summary: "Bindings are immutable unless declared mut.",
      points: [
        "`let x = 3` cannot be reassigned. `let mut x = 3` can.",
        "A mutable binding is required before taking `&mut`; the borrow checker enforces exclusive access.",
        "Shadowing creates a new binding and is often clearer than mutating an existing one.",
        "Interior mutability (`Cell`, `RefCell`, `Mutex`) is explicit and checked at runtime or at lock time.",
      ],
    },
    caveat:
      "TypeScript's readonly is erased, so it cannot protect data at runtime. Object.freeze is shallow: nested objects can still change unless you freeze them too. Go's const is narrower than TypeScript's const: it is for compile-time values, not bindings. Rust's mut is about the binding and its borrows, not a promise that the underlying heap allocation is frozen.",
  },
  takeaways: [
    "TypeScript const prevents rebinding; it does not make an object immutable.",
    "readonly and Object.freeze are shallow unless you apply them recursively.",
    "Go variables are mutable by default; const only covers compile-time values.",
    "Rust makes immutability the default and requires mut for local mutation.",
    "Decide whether you need a new value or shared mutation before choosing the tool.",
  ],
  exercise: {
    task: "Create a settings object with a retry count, then produce an updated copy without changing the original.",
    requirements: [
      "TypeScript: use a readonly type and object spread.",
      "Go: use a struct value and assignment to show the copy.",
      "Rust: derive Copy and use a mutable local for the updated version.",
      "Print both retry counts on one line.",
      "Explain why the original is unchanged in each language.",
    ],
    hint: "The original value is 2 and the updated value is 3. In Go, `updated := base` copies the struct. In Rust, `let mut updated = base` copies because Config is Copy. In TypeScript, `{ ...base, retries: 3 }` creates a new object.",
  },
  quiz: [
    {
      question: "What does a TypeScript const prevent?",
      options: [
        "Changing properties on the object",
        "Reassigning the binding",
        "Passing the object to a function",
      ],
      correctIndex: 1,
      explanation:
        "A const binding cannot point to a different value. The object it points to can still be mutated unless you add readonly or freeze it.",
    },
    {
      question: "What can a Go const hold?",
      options: [
        "Any runtime struct value",
        "Only compile-time constant values",
        "A mutable pointer to any value",
      ],
      correctIndex: 1,
      explanation:
        "Go constants are compile-time values such as numbers, strings and booleans. A struct value cannot be a Go const.",
    },
    {
      question: "When does Rust require mut on a binding?",
      options: [
        "Only when the value is a String",
        "Whenever the binding or its borrowed contents will be mutated",
        "Only inside a function",
      ],
      correctIndex: 1,
      explanation:
        "mut enables reassignment and mutable borrows. Without it, the compiler rejects mutation, even for a small integer.",
    },
  ],
};
