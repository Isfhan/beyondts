import type { Lesson } from "./types";

export const conditionsAndLoops: Lesson = {
  slug: "conditions-and-loops",
  number: 7,
  title: "Conditions and loops",
  description:
    "One loop keyword, expression-based control flow and the missing ternary.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "Why Go has only one loop keyword",
    "How Rust turns if and match into expressions",
    "Why truthiness is a TypeScript convenience that Go and Rust reject",
  ],
  typescript: {
    intro:
      "TypeScript inherits JavaScript's control flow. You can use if/else, switch, three kinds of for loops and a ternary expression. Conditions also accept truthy values, so a non-empty string or an object can stand in for true.",
    points: [
      "The ternary operator is an expression: it produces a value. An if statement is not.",
      "`for...of` iterates values; `for...in` iterates keys. They are not interchangeable.",
      "`switch` uses strict equality and falls through unless you add break or return.",
      "Truthiness means 0, \"\", null and undefined are all falsy; Go and Rust require an actual bool.",
    ],
  },
  comparison: {
    problem:
      "Print a label for each value in a short list, then print the total. The labels use a threshold, so the comparison is really about conditions and loops.",
    code: {
      typescript: {
        filename: "report.ts",
        code: `const values = [1, 3, 5];
let total = 0;

for (const value of values) {
  total += value;
  const size = value >= 3
    ? "big"
    : "small";
  console.log(\`\${value}: \${size}\`);
}

console.log(\`total: \${total}\`);`,
        output: "1: small\n3: big\n5: big\ntotal: 9",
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
            note: "Imports `fmt` for formatted output.",
            typescript: "`console.log` is built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`main` is the entry point. A slice holds the values, and `total` starts at zero.",
            typescript: "The array and total are declared at the top level of the file.",
          },
          {
            from: 9,
            to: 11,
            note: "`for ... range` is the idiomatic loop. The blank identifier discards the index because only the value is needed.",
            typescript: "`for...of` yields the value directly; there is no index to discard.",
          },
          {
            from: 12,
            to: 14,
            note: "Go has no ternary operator. A local variable holds the default, and an if statement changes it.",
            typescript: "The ternary expression chooses between two strings in one assignment.",
          },
          {
            from: 15,
            to: 16,
            note: "`Printf` uses a format string. The closing brace ends the loop.",
            typescript: "A template literal inserts the two values.",
          },
          {
            from: 18,
            to: 19,
            note: "The total is printed after the loop, and the final brace ends `main`.",
            typescript: "The final template literal prints the total.",
          },
        ],
        code: `package main

import "fmt"

func main() {
    values := []int{1, 3, 5}
    total := 0

    for _, value := range values {
        total += value
        tag := "small"
        if value >= 3 {
            tag = "big"
        }
        fmt.Printf("%d: %s\\n", value, tag)
    }

    fmt.Printf("total: %d\\n", total)
}`,
        output: "1: small\n3: big\n5: big\ntotal: 9",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`main` is the entry point. The array is fixed, and `total` is mutable because the loop changes it.",
            typescript: "The array and total are ordinary top-level bindings.",
          },
          {
            from: 5,
            to: 6,
            note: "`for` iterates the array by value. `total += value` uses the same compound assignment as TypeScript.",
            typescript: "`for...of` iterates the values in the same way.",
          },
          {
            from: 7,
            to: 10,
            note: "`match` is an expression, so it produces the label directly. The wildcard arm is required for exhaustiveness.",
            typescript: "The ternary expression produces the same label.",
          },
          {
            from: 11,
            to: 12,
            note: "The formatted print runs once per value. The closing brace ends the loop.",
            typescript: "The template literal prints one line per value.",
          },
          {
            from: 14,
            to: 15,
            note: "The total is printed after the loop. The final brace ends `main`.",
            typescript: "The final template literal prints the total.",
          },
        ],
        code: `fn main() {
    let values = [1, 3, 5];
    let mut total = 0;

    for value in values {
        total += value;
        let size = match value {
            1..=2 => "small",
            _ => "big",
        };
        println!("{}: {}", value, size);
    }

    println!("total: {}", total);
}`,
        output: "1: small\n3: big\n5: big\ntotal: 9",
      },
    },
    note:
      "The three outputs match, but the control-flow shapes are different. TypeScript has a ternary expression; Go has only if statements, so it uses a variable. Rust uses match as an expression. The threshold is the same; the syntax is not.",
  },
  differences: {
    go: {
      summary: "Go has one loop keyword and no ternary operator.",
      points: [
        "`for` covers the three-clause loop, a while-style condition and an infinite loop. There is no `while` or `do...while`.",
        "`for ... range` iterates slices, arrays, maps, strings and channels, with different meanings for the two values.",
        "`if` can include a short initialization statement before the condition.",
        "`switch` does not fall through by default, and a switch without an expression is a clean replacement for long if/else chains.",
      ],
    },
    rust: {
      summary: "Control flow is expression-based, and every condition must be a bool.",
      points: [
        "`if` is an expression, so it can be assigned to a variable. Both branches must have the same type.",
        "`match` must be exhaustive and is often clearer than a chain of if/else checks.",
        "`loop`, `while` and `for` are distinct loops; `break` can return a value from `loop`.",
        "Ranges are explicit: `1..3` excludes the end, while `1..=3` includes it.",
      ],
    },
    caveat:
      "TypeScript's `switch` falls through unless you stop it, and its truthiness rules do not exist in Go or Rust. Those rules make some JavaScript code shorter but can hide an unexpected 0 or empty string. Go's `switch` is safer by default; Rust's `match` goes further and makes missing cases a compile error.",
  },
  takeaways: [
    "Go has one loop keyword: everything is a `for`.",
    "Rust's if and match produce values; TypeScript's ternary is the closest expression form.",
    "Go and Rust conditions must be booleans, so there is no implicit truthiness.",
    "Rust match forces you to handle every case.",
    "Use `for...of` in TypeScript when you want values, not object keys.",
  ],
  exercise: {
    task: "Print whether each number from 1 to 6 is even or odd, then print the sum. Do it with a loop and an if or match in each language.",
    requirements: [
      "Use a range or loop that includes 6.",
      "In TypeScript, try both a for loop and `for...of` over a generated array.",
      "In Go, use `for` and an if/else; do not use a ternary.",
      "In Rust, use `for` and a match or an if expression.",
      "Print the total after the loop.",
    ],
    hint: "The parity check is `n % 2 === 0` in TypeScript, `n % 2 == 0` in Go and `n % 2 == 0` in Rust. In Rust, ranges are clearer than an index loop: `for n in 1..=6`.",
  },
  quiz: [
    {
      question: "Which loop keyword does Go provide?",
      options: ["for", "while", "loop"],
      correctIndex: 0,
      explanation:
        "Go has only `for`. It can express a three-clause loop, a while-style condition, an infinite loop and a range loop.",
    },
    {
      question: "What is the closest Rust equivalent to a TypeScript ternary expression?",
      options: [
        "A `switch` statement",
        "An `if` expression",
        "The `?` operator",
      ],
      correctIndex: 1,
      explanation:
        "Rust's `if` is an expression, so `let x = if condition { a } else { b };` works as long as both branches have the same type.",
    },
    {
      question: "What happens when a TypeScript condition receives an empty string?",
      options: [
        "It throws a type error",
        "It is always true",
        "It is treated as false because the string is falsy",
      ],
      correctIndex: 2,
      explanation:
        "JavaScript truthiness treats an empty string as false. Go and Rust reject non-boolean conditions at compile time.",
    },
  ],
};
