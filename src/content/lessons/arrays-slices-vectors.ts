import type { Lesson } from "./types";

export const arraysSlicesVectors: Lesson = {
  slug: "arrays-slices-vectors",
  number: 8,
  title: "Arrays, slices and vectors",
  description:
    "Fixed arrays, growable views and owned collections, with no hidden reference surprises.",
  difficulty: "Beginner",
  minutes: 10,
  moduleId: "core-fundamentals",
  learn: [
    "Why a Go slice is not the same thing as an array",
    "How Rust separates fixed arrays from growable vectors",
    "What append, push, len and capacity actually change",
  ],
  typescript: {
    intro:
      "A TypeScript array is a single, growable collection. Its length can change at any time, and the same value can be referenced from several variables. That is convenient, but it hides the distinction between the collection's storage and the variable that points at it.",
    points: [
      "`number[]` is growable: push adds an item and length changes.",
      "Arrays are reference values; two variables can point at the same underlying collection.",
      "Indexing returns the element type, but an out-of-range index is undefined at runtime unless a check prevents it.",
      "Readonly arrays and tuples add compile-time constraints, but they do not change the underlying JavaScript array.",
    ],
  },
  comparison: {
    problem:
      "Keep a small list of scores, add one score, change the first score, then print the list length and the total. The same operations expose the difference between fixed arrays, slices and vectors.",
    code: {
      typescript: {
        filename: "scores.ts",
        code: `const fixed = [10, 20, 30];
const scores = [10, 20];
scores.push(30);
scores[0] = 15;

let total = 0;
for (const score of scores) {
  total += score;
}

console.log(fixed.length, scores.length);
console.log(total);`,
        output: "3 3\n65",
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
            note: "Imports `fmt` for printing.",
            typescript: "`console.log` is built in.",
          },
          {
            from: 5,
            to: 6,
            note: "`main` is the entry point. The array has exactly three elements, and its length is part of its type.",
            typescript: "An array literal has a dynamic length; there is no fixed-size array type at runtime.",
          },
          {
            from: 7,
            to: 8,
            note: "The slice starts with two elements. `append` returns a new slice, which may share or replace the old backing array.",
            typescript: "`push` mutates the same array object and returns the new length.",
          },
          {
            from: 9,
            to: 9,
            note: "Indexing a slice starts at zero. Changing an element changes the shared backing array.",
            typescript: "The same zero-based assignment mutates the array in place.",
          },
          {
            from: 11,
            to: 14,
            note: "`range` yields the index and a copy of each value. The index is discarded, and `total` accumulates the values.",
            typescript: "`for...of` yields each value directly.",
          },
          {
            from: 16,
            to: 18,
            note: "`len` returns the number of elements. The array and slice both have three elements, and the total is 65. The closing brace ends `main`.",
            typescript: "`length` reports the current number of elements, and the total is printed separately.",
          },
        ],
        code: `package main

import "fmt"

func main() {
    fixed := [3]int{10, 20, 30}
    scores := []int{10, 20}
    scores = append(scores, 30)
    scores[0] = 15

    total := 0
    for _, score := range scores {
        total += score
    }

    fmt.Println(len(fixed), len(scores))
    fmt.Println(total)
}`,
        output: "3 3\n65",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "`main` is the entry point. The array is fixed at three elements, while the vector is heap-allocated and growable.",
            typescript: "Both literals are ordinary growable arrays.",
          },
          {
            from: 5,
            to: 6,
            note: "`push` appends to the vector, and indexing mutates the first element. The binding must be `mut`.",
            typescript: "`push` and indexed assignment work without a mutability marker.",
          },
          {
            from: 7,
            to: 7,
            note: "`total` starts at zero and is mutable because the loop updates it.",
            typescript: "The total is a `let` binding because the loop reassigns it.",
          },
          {
            from: 8,
            to: 10,
            note: "The loop borrows the vector with `&`, so it stays available after the loop. `*score` dereferences each borrowed element.",
            typescript: "The loop reads the same array object directly.",
          },
          {
            from: 12,
            to: 16,
            note: "`len` returns the number of elements for both collections. The lengths and total are printed, then `main` ends.",
            typescript: "Both lengths and the total are printed with one `console.log` call.",
          },
        ],
        code: `fn main() {
    let fixed = [10, 20, 30];
    let mut scores = vec![10, 20];
    scores.push(30);
    scores[0] = 15;

    let mut total = 0;
    for score in &scores {
        total += *score;
    }

    let fixed_len = fixed.len();
    let scores_len = scores.len();
    println!("{fixed_len} {scores_len}");
    println!("{}", total);
}`,
        output: "3 3\n65",
      },
    },
    note:
      "The printed values match, but the collections do not. TypeScript has one growable array type. Go has fixed arrays and slice descriptors that point at a backing array. Rust has fixed arrays and an owned Vec. `append` and `push` can both reallocate, but only Go's slice exposes the distinction between length and capacity directly.",
  },
  differences: {
    go: {
      summary: "Arrays have a fixed length; slices are growable descriptors over a backing array.",
      points: [
        "The length of `[3]int` is part of the type. `[4]int` is a different type.",
        "A slice has a pointer, a length and a capacity. `append` may reuse the backing array or allocate a new one.",
        "Slices share their backing array. Modifying an element through one slice can be visible through another.",
        "Out-of-range indexing panics. Use a length check or a range loop when the index is not guaranteed.",
      ],
    },
    rust: {
      summary: "Arrays are fixed and live inline; Vec is a growable, owned heap collection.",
      points: [
        "`[T; N]` has a compile-time length. `Vec<T>` owns its allocation and can grow.",
        "Indexing panics when the index is out of bounds. `get` returns an Option instead, which forces a check.",
        "Borrowing a vector with `&` lets you read it without moving ownership.",
        "Capacity is an implementation detail; `len` is the number of elements. Use `with_capacity` when you know the final size.",
      ],
    },
    caveat:
      "A TypeScript array is closer to a Rust Vec than to a Go slice, but the analogy stops there. JavaScript arrays can be sparse and can hold holes; Go slices always have a contiguous backing array, and Rust Vec elements are contiguous and initialized. Do not use `length` as a mental model for capacity: Go's `cap` and Rust's `capacity` describe allocation headroom, not the number of usable elements.",
  },
  takeaways: [
    "Go arrays are fixed-size values; slices are the growable, everyday collection.",
    "Rust makes the fixed/growable choice explicit with arrays and Vec.",
    "TypeScript's single array type hides whether storage is shared or reallocated.",
    "Indexing past the end is not free: Go and Rust panic, so use a checked alternative when needed.",
    "Prefer range/for-of iteration when you do not need the index.",
  ],
  exercise: {
    task: "Build a small shopping list in all three languages. Add three items, change the second item, print the list length and join the items into one line.",
    requirements: [
      "In TypeScript, start with two items and push a third.",
      "In Go, use a slice and append; also declare a fixed array of the same size for comparison.",
      "In Rust, use a Vec and borrow it for iteration.",
      "Print the length and the joined list.",
      "Explain why changing one item can affect another view in Go.",
    ],
    hint: "Go's `strings.Join(items, \", \")` needs the `strings` import. Rust's `items.join(\", \")` works on a slice of strings. In TypeScript, `items.join(\", \")` is built in.",
  },
  quiz: [
    {
      question: "Which Go type can grow with append?",
      options: ["A fixed array", "A slice", "A string"],
      correctIndex: 1,
      explanation:
        "A slice is a descriptor with a pointer, length and capacity. `append` can grow it, while a fixed array's length is part of its type.",
    },
    {
      question: "Which Rust method returns an Option instead of panicking on a bad index?",
      options: ["get", "index", "at"],
      correctIndex: 0,
      explanation:
        "`Vec::get` returns `Option<&T>`, so the caller must handle the missing case. Indexing with brackets panics when the index is out of range.",
    },
    {
      question: "What does a TypeScript array hide compared with Go and Rust?",
      options: [
        "Its element type",
        "Whether its storage is shared or reallocated",
        "Whether it can be iterated",
      ],
      correctIndex: 1,
      explanation:
        "A TypeScript array is always a growable reference value. Go slices expose backing-array sharing, and Rust separates arrays from owned vectors.",
    },
  ],
};
