import type { Lesson } from "./types";

export const iteratorsAndClosures: Lesson = {
  slug: "iterators-and-closures",
  number: 21,
  title: "Iterators and closures",
  description:
    "Learn how Go loops and Rust iterators replace TypeScript's array chains.",
  difficulty: "Intermediate",
  minutes: 11,
  moduleId: "language-differences",
  learn: [
    "How TypeScript chains `filter`, `map`, and `reduce`",
    "How Go uses a loop and a closure that remembers variables",
    "How Rust waits until `sum` asks for values",
  ],
  typescript: {
    intro:
      "TypeScript's `filter` and `map` run now and create new arrays, while `reduce` returns one value. A generator can wait until you ask for each value.",
    points: [
      "`filter` and `map` return new arrays. They leave the original array unchanged.",
      "A closure is a function that remembers variables from outside it.",
      "`reduce` combines a list into one value. It starts from a total you provide.",
      "A generator yields one value at a time. It waits until you ask for the next value.",
    ],
  },
  comparison: {
    problem:
      "Keep the even numbers from 1 to 5, double them, and add them. TypeScript chains methods. Go uses a loop and a closure. Rust uses an iterator chain.",
    code: {
      typescript: {
        filename: "pipeline.ts",
        code: `const values = [1, 2, 3, 4, 5];

const total = values
  .filter((value) => value % 2 === 0)
  .map((value) => value * 2)
  .reduce((sum, value) => sum + value, 0);

console.log(total);`,
        output: "12",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`package main` marks this file as a program you can run.",
            typescript: "TypeScript has no `package` line.",
          },
          {
            from: 3,
            to: 3,
            note: "The `fmt` import brings in the function that prints the total.",
            typescript: "TypeScript can use `console.log` without an import.",
          },
          {
            from: 5,
            to: 8,
            note: "`main` creates the list and `total`. The inner function `add` remembers `total` and can change it.",
            typescript: "TypeScript closures can remember variables too. Here `reduce` holds the total, so you do not need an outer `total`.",
          },
          {
            from: 9,
            to: 13,
            note: "`add` changes `total`. The loop keeps even numbers and passes each doubled value to `add`.",
            typescript: "`filter` keeps the even numbers, and `map` doubles them. TypeScript writes both as chained calls.",
          },
          {
            from: 14,
            to: 15,
            note: "The closing `}` marks end the `if` block and the loop.",
            typescript: "TypeScript's chained calls have already returned the final total.",
          },
          {
            from: 16,
            to: 17,
            note: "`fmt.Println(total)` prints the total. The last `}` ends `main`.",
            typescript: "`reduce` returns the total, and `console.log` prints it.",
          },
        ],
        code: `package main

import "fmt"

func main() {
    values := []int{1, 2, 3, 4, 5}
    total := 0
    add := func(value int) {
        total += value
    }
    for _, value := range values {
        if value%2 == 0 {
            add(value * 2)
        }
    }
    fmt.Println(total)
}`,
        output: "12",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`main` creates the list. The iterator steps do not run yet. They wait for `sum`.",
            typescript: "TypeScript's `filter` and `map` run now. Each creates a new array.",
          },
          {
            from: 4,
            to: 8,
            note: "`into_iter` walks the list. `filter` keeps evens, `map` doubles them, and `sum` returns an `i32` total. `println!` prints it.",
            typescript: "TypeScript's `filter`, `map`, and `reduce` are the same steps, written as method calls.",
          },
          {
            from: 9,
            to: 9,
            note: "The closing `}` ends `main`.",
            typescript: "TypeScript has no `main` function to close. `console.log` has already printed the total.",
          },
        ],
        code: `fn main() {
    let values = [1, 2, 3, 4, 5];
    let total: i32 = values
        .into_iter()
        .filter(|value| value % 2 == 0)
        .map(|value| value * 2)
        .sum();
    println!("{}", total);
}`,
        output: "12",
      },
    },
    note:
      "All print 12. TypeScript creates new arrays along the chain. Go writes the loop. Rust waits for `sum` and may skip extra lists. Waiting is not always faster.",
  },
  differences: {
    go: {
      summary: "Go writes loops by hand. Closures can share variables with the function around them.",
      points: [
        "A slice is a view of a list. It has no built-in `map` or `filter` chain.",
        "A closure can read or change variables from the function around it.",
        "Go 1.22 gives each loop pass its own variable. Older code may share one variable.",
        "Go 1.23 adds the `iter` package. You can also use `range` with an iterator function.",
      ],
    },
    rust: {
      summary: "Rust iterator steps wait until you ask for values. The compiler can turn a chain into a loop.",
      points: [
        "`iter` borrows items, so you can still use the list. `into_iter` takes them. `iter_mut` borrows them so you can change them.",
        "`filter` and `map` wait until `sum`, `collect`, or `for` asks for values.",
        "A closure can read, change, or take a value. The compiler chooses the least access it needs.",
        "Return `impl Iterator<Item = T>` when the exact iterator type is too long to write.",
      ],
    },
    caveat:
      "TypeScript's `filter` and `map` create arrays. Rust steps wait. Go 1.22 changed loop variables. Check when work runs and what each closure remembers.",
  },
  takeaways: [
    "TypeScript's `filter`, `map`, and `reduce` run now. `filter` and `map` return new arrays.",
    "A Go closure remembers variables. Check whether each loop pass has its own variable.",
    "Rust iterator steps wait until `sum` or another call asks for values.",
    "Use `into_iter` to take values. Use `iter` to borrow them.",
    "Choose the code that is easiest to follow.",
  ],
  exercise: {
    task: "Process 1 through 6. Keep the evens, triple them, and add the results. Use a Go closure and a Rust iterator chain.",
    requirements: [
      "TypeScript: use `filter`, `map`, and `reduce`. Do not change the original array.",
      "Go: write a loop with a closure that remembers the total.",
      "Rust: use an iterator chain that ends with `sum`.",
      "Print the total and the original list length.",
      "Explain when the Rust steps run.",
    ],
    hint: "The evens are 2, 4, and 6. Tripling them gives 6, 12, and 18. The total is 36. Rust's steps run only when `sum()` asks for values.",
  },
  quiz: [
    {
      question: "What does TypeScript's `filter` return?",
      options: [
        "A new array with matching items",
        "The original array, changed",
        "One true-or-false value",
      ],
      correctIndex: 0,
      explanation:
        "`filter` returns a new array and leaves the original unchanged. Each chained step may create another array.",
    },
    {
      question: "When does a Rust step such as `map` run?",
      options: [
        "Right away, during the `map` call",
        "Only when `sum`, `collect`, or a loop asks for values",
        "When the program starts",
      ],
      correctIndex: 1,
      explanation:
        "Rust steps wait until something asks for values. Without that request, the chain does no work.",
    },
    {
      question: "What changed in Go 1.22?",
      options: [
        "Loops can no longer use closures",
        "Each loop pass gets its own variable",
        "Every loop must use a closure",
      ],
      correctIndex: 1,
      explanation:
        "Go 1.22 gives each pass a fresh variable by default. This avoids the old bug where closures shared one loop variable.",
    },
  ],
};
