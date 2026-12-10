import type { Lesson } from "./types";

export const conditionsAndLoops: Lesson = {
  slug: "conditions-and-loops",
  number: 7,
  title: "Conditions and loops",
  description:
    "Go has one loop word. Rust choices can produce values. Neither language has the TypeScript `? :` shortcut.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "Why Go has only one word for loops",
    "How Rust's `if` and `match` produce a value you can store",
    "Why TypeScript accepts truthy values, but Go and Rust require a `bool`",
  ],
  typescript: {
    intro:
      "TypeScript uses JavaScript's choice and loop rules. Use `if`, `switch`, `for`, or `condition ? yes : no`. Conditions also accept objects and nonempty strings.",
    points: [
      "`condition ? yes : no` produces a value you can store. A plain `if` / `else` block does not.",
      "`for...of` visits values. `for...in` visits keys. They do different jobs.",
      "`switch` uses strict equality. It continues to the next case unless you add `break` or `return`.",
      "False values include `0`, `\"\"`, `null`, and `undefined`. Go and Rust require a real `bool`.",
    ],
  },
  comparison: {
    problem:
      "Print a label for each value in a short list. Then print the total. A cutoff decides each label, so compare how each language makes choices and loops.",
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
            note: "The `package` line marks this file as a runnable program.",
            typescript: "TypeScript does not need a `package` line.",
          },
          {
            from: 3,
            to: 3,
            note: "The import provides formatted printing through `fmt`.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 7,
            note: "The program starts at `main`. The list stores the values, and `total` starts at zero.",
            typescript: "The array and total appear at the top of the file.",
          },
          {
            from: 9,
            to: 11,
            note: "`for ... range` visits each value. `_` discards the index because the loop does not need it.",
            typescript: "`for...of` gives you each value directly. There is no index to ignore.",
          },
          {
            from: 12,
            to: 14,
            note: "Go has no `condition ? a : b` shortcut. `tag` starts as `small`, and the `if` can change it to `big`.",
            typescript: "The `? :` expression selects one of the two strings.",
          },
          {
            from: 15,
            to: 16,
            note: "`fmt.Printf` fills the format placeholders with both values. The `}` closes the loop.",
            typescript: "A template string places both values into the message.",
          },
          {
            from: 18,
            to: 19,
            note: "The total prints after the loop. The final `}` closes `main`.",
            typescript: "The last template string prints the total.",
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
            note: "The program starts at `main`. The array has a fixed size. `total` needs `mut` because the loop changes it.",
            typescript: "The array and total appear at the top of the file.",
          },
          {
            from: 5,
            to: 6,
            note: "The loop visits each number. `total += value` adds it, just as in TypeScript.",
            typescript: "`for...of` visits the values in the same way.",
          },
          {
            from: 7,
            to: 10,
            note: "`match` selects a label and returns it as a value. The `_` arm handles every other number, so all cases are covered.",
            typescript: "The `? :` expression produces the same label.",
          },
          {
            from: 11,
            to: 12,
            note: "The print runs once for each value. The `}` closes the loop.",
            typescript: "The template string prints one line for each value.",
          },
          {
            from: 14,
            to: 15,
            note: "The total prints after the loop. The final `}` closes `main`.",
            typescript: "The last template string prints the total.",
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
      "The outputs match, but the choices differ. TypeScript uses `? :`. Go starts with a default and changes it with `if`. Rust returns a label from `match`.",
  },
  differences: {
    go: {
      summary: "Go has one loop word, and no `condition ? yes : no` shortcut.",
      points: [
        "`for` handles counted loops, condition loops, endless loops, and `range` loops. Go has no `while` or `do...while`.",
        "`for ... range` visits slices, arrays, maps, strings, and channels. Channels pass values between tasks. Loop values depend on the type.",
        "`if` can run a short setup statement before it checks the condition.",
        "`switch` does not continue to the next case by default. A `switch` without a value can replace a long `if` / `else` chain.",
      ],
    },
    rust: {
      summary: "A choice can produce a value, and every condition must be a `bool`.",
      points: [
        "`if` can produce a value that you store in a name. Both branches must have the same type.",
        "`match` must cover every case. It is often clearer than a long `if` / `else` chain.",
        "`loop`, `while`, and `for` are different loop forms. `break` can return a value from `loop`.",
        "`1..3` excludes `3`. `1..=3` includes `3`.",
      ],
    },
    caveat:
      "TypeScript `switch` continues unless stopped. Its conditions accept truthy values, which Go and Rust reject. Rust `match` rejects missing cases at compile time.",
  },
  takeaways: [
    "Go uses `for` for every loop.",
    "Rust `if` and `match` produce values. TypeScript's `condition ? yes : no` is the closest similar form.",
    "Go and Rust conditions must be `bool`. Numbers and strings cannot act as true or false.",
    "Rust `match` requires every case.",
    "Use `for...of` for TypeScript values. Use `for...in` for keys.",
  ],
  exercise: {
    task: "Print whether each number from 1 to 6 is even or odd. Then print the sum. Use a loop and an `if` or `match` in each language.",
    requirements: [
      "Use a range or loop that includes 6.",
      "In TypeScript, try both a `for` loop and `for...of` over an array you build.",
      "In Go, use `for` with `if` / `else`. Do not use `condition ? yes : no`.",
      "In Rust, use `for`. Use `match` or an `if` that produces a value.",
      "Print the total after the loop.",
    ],
    hint: "Check `n % 2 === 0` in TypeScript, `n % 2 == 0` in Go, and `n % 2 == 0` in Rust. In Rust, prefer `for n in 1..=6` over an index counter.",
  },
  quiz: [
    {
      question: "Which loop word does Go give you?",
      options: ["`for`", "`while`", "`loop`"],
      correctIndex: 0,
      explanation:
        "Go uses `for` for counted loops, condition loops, endless loops, and `range` loops.",
    },
    {
      question: "What is the closest Rust match for TypeScript's `condition ? yes : no`?",
      options: [
        "A `switch` statement",
        "An `if` that produces a value",
        "The `?` mark",
      ],
      correctIndex: 1,
      explanation:
        "Rust's `if` produces a value. Both branches must have the same type. You can write `let x = if condition { a } else { b };`.",
    },
    {
      question: "What happens when a TypeScript condition gets an empty string?",
      options: [
        "It reports a type error",
        "It always counts as true",
        "It counts as false",
      ],
      correctIndex: 2,
      explanation:
        "JavaScript treats an empty string as false. Go and Rust require a `bool`, so they reject this condition at compile time.",
    },
  ],
};
