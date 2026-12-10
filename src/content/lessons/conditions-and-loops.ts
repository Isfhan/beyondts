import type { Lesson } from "./types";

export const conditionsAndLoops: Lesson = {
  slug: "conditions-and-loops",
  number: 7,
  title: "Conditions and loops",
  description:
    "One loop word in Go, choices that produce a value in Rust, and no `? :` shortcut.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "Why Go has only one word for loops",
    "How Rust's `if` and `match` produce a value you can store",
    "Why a value can stand in for true or false in TypeScript, and why Go and Rust refuse that",
  ],
  typescript: {
    intro:
      "TypeScript uses JavaScript's way of choosing and looping. You can use `if` and `else`, `switch`, three kinds of `for` loop, and `condition ? yes : no`. A condition also accepts values that count as true, so a string that is not empty, or an object, can stand in for `true`.",
    points: [
      "`condition ? yes : no` produces a value you can store. A plain `if` / `else` block does not.",
      "`for...of` walks values. `for...in` walks keys. They do different jobs.",
      "`switch` uses strict equality, and it keeps going into the next case unless you add `break` or `return`.",
      "Values that count as false include `0`, `\"\"`, `null`, and `undefined`. Go and Rust require a real `bool`.",
    ],
  },
  comparison: {
    problem:
      "Print a label for each value in a short list, then print the total. The labels depend on a cutoff, so the comparison is about choices and loops.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the tool that prints formatted text.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 7,
            note: "The program starts at `main`. The list holds the values, and `total` starts at zero.",
            typescript: "The array and the total sit at the top of the file.",
          },
          {
            from: 9,
            to: 11,
            note: "`for ... range` walks the list. `_` throws the position away, because this loop only needs each value.",
            typescript: "`for...of` gives you each value directly. There is no position to ignore.",
          },
          {
            from: 12,
            to: 14,
            note: "Go has no one-line if/else like `condition ? a : b`. A variable starts with the default, and an if changes it.",
            typescript: "The `? :` line picks one of the two strings in a single step.",
          },
          {
            from: 15,
            to: 16,
            note: "`Printf` prints using a pattern with blanks for the two values. The `}` ends the loop.",
            typescript: "A template string drops the two values into the message.",
          },
          {
            from: 18,
            to: 19,
            note: "The total is printed after the loop. The last `}` ends `main`.",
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
            note: "The program starts at `main`. The array has a fixed size. `total` is marked `mut` because the loop will change it.",
            typescript: "The array and the total are ordinary names at the top of the file.",
          },
          {
            from: 5,
            to: 6,
            note: "The loop visits each number. `total += value` adds it, the same way TypeScript does.",
            typescript: "`for...of` walks the values the same way.",
          },
          {
            from: 7,
            to: 10,
            note: "`match` picks the label and gives it back as a value. The `_` arm covers every number that is not 10, so no case is forgotten.",
            typescript: "The `? :` line produces the same label.",
          },
          {
            from: 11,
            to: 12,
            note: "This print runs once for each value. The `}` ends the loop.",
            typescript: "The template string prints one line for each value.",
          },
          {
            from: 14,
            to: 15,
            note: "The total is printed after the loop. The last `}` ends `main`.",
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
      "The three outputs match. The way they choose a label does not. TypeScript can pick with `? :` on one line. Go only has `if`, so it uses a variable. Rust uses `match`, which gives the label back as a value. The cutoff is the same. The spelling is not.",
  },
  differences: {
    go: {
      summary: "Go has one loop word, and no `condition ? yes : no` shortcut.",
      points: [
        "`for` covers the three-part loop, a loop that keeps going while a condition is true, and a loop with no end written in. There is no `while` and no `do...while`.",
        "`for ... range` walks slices, arrays, maps, strings, and channels. A channel is Go's way to pass values between tasks. The two loop values mean different things for each of these.",
        "`if` can include a short setup line before the condition.",
        "`switch` does not continue into the next case unless you ask. A `switch` with no value in front of it is a clear stand-in for a long chain of `if` and `else`.",
      ],
    },
    rust: {
      summary: "A choice can produce a value, and every condition must be a `bool`.",
      points: [
        "`if` produces a value, so you can store it in a name. Both branches must have the same type.",
        "`match` must cover every case. It is often clearer than a chain of `if` and `else`.",
        "`loop`, `while`, and `for` are different kinds of loop. `break` can hand a value back from `loop`.",
        "Ranges are written out. `1..3` leaves out the end. `1..=3` includes it.",
      ],
    },
    caveat:
      "TypeScript's `switch` keeps going into the next case unless you stop it. Its rules about which values count as true do not exist in Go or Rust. Those rules make some JavaScript shorter, and they can hide a surprise `0` or an empty string. Go's `switch` is safer as it stands. Rust's `match` goes further: a missing case is an error before the program runs.",
  },
  takeaways: [
    "Go has one loop word. Everything is a `for`.",
    "Rust's `if` and `match` produce values. TypeScript's `condition ? yes : no` is the closest form that produces a value.",
    "A Go or Rust condition must be a real `bool`. A number or a string cannot stand in for true or false.",
    "Rust `match` forces you to handle every case.",
    "Use `for...of` in TypeScript when you want the values, and `for...in` when you want the keys.",
  ],
  exercise: {
    task: "Print whether each number from 1 to 6 is even or odd, then print the sum. Use a loop and an `if` or `match` in each language.",
    requirements: [
      "Use a range or a loop that includes 6.",
      "In TypeScript, try both a `for` loop and `for...of` over an array you build.",
      "In Go, use `for` and `if` / `else`. Do not use `condition ? yes : no`.",
      "In Rust, use `for`, and use `match` or an `if` that produces a value.",
      "Print the total after the loop.",
    ],
    hint: "The even-or-odd check is `n % 2 === 0` in TypeScript, `n % 2 == 0` in Go, and `n % 2 == 0` in Rust. In Rust, a range is clearer than counting with an index: `for n in 1..=6`.",
  },
  quiz: [
    {
      question: "Which loop word does Go give you?",
      options: ["`for`", "`while`", "`loop`"],
      correctIndex: 0,
      explanation:
        "Go has only `for`. That one word can be a three-part loop, a loop that continues while a condition is true, a loop with no end written in, or a `range` loop.",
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
        "Rust's `if` produces a value, so `let x = if condition { a } else { b };` works when both branches have the same type.",
    },
    {
      question: "What happens when a TypeScript condition gets an empty string?",
      options: [
        "It reports a type error",
        "It is always true",
        "It counts as false, because an empty string counts as false",
      ],
      correctIndex: 2,
      explanation:
        "JavaScript treats an empty string as false. Go and Rust refuse a condition that is not a `bool`, and they refuse it before the program runs.",
    },
  ],
};
