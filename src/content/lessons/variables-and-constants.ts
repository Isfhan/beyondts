import type { Lesson } from "./types";

export const variablesAndConstants: Lesson = {
  slug: "variables-and-constants",
  number: 4,
  title: "Variables and constants",
  description:
    "Compare how each language creates names, fixes values, and handles change.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "When to use `const`, `let`, `:=`, and `let mut`",
    "When the language works out a type, and when you write it",
    "Why Go and Rust do not convert number types for you",
  ],
  typescript: {
    intro:
      "TypeScript has two common choices. Use `const` when a name will not point to a new value. Use `let` when it will. `const` does not freeze objects.",
    points: [
      "`const` stops you from assigning a new value. It does not freeze an object's fields.",
      "`let` creates a name in the current block. You can assign it a new value.",
      "You can usually let TypeScript infer the type. `const quantity = 3` is already a number.",
      "JavaScript has one number type. TypeScript does not separate whole numbers from decimals like `f64`.",
    ],
  },
  comparison: {
    problem:
      "Update a quantity. Calculate a total with tax. Print two decimal places. This small task shows which values can change.",
    code: {
      typescript: {
        filename: "total.ts",
        code: `const taxRate = 0.08;
let quantity = 3;

quantity += 1;

const subtotal = 19.99 * quantity;
const tax = subtotal * taxRate;
const total = subtotal + tax;
const formatted = total.toFixed(2);
console.log(\`Total: $\${formatted}\`);`,
        output: "Total: $86.36",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`package main` marks this as a runnable program. Go requires it first.",
            typescript: "TypeScript needs no package line. The file can run without it.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` to print the total. Go rejects unused imports.",
            typescript: "`console.log` is built in. Printing needs no import.",
          },
          {
            from: 5,
            to: 5,
            note: "`main` is where the Go program starts. Go code cannot sit at the top level.",
            typescript: "TypeScript can run top-level code. It needs no `main` function.",
          },
          {
            from: 6,
            to: 6,
            note: "`const` fixes `taxRate` before runtime. Go treats it as a decimal. You cannot change it later.",
            typescript: "`const` also blocks reassignment. If the value is an object, its fields can still change.",
          },
          {
            from: 7,
            to: 7,
            note: "`:=` creates `quantity` as an `int`. Later lines must keep it a whole number.",
            typescript: "`let quantity = 3` also infers a number. TypeScript has one number type, not a separate whole-number type.",
          },
          {
            from: 9,
            to: 9,
            note: "`quantity++` adds 1. Go variables can change without an extra keyword.",
            typescript: "Use `let` when a value will change. The update line needs no extra keyword.",
          },
          {
            from: 11,
            to: 11,
            note: "`quantity` is an `int`. `19.99` is a decimal. Go will not mix them. `float64(quantity)` converts it first.",
            typescript: "TypeScript uses one number type. `19.99 * quantity` needs no conversion.",
          },
          {
            from: 12,
            to: 12,
            note: "Go infers that `tax` is a decimal. It comes from multiplying two decimals.",
            typescript: "TypeScript also infers a number here. You do not write the type.",
          },
          {
            from: 13,
            to: 13,
            note: "`total` is another decimal. It is a normal number, not a special object.",
            typescript: "The same addition works with normal numbers.",
          },
          {
            from: 14,
            to: 15,
            note: "`Printf` uses a format pattern. `%.2f` prints two decimal places. The closing `}` ends `main`.",
            typescript: "`toFixed(2)` keeps two decimal places. A template string adds that text to the message.",
          },
        ],
        code: `package main

import "fmt"

func main() {
    const taxRate = 0.08
    quantity := 3

    quantity++

    subtotal := 19.99 * float64(quantity)
    tax := subtotal * taxRate
    total := subtotal + tax
    fmt.Printf("Total: $%.2f\\n", total)
}`,
        output: "Total: $86.36",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "A Rust program starts at `fn main`.",
            typescript: "TypeScript can run top-level code. It needs no `main` function.",
          },
          {
            from: 2,
            to: 2,
            note: "`const` fixes the value before runtime. Rust requires a type. `f64` means a decimal.",
            typescript: "`const TAX_RATE = 0.08` is enough. TypeScript infers a number.",
          },
          {
            from: 3,
            to: 3,
            note: "Rust names cannot change by default. `mut` allows `quantity` to change.",
            typescript: "In TypeScript, `let` allows reassignment. `const` does not.",
          },
          {
            from: 5,
            to: 5,
            note: "`quantity += 1` changes the value. Without `mut` on line 3, Rust rejects it.",
            typescript: "Any `let` name can use `+=`. The update needs no extra keyword.",
          },
          {
            from: 7,
            to: 8,
            note: "`quantity` is an `i32`. `19.99` is a decimal. Rust will not mix them. `as f64` converts it first.",
            typescript: "TypeScript numbers already work as decimals. No conversion is needed.",
          },
          {
            from: 9,
            to: 9,
            note: "`tax` is a decimal because both values in the multiplication are decimals.",
            typescript: "The multiplication returns a normal TypeScript number.",
          },
          {
            from: 10,
            to: 10,
            note: "`total` is another decimal. Rust knows every type before runtime.",
            typescript: "The same addition works. You do not write the types.",
          },
          {
            from: 11,
            to: 12,
            note: "`println!` prints two decimal places. The closing `}` ends `main`.",
            typescript: "`toFixed(2)` keeps two decimal places. A template string adds the text to the message.",
          },
        ],
        code: `fn main() {
    const TAX_RATE: f64 = 0.08;
    let mut quantity = 3;

    quantity += 1;

    let subtotal =
        19.99 * quantity as f64;
    let tax = subtotal * TAX_RATE;
    let total = subtotal + tax;
    println!("Total: \${total:.2}");
}`,
        output: "Total: $86.36",
      },
    },
    note:
      "All three print the same total. Rust needs `mut` for `quantity` to change. Go variables can change by default. TypeScript uses `let` for reassignment.",
  },
  differences: {
    go: {
      summary:
        "Go variables can change by default. A `const` is fixed before runtime.",
      points: [
        "`quantity := 3` creates a name and infers `int`. The `:=` form works only inside functions.",
        "Go must work out a `const` before runtime. `taxRate` has no written type. It adapts when used with `float64` values.",
        "Go does not convert number types for you. `19.99 * float64(quantity)` is required because `quantity` is an `int`.",
        "Use `var` to write the type or declare a name outside a function.",
        "Names used by other files start with a capital letter. This applies to variables, fields, and functions.",
      ],
    },
    rust: {
      summary: "Rust names cannot change unless you allow it.",
      points: [
        "`let quantity = 3` cannot change. `let mut quantity = 3` allows `=` and `+=`.",
        "A `const` always has a written type. Rust works out its value before runtime. Constants usually use `SCREAMING_SNAKE_CASE`.",
        "Rust has separate number types. `quantity` defaults to `i32`. Use `quantity as f64` for decimal math.",
        "You can reuse a name for a new value. Another `let total = ...` in the same block creates a new variable.",
        "The checker warns about unused names. Start a name with `_` to silence this warning.",
      ],
    },
    caveat:
      "TypeScript `const` blocks reassignment, not field changes. Go and Rust `const` values are fixed before runtime. TypeScript cannot force `let` to stay unchanged.",
  },
  takeaways: [
    "Use TypeScript `const` unless a name must point to a new value. Use `let` only for planned changes.",
    "In Go, variables can change. Use `const` for values fixed before runtime.",
    "In Rust, `let` cannot change by default. `mut` allows changes.",
    "Go and Rust do not convert number types for you. Learn the number types early.",
    "Check what each language makes fixed. A fixed name can still hold an object with changing fields.",
  ],
  exercise: {
    task: "Calculate a discounted order total in all three languages. Keep the tax rate fixed. Update the quantity. Print the final price.",
    requirements: [
      "Use a base price of 24.50, a quantity of 2, and a 10% discount.",
      "Increase the quantity by 1 before calculating.",
      "Print the result with two decimal places.",
      "In Rust, use one fixed `const` and one name marked `mut`.",
      "In Go, convert values yourself when the number types differ.",
    ],
    hint: "Use `price * quantity * (1 - discount) * (1 + taxRate)`. Go needs `float64(quantity)`. Rust needs `quantity as f64`. Use `mut` only for changing names.",
  },
  quiz: [
    {
      question: "Which Go form creates a local name and infers its type?",
      options: ["`var quantity = 3`", "`quantity := 3`", "`let quantity = 3`"],
      correctIndex: 1,
      explanation:
        "`:=` creates a name and infers its type. It works only inside a function. `var` also works, but `:=` is the usual short form.",
    },
    {
      question: "In Rust, what does `let quantity = 3` allow?",
      options: [
        "Reassignment, because all `let` names can change",
        "No new value, unless you write `mut`",
        "Only changes through a pointer",
      ],
      correctIndex: 1,
      explanation:
        "A Rust name cannot change unless you write `mut`. The checker rejects `quantity += 1` for a plain `let`.",
    },
    {
      question: "What does `const` mean for a TypeScript object?",
      options: [
        "The object and all its fields are frozen",
        "The name cannot point to a new object, but its fields can change",
        "The object is copied on every function call",
      ],
      correctIndex: 1,
      explanation:
        "A `const` name cannot point to a new object. Use `Object.freeze` or a `readonly` type to limit field changes. `readonly` is only a compile-time check.",
    },
  ],
};
