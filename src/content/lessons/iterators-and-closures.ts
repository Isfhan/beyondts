import type { Lesson } from "./types";

export const iteratorsAndClosures: Lesson = {
  slug: "iterators-and-closures",
  number: 21,
  title: "Iterators and closures",
  description:
    "Chains of steps, functions that remember nearby values, and when that work actually runs.",
  difficulty: "Intermediate",
  minutes: 11,
  moduleId: "language-differences",
  learn: [
    "How TypeScript chains steps that turn an array into a new array",
    "Why Go writes out its loops and its closures, functions that remember values from where they were written",
    "How Rust iterator steps wait until something asks for the result. An iterator walks a list one item at a time",
  ],
  typescript: {
    intro:
      "TypeScript uses array methods and closures. A closure is a function that remembers values from where it was written. `filter`, `map`, and `reduce` form a readable chain. Each array method runs right away and usually builds a new array in between. A generator can wait until you ask. A generator is a function that hands back values one at a time.",
    points: [
      "`filter` and `map` return new arrays. They do not change the original.",
      "The small function remembers variables from the block around it. That function is a closure.",
      "`reduce` folds a list into one value. It needs a starting total.",
      "A generator function can hand back values one at a time, when you ask, instead of building an array first.",
    ],
  },
  comparison: {
    problem:
      "Keep the even numbers from 1 to 5, double each one, and add the results. TypeScript chains array methods. Go uses a closure, a function that remembers values from where it was written, inside a loop. Rust uses an iterator, a way to walk a list one item at a time, and the steps wait until the sum is asked for.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the tool that prints the total.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 8,
            note: "`main` makes the list and a running total that starts at 0. `add` is a function written inside `main`, so it remembers `total` and can change that same number.",
            typescript: "In TypeScript, a small function can remember values from outside it. Here `reduce` keeps the running total, so these functions do not need an outer `total`.",
          },
          {
            from: 9,
            to: 13,
            note: "`add` adds to the remembered `total`. The loop keeps even numbers and calls `add` with each one doubled. The `if` is written by hand. There is no built-in step that keeps only some items.",
            typescript: "In TypeScript, `filter` keeps the even numbers and `map` doubles them. Those two steps are chained calls.",
          },
          {
            from: 14,
            to: 15,
            note: "These closing braces end the `if` and the loop.",
            typescript: "In TypeScript, the chain of calls has already returned the final total.",
          },
          {
            from: 16,
            to: 17,
            note: "The total is printed after the loop. The closing `}` ends `main`.",
            typescript: "In TypeScript, `reduce` returns the final total, and `console.log` prints it.",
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
            note: "`main` makes a list of numbers. The steps that walk the list do not run yet. They wait until something, such as `sum`, asks for the result.",
            typescript: "In TypeScript, `filter` and `map` run right away, and each one builds a new array.",
          },
          {
            from: 4,
            to: 8,
            note: "`into_iter` starts a walk through the numbers, one at a time. `filter` keeps the even ones, `map` doubles them, and `sum` adds them into one whole number (`i32`). Then the total is printed.",
            typescript: "In TypeScript, `filter`, `map`, and `reduce` are the same steps, written as method calls.",
          },
          {
            from: 9,
            to: 9,
            note: "The closing `}` ends `main`.",
            typescript: "In TypeScript, `console.log` has already printed the total. There is no `main` function to close.",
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
      "All three print 12. TypeScript builds a new array at each step of the chain. Go keeps the loop, and the little function that remembers `min`, easy to see. Rust describes the walk and only does the work when `sum` asks for the total. Waiting until then is not automatically faster, but it can skip extra lists.",
  },
  differences: {
    go: {
      summary: "Loops are written out. A closure, a function that remembers values from where it was written, shares those variables.",
      points: [
        "A slice, a view of a list, has no built-in `map` or `filter` chain. Write a loop or a helper function.",
        "A closure can read and change the variables it remembers from the function around it.",
        "Go 1.22 changed loop variables so each pass has its own variable. Older code may remember one shared variable.",
        "Go 1.23 added the `iter` package and range-over-func. You can write your own iterator, a way to walk items one at a time, without a new language feature.",
      ],
    },
    rust: {
      summary: "Iterator steps wait until you ask for a result. You can chain them, and the compiler can turn the chain into a plain loop.",
      points: [
        "`iter`, `into_iter`, and `iter_mut` choose the walk. `iter` looks without taking the items. `into_iter` takes them, so you keep them. `iter_mut` looks in a way that can change them.",
        "Steps such as `filter` and `map` do nothing until something like `sum`, `collect`, or `for` pulls the values.",
        "A closure can look, look and change, or take the value. The compiler picks the smallest power that works.",
        "Return `impl Iterator<Item = T>` from a function when the real step type is long and hard to write.",
      ],
    },
    caveat:
      "TypeScript array methods and Rust iterators look similar, and they run differently. An iterator walks a list one item at a time. TypeScript `filter` and `map` usually ask for a new array at each step. Rust steps wait, and the compiler often turns them into a plain loop. Go's rules for loop variables changed in 1.22, so examples copied from older code can behave differently. Check when the work actually runs, and which values the function remembers.",
  },
  takeaways: [
    "TypeScript's `filter`, `map`, and `reduce` run right away and return new arrays.",
    "A Go closure, a function that remembers values from where it was written, remembers variables. It matters whether each loop pass has its own variable.",
    "Rust iterator steps wait until something, such as `sum`, asks for the values. An iterator walks a list one item at a time.",
    "Use `into_iter` when you take the values. Use `iter` when you only need to look at them.",
    "Choose the chain that makes the data flow clearest.",
  ],
  exercise: {
    task: "Process the numbers 1 through 6: keep the evens, triple them, and add the result. In Go, use a closure, a function that remembers values from where it was written. In Rust, use an iterator chain. An iterator walks a list one item at a time.",
    requirements: [
      "TypeScript: use `filter`, `map`, and `reduce` without changing the original array.",
      "Go: write a loop with a closure that remembers the running total.",
      "Rust: use an iterator chain that `sum` pulls to the end.",
      "Print the total and the original length.",
      "Explain when the Rust chain of steps actually runs.",
    ],
    hint: "The evens are 2, 4, and 6. Tripled, they are 6, 12, and 18, so the total is 36. In Rust, nothing runs until `sum()` pulls values from the iterator, the walk one item at a time.",
  },
  quiz: [
    {
      question: "What does TypeScript's `filter` method return?",
      options: [
        "A new array with the items that matched",
        "The original array, changed in place",
        "A single true-or-false value",
      ],
      correctIndex: 0,
      explanation:
        "`filter` returns a new array. The original array is unchanged. Chaining is safe, and it can ask for extra arrays along the way.",
    },
    {
      question: "When does a Rust iterator step such as `map` run?",
      options: [
        "Right away, when `map` is called",
        "Only when something such as `sum` or `collect` pulls the values",
        "When the program starts",
      ],
      correctIndex: 1,
      explanation:
        "The steps wait. An iterator walks a list one item at a time. Something has to pull the values. Without that, the chain does no work.",
    },
    {
      question: "What changed about Go loop variables in Go 1.22?",
      options: [
        "Loops can no longer remember variables",
        "Each pass of the loop gets its own loop variable",
        "A closure, a function that remembers nearby values, became required",
      ],
      correctIndex: 1,
      explanation:
        "Go 1.22 gives each pass a fresh loop variable by default. That removes the old bug where a closure remembered one shared loop variable.",
    },
  ],
};
