import type { Lesson } from "./types";

export const variablesAndConstants: Lesson = {
  slug: "variables-and-constants",
  number: 4,
  title: "Variables and constants",
  description:
    "How each language declares values, locks them down and deals with change.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "When to use const, let, := and let mut",
    "How each language handles inference and explicit types",
    "Why numeric conversions are not automatic in Go and Rust",
  ],
  typescript: {
    intro:
      "TypeScript gives you two everyday choices: const for a binding you do not reassign, and let for one you do. TypeScript infers types, and const does not freeze an object.",
    points: [
      "const prevents reassignment of the binding. It does not make object properties immutable.",
      "let declares a block-scoped variable that can be reassigned.",
      "You can usually let TypeScript infer the type: const quantity = 3 is already a number.",
      "JavaScript numbers are all floats under the hood. TypeScript does not distinguish int from f64.",
    ],
  },
  comparison: {
    problem:
      "Update a quantity, calculate a total with tax, and print the result to two decimal places. The task is small, but it exposes when each language lets a value change.",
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
            note: "Declares the executable package. Go needs this before any declarations.",
            typescript: "TypeScript has no package line; the file itself is a module.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports formatting for the final printed total. Unused imports are compile errors.",
            typescript: "`console.log` is global; no import is needed for basic output.",
          },
          {
            from: 5,
            to: 5,
            note: "Execution starts in `main`. Top-level code is not allowed in a Go executable.",
            typescript: "Top-level statements are allowed in a TypeScript file.",
          },
          {
            from: 6,
            to: 6,
            note: "`const` is evaluated at compile time. The type is inferred here, and the value cannot change.",
            typescript: "`const` also stops rebinding, but the JavaScript value can still be an object whose contents change.",
          },
          {
            from: 7,
            to: 7,
            note: "`:=` declares `quantity` and infers `int`. Any later assignment must keep that type.",
            typescript: "`let quantity = 3` also infers a number, but JavaScript has no separate int type.",
          },
          {
            from: 9,
            to: 9,
            note: "Go variables are mutable by default, so `quantity++` needs no extra keyword.",
            typescript: "TypeScript uses `let` when the binding will change; there is no keyword on the assignment itself.",
          },
          {
            from: 11,
            to: 11,
            note: "`quantity` is an int, so it must be converted to `float64` before multiplying by a float. Go never converts numbers implicitly.",
            typescript: "All JavaScript numbers are floats at runtime, so `19.99 * quantity` just works.",
          },
          {
            from: 12,
            to: 12,
            note: "`tax` is inferred as `float64` from the multiplication.",
            typescript: "The same expression produces a number; the type is inferred too.",
          },
          {
            from: 13,
            to: 13,
            note: "The final total is another float. There is no special numeric wrapper.",
            typescript: "The same arithmetic works with plain numbers.",
          },
          {
            from: 14,
            to: 15,
            note: "`Printf` takes a format string and arguments; `%.2f` prints exactly two decimals. The closing brace ends `main`.",
            typescript: "`toFixed(2)` formats the number, and a template literal inserts it.",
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
            note: "Execution starts at `fn main`. Rust binaries need this entry point.",
            typescript: "A TypeScript file can run top-level code without a main function.",
          },
          {
            from: 2,
            to: 2,
            note: "`const` is a compile-time constant and must include its type (`f64`).",
            typescript: "`const TAX_RATE = 0.08` infers a number automatically.",
          },
          {
            from: 3,
            to: 3,
            note: "Bindings are immutable by default. `mut` opts `quantity` into reassignment.",
            typescript: "`let` itself allows reassignment; `const` prevents it.",
          },
          {
            from: 5,
            to: 5,
            note: "This is the actual mutation. Without `mut` on line 3, the compiler would reject it.",
            typescript: "Any `let` binding can use `+=` without an extra marker.",
          },
          {
            from: 7,
            to: 8,
            note: "`quantity` defaults to `i32`, so it is cast to `f64` before multiplying by a float. Rust does not mix numeric types implicitly.",
            typescript: "Numbers are already floating point, so no cast exists.",
          },
          {
            from: 9,
            to: 9,
            note: "`tax` becomes `f64` because both operands are `f64`.",
            typescript: "The multiplication yields the normal JavaScript number type.",
          },
          {
            from: 10,
            to: 10,
            note: "The final total is another `f64`; all types are known at compile time.",
            typescript: "The same addition works without annotations.",
          },
          {
            from: 11,
            to: 12,
            note: "The `println!` macro formats the number with two decimal places. The closing brace ends `main`.",
            typescript: "`toFixed(2)` plus a template literal formats the output.",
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
      "All three print the same total, but only Rust forces you to write mut. Go's quantity is mutable immediately. TypeScript's let is an explicit signal at declaration time. None of these is better without context: they are different defaults.",
  },
  differences: {
    go: {
      summary: "Go variables are mutable by default, and constants are compile-time values.",
      points: [
        "quantity := 3 declares and infers an int. The := short form is only allowed inside functions.",
        "A const must be computable at compile time. taxRate is an untyped constant and adapts when combined with float64 values.",
        "Go has no implicit numeric conversion. 19.99 * float64(quantity) is required because quantity is an int.",
        "You can declare a variable with var when you want an explicit type or a package-level binding.",
        "An exported identifier starts with a capital letter; this applies to variables as well as fields and functions.",
      ],
    },
    rust: {
      summary: "Rust bindings are immutable unless you opt into mutation.",
      points: [
        "let quantity = 3 is immutable. let mut quantity = 3 allows assignment and compound operations.",
        "A const is always typed and is evaluated at compile time. By convention, constants use SCREAMING_SNAKE_CASE.",
        "Rust uses distinct numeric types. quantity defaults to i32, so quantity as f64 is needed for floating-point math.",
        "Shadowing is common: let total = ... can be declared again in the same scope, creating a new binding.",
        "The compiler warns about unused variables unless you prefix them with an underscore.",
      ],
    },
    caveat:
      "TypeScript's const and Rust's const are not the same idea. A TypeScript const can hold an object whose properties change; a Rust const is a compile-time constant. Go's const is also compile-time. The closest TypeScript equivalent to Rust's immutable let is a value you simply never reassign, enforced by convention rather than the compiler.",
  },
  takeaways: [
    "Use const in TypeScript for a binding that should not be reassigned; use let only when change is intentional.",
    "Go variables are mutable by default. Use const for compile-time fixed values.",
    "Rust takes the opposite default: let is immutable, and mut is an explicit promise that the value changes.",
    "Go and Rust do not convert numbers implicitly. Learn the numeric types early to avoid mysterious compile errors.",
    "A constant binding is not the same as an immutable value. Look at what the language actually guarantees.",
  ],
  exercise: {
    task: "Calculate a discounted order total in all three languages. Keep the tax rate constant, update the quantity, and print the final price.",
    requirements: [
      "Use a base price of 24.50, a quantity of 2 and a 10% discount.",
      "Increase the quantity by 1 before calculating.",
      "Print the result with two decimal places.",
      "In Rust, use one immutable const and one mutable binding.",
      "In Go, use an explicit conversion where numeric types differ.",
    ],
    hint: "The final formula can be price * quantity * (1 - discount) * (1 + taxRate). In Go, quantity is an int, so convert it with float64(quantity). In Rust, use quantity as f64. Do not use mut where it is not needed.",
  },
  quiz: [
    {
      question: "Which Go syntax declares and infers a local variable?",
      options: ["var quantity = 3", "quantity := 3", "let quantity = 3"],
      correctIndex: 1,
      explanation:
        ":= is short variable declaration. It can only be used inside a function. var also works, but := is the idiomatic short form when the type is obvious.",
    },
    {
      question: "In Rust, what does let quantity = 3 allow?",
      options: [
        "Reassignment, because let is always mutable",
        "No reassignment, because bindings are immutable by default",
        "Only changes made through a pointer",
      ],
      correctIndex: 1,
      explanation:
        "Rust bindings are immutable unless declared with mut. The compiler rejects quantity += 1 for a plain let binding.",
    },
    {
      question: "What does const mean for a TypeScript object?",
      options: [
        "The object and all its properties are frozen",
        "The binding cannot be reassigned, but the object's properties can still change",
        "The object is copied on every function call",
      ],
      correctIndex: 1,
      explanation:
        "A const binding cannot point to a different object. Object.freeze or a readonly type would be needed to constrain property mutation, and readonly is still a compile-time check.",
    },
  ],
};
