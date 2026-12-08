import type { Lesson } from "./types";

export const iteratorsAndClosures: Lesson = {
  slug: "iterators-and-closures",
  number: 21,
  title: "Iterators and closures",
  description:
    "Lazy pipelines, captured variables and the different ways to write loops that disappear.",
  difficulty: "Intermediate",
  minutes: 11,
  moduleId: "language-differences",
  learn: [
    "How TypeScript chains array transformations",
    "Why Go keeps closures and loops explicit",
    "How Rust iterator adapters stay lazy until consumed",
  ],
  typescript: {
    intro:
      "TypeScript relies on array methods and closures. filter, map and reduce form readable pipelines, but each array method runs immediately and usually creates an intermediate array. Generators offer a lazier alternative when you need one.",
    points: [
      "`filter` and `map` return new arrays; they do not mutate the source.",
      "The callback closes over variables from the surrounding scope.",
      "`reduce` folds a collection into one value and needs an initial accumulator.",
      "A generator function can yield values lazily instead of building an array.",
    ],
  },
  comparison: {
    problem:
      "Keep the even numbers from 1 to 5, double each one, and sum the results. TypeScript chains array methods, Go uses a closure in a loop, and Rust uses a lazy iterator pipeline.",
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
            to: 8,
            note: "`main` creates the slice and an accumulator. `add` is a closure: it captures `total` by reference.",
            typescript: "The callback closes over the outer scope, but the array methods manage the accumulator.",
          },
          {
            from: 9,
            to: 13,
            note: "The range loop keeps only even values and calls the closure with the doubled value. The `if` is explicit; there is no filter adapter.",
            typescript: "`filter` and `map` express the same two steps as chained callbacks.",
          },
          {
            from: 14,
            to: 15,
            note: "The closing braces end the if statement and the range loop.",
            typescript: "The callback chain has returned its final value.",
          },
          {
            from: 16,
            to: 17,
            note: "The total is printed after the loop, and the closing brace ends `main`.",
            typescript: "`reduce` returns the final total and the log prints it.",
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
            note: "`main` creates an array. The iterator chain is lazy until a consumer such as `sum` runs.",
            typescript: "The array methods run immediately and build intermediate arrays.",
          },
          {
            from: 4,
            to: 8,
            note: "`into_iter` yields the values. `filter` keeps evens, `map` doubles them, and `sum` consumes the pipeline into one i32.",
            typescript: "The same filter, map and reduce steps are explicit method calls.",
          },
          {
            from: 9,
            to: 9,
            note: "The total is printed, then the closing brace ends `main`.",
            typescript: "The final array method result is logged.",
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
      "All three print 12. TypeScript creates intermediate arrays as the chain runs. Go keeps the loop and closure visible. Rust builds a lazy iterator and only executes the work when `sum` consumes it. Laziness is not automatically faster, but it can avoid temporary collections.",
  },
  differences: {
    go: {
      summary: "Loops are explicit, and closures capture variables by reference.",
      points: [
        "There is no built-in map/filter chain on slices; write a loop or a helper function.",
        "A closure can read and update captured variables from the enclosing function.",
        "Go 1.22 changed loop variable semantics so each iteration has its own variable; older code may capture the same variable.",
        "Go 1.23 added the iter package and range-over-func, enabling custom iterators without a new language feature.",
      ],
    },
    rust: {
      summary: "Iterator adapters are lazy, composable and zero-cost.",
      points: [
        "`iter`, `into_iter` and `iter_mut` choose shared, owned or mutable iteration.",
        "Adapters such as `filter` and `map` do nothing until a consumer like `sum`, `collect` or `for` pulls values.",
        "Closures capture by reference, mutable reference or move, and the compiler infers the least powerful mode.",
        "Return `impl Iterator<Item = T>` from a function when the concrete adapter type is noisy.",
      ],
    },
    caveat:
      "TypeScript array methods and Rust iterators look similar but have different execution models. TypeScript filter/map usually allocate a new array at each step. Rust adapters are lazy and often optimized away. Go's loop-variable capture rules changed in 1.22, so examples copied from older code can behave differently. Always check when the work actually runs and what is captured.",
  },
  takeaways: [
    "TypeScript's filter/map/reduce are eager and return new arrays.",
    "Go closures capture variables; loop-variable scope matters.",
    "Rust iterator adapters are lazy until a consumer runs.",
    "Use `into_iter` for owned values and `iter` when you only need references.",
    "Choose the pipeline that makes the data flow clearest, not the shortest chain.",
  ],
  exercise: {
    task: "Process the numbers 1 through 6: keep evens, triple them, and sum the result. Use a closure in Go and an iterator chain in Rust.",
    requirements: [
      "TypeScript: use filter, map and reduce without mutating the original array.",
      "Go: write a loop with a closure that captures the accumulator.",
      "Rust: use an iterator chain consumed by sum.",
      "Print the total and the original length.",
      "Explain when the Rust pipeline actually runs.",
    ],
    hint: "Evens are 2, 4 and 6. Tripled they are 6, 12 and 18, so the total is 36. In Rust, nothing runs until `sum()` consumes the iterator.",
  },
  quiz: [
    {
      question: "What does TypeScript's filter method return?",
      options: [
        "A new array with matching elements",
        "The original array, mutated in place",
        "A single boolean",
      ],
      correctIndex: 0,
      explanation:
        "`filter` returns a new array. The source array is unchanged, which is why chaining is safe but can allocate intermediate arrays.",
    },
    {
      question: "When does a Rust iterator adapter such as map run?",
      options: [
        "Immediately when map is called",
        "Only when a consumer such as sum or collect pulls values",
        "At program startup",
      ],
      correctIndex: 1,
      explanation:
        "Adapters are lazy. A consumer drives the iteration; without one, the pipeline does no work.",
    },
    {
      question: "What changed about Go loop variables in Go 1.22?",
      options: [
        "Loops can no longer capture variables",
        "Each iteration gets its own loop variable",
        "Closures became mandatory",
      ],
      correctIndex: 1,
      explanation:
        "Go 1.22 gives each iteration a fresh loop variable by default, which removes the classic closure-capture bug from older code.",
    },
  ],
};
