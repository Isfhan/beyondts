import type { Lesson } from "./types";

export const variablesAndConstants: Lesson = {
  slug: "variables-and-constants",
  number: 4,
  title: "Variables and constants",
  description:
    "How each language creates names for values, locks them, and deals with change.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "When to use `const`, `let`, `:=`, and `let mut`",
    "When the language works out the type from the value, and when you write the type yourself",
    "Why Go and Rust will not turn one kind of number into another for you",
  ],
  typescript: {
    intro:
      "TypeScript gives you two everyday choices. `const` is for a name you do not point at a new value. `let` is for a name you do. TypeScript works out types from the values you write, and `const` does not freeze an object.",
    points: [
      "`const` stops you from pointing the name at a new value. It does not stop the fields of an object from changing.",
      "`let` creates a name you can use inside its block, and you can point it at a new value.",
      "You can usually let TypeScript work out the type. `const quantity = 3` is already a number.",
      "JavaScript numbers are all decimals underneath. TypeScript does not split a whole number from a decimal such as `f64`.",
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
            note: "This line says the file is a program called `main`. Go wants it before anything else.",
            typescript: "TypeScript does not need a package line. The file is already a program.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the tool that prints the total. If you import something and never use it, Go will not run the program.",
            typescript: "`console.log` is already available. You do not import anything just to print.",
          },
          {
            from: 5,
            to: 5,
            note: "The program starts inside `main`. In a Go program, code cannot just sit at the top of the file.",
            typescript: "TypeScript can run code at the top of the file. It does not need a `main` function.",
          },
          {
            from: 6,
            to: 6,
            note: "`const` locks this number in before the program runs. Go works out that it is a decimal, and you cannot change it later.",
            typescript: "`const` also stops you from pointing the name at a new value. If the value is an object, its fields can still change.",
          },
          {
            from: 7,
            to: 7,
            note: "`:=` creates `quantity` and sees that `3` is a whole number. Later lines have to keep it a whole number.",
            typescript: "`let quantity = 3` also picks a number for you. TypeScript has one kind of number, not a separate whole-number type.",
          },
          {
            from: 9,
            to: 9,
            note: "`quantity++` adds 1. In Go a normal variable can change. You do not write an extra word to allow it.",
            typescript: "In TypeScript you write `let` when a value will change. The line that changes it does not need another keyword.",
          },
          {
            from: 11,
            to: 11,
            note: "`quantity` is a whole number and `19.99` is a decimal. Go will not mix them for you. `float64(quantity)` turns the whole number into a decimal first.",
            typescript: "In TypeScript every number is a decimal, so `19.99 * quantity` works with no extra step.",
          },
          {
            from: 12,
            to: 12,
            note: "Go sees that `tax` is a decimal, because it comes from multiplying two decimals.",
            typescript: "TypeScript also sees that this is a number. You do not have to write the type.",
          },
          {
            from: 13,
            to: 13,
            note: "`total` is another decimal. It is just a number, not wrapped in a special object.",
            typescript: "The same addition works with ordinary numbers.",
          },
          {
            from: 14,
            to: 15,
            note: "`Printf` prints the total using a pattern. `%.2f` means two digits after the decimal. The closing `}` ends `main`.",
            typescript: "`toFixed(2)` keeps two decimal places, and a template string drops that text into the message.",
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
            typescript: "A TypeScript file can run code at the top. It does not need a `main` function.",
          },
          {
            from: 2,
            to: 2,
            note: "`const` is a number that is fixed before the program runs. Rust makes you write the type. `f64` means a decimal.",
            typescript: "`const TAX_RATE = 0.08` is enough. TypeScript sees that it is a number.",
          },
          {
            from: 3,
            to: 3,
            note: "In Rust a name cannot change unless you say so. `mut` means `quantity` is allowed to change.",
            typescript: "In TypeScript, `let` means the name can point at a new value. `const` means it cannot.",
          },
          {
            from: 5,
            to: 5,
            note: "This is the line that changes `quantity`. If you forgot `mut` on line 3, Rust would refuse this line.",
            typescript: "Any `let` name can use `+=`. You do not add another word on this line.",
          },
          {
            from: 7,
            to: 8,
            note: "`quantity` is a whole number (`i32`). `19.99` is a decimal. Rust will not mix them. `as f64` turns the whole number into a decimal first.",
            typescript: "TypeScript numbers are already decimals, so there is nothing to convert.",
          },
          {
            from: 9,
            to: 9,
            note: "`tax` is a decimal because both numbers in the multiplication are decimals.",
            typescript: "The multiplication gives you a normal TypeScript number.",
          },
          {
            from: 10,
            to: 10,
            note: "`total` is another decimal. Rust already knows every type before the program runs.",
            typescript: "The same addition works. You do not have to write the types.",
          },
          {
            from: 11,
            to: 12,
            note: "`println!` prints the total with two digits after the decimal. The closing `}` ends `main`.",
            typescript: "`toFixed(2)` keeps two decimal places, and a template string puts that text in the message.",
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
      "All three print the same total. Only Rust makes you write `mut` before `quantity` can change. In Go, a normal variable can change right away. In TypeScript, `let` is how you say the name can change. These are different starting rules.",
  },
  differences: {
    go: {
      summary:
        "In Go, a normal name can change. A `const` is a value fixed before the program runs.",
      points: [
        "`quantity := 3` creates a name and works out that it is an `int`. The `:=` short form is only allowed inside functions.",
        "A `const` must be something Go can work out before the program runs. `taxRate` has no type written on it, and it adapts when you combine it with `float64` values.",
        "Go will not turn one kind of number into another for you. `19.99 * float64(quantity)` is required because `quantity` is an `int`.",
        "You can create a name with `var` when you want the type written out, or when the name lives outside a function.",
        "A name that other files can use starts with a capital letter. This applies to variables as well as fields and functions.",
      ],
    },
    rust: {
      summary: "In Rust, a name cannot change unless you say it can.",
      points: [
        "`let quantity = 3` cannot change. `let mut quantity = 3` allows `=` and combined updates such as `+=`.",
        "A `const` always has its type written out, and Rust works the value out before the program runs. By habit, constants use `SCREAMING_SNAKE_CASE`.",
        "Rust uses separate number types. `quantity` defaults to `i32`, so `quantity as f64` is needed for decimal math.",
        "Using the same name again for a new value is common. You can write `let total = ...` again in the same block, and that creates a new name.",
        "The checker warns about unused names unless you start them with an underscore.",
      ],
    },
    caveat:
      "TypeScript's `const` and Rust's `const` are not the same idea. A TypeScript `const` can hold an object whose fields still change. A Rust `const` is fixed before the program runs. Go's `const` is fixed before the program runs too. The closest TypeScript match for a Rust `let` that cannot change is a value you simply never point at something new. That is a habit, not a check the language forces.",
  },
  takeaways: [
    "Use `const` in TypeScript for a name that should not point at a new value. Use `let` only when the change is on purpose.",
    "In Go, a normal name can change. Use `const` for values that are fixed before the program runs.",
    "Rust starts from the other side. `let` cannot change, and `mut` is a written promise that the value will change.",
    "Go and Rust do not turn numbers into other number types for you. Learn the number types early so those errors make sense.",
    "Check what the language actually locks. A fixed name can still hold an object whose fields change.",
  ],
  exercise: {
    task: "Calculate a discounted order total in all three languages. Keep the tax rate fixed, update the quantity, and print the final price.",
    requirements: [
      "Use a base price of 24.50, a quantity of 2, and a 10% discount.",
      "Increase the quantity by 1 before calculating.",
      "Print the result with two decimal places.",
      "In Rust, use one `const` that cannot change and one name marked `mut`.",
      "In Go, write the number conversion yourself where the number types differ.",
    ],
    hint: "The final formula can be `price * quantity * (1 - discount) * (1 + taxRate)`. In Go, `quantity` is an `int`, so convert it with `float64(quantity)`. In Rust, use `quantity as f64`. Do not write `mut` on a name that does not change.",
  },
  quiz: [
    {
      question: "Which Go spelling creates a local name and works out its type?",
      options: ["`var quantity = 3`", "`quantity := 3`", "`let quantity = 3`"],
      correctIndex: 1,
      explanation:
        "`:=` is the short way to create a name. It can only be used inside a function. `var` also works, but `:=` is the usual short form when the type is obvious.",
    },
    {
      question: "In Rust, what does `let quantity = 3` allow?",
      options: [
        "Pointing the name at a new value, because `let` can always change",
        "No new value, because a name cannot change unless you write `mut`",
        "Only changes made through a pointer",
      ],
      correctIndex: 1,
      explanation:
        "A Rust name cannot change unless you write `mut`. The checker rejects `quantity += 1` for a plain `let`.",
    },
    {
      question: "What does `const` mean for a TypeScript object?",
      options: [
        "The object and all its fields are frozen",
        "The name cannot point at a new object, but the object's fields can still change",
        "The object is copied on every function call",
      ],
      correctIndex: 1,
      explanation:
        "A `const` name cannot point at a different object. `Object.freeze`, or a `readonly` type, is what limits changes to fields. `readonly` is still only a check before the program runs.",
    },
  ],
};
