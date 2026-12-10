import type { Lesson } from "./types";

export const arraysSlicesVectors: Lesson = {
  slug: "arrays-slices-vectors",
  number: 8,
  title: "Arrays, slices and vectors",
  description:
    "Compare fixed arrays, Go slices, and Rust vectors. Learn which lists can grow and how they store items.",
  difficulty: "Beginner",
  minutes: 10,
  moduleId: "core-fundamentals",
  learn: [
    "Why a Go slice is different from an array",
    "How Rust separates fixed arrays from `Vec`, a list that can grow",
    "What `append`, `push`, `len`, and spare capacity change",
  ],
  typescript: {
    intro:
      "A TypeScript array can grow. Its length can change, and several names can point to the same list. This hides how the stored items and the names are separate.",
    points: [
      "`number[]` can grow. `push` adds an item, and `length` changes.",
      "Two names can point to the same array and share its stored items.",
      "An index gives you the item's type. A read past the end gives `undefined` at run time unless you check it.",
      "A readonly array or a tuple adds type checks. These checks do not change the JavaScript array underneath.",
    ],
  },
  comparison: {
    problem:
      "Keep a small list of scores. Add one and change the first. Print the length and total. Compare the fixed array, Go slice, and Rust `Vec`.",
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
            note: "The `package` line marks this file as a runnable program.",
            typescript: "TypeScript does not need a `package` line.",
          },
          {
            from: 3,
            to: 3,
            note: "The import provides printing through `fmt`.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 6,
            note: "The program starts at `main`. This array has three items, and its size is part of the type.",
            typescript: "A TypeScript array can grow or shrink. It has no fixed size at run time.",
          },
          {
            from: 7,
            to: 8,
            note: "The slice starts with two items and can grow. `append` returns a slice that may reuse or replace its storage.",
            typescript: "`push` changes the same array and returns the new length.",
          },
          {
            from: 9,
            to: 9,
            note: "Index `0` selects the first item. The assignment changes the value stored in the slice.",
            typescript: "The assignment also changes the array in place. Its first item is at index `0`.",
          },
          {
            from: 11,
            to: 14,
            note: "`range` provides an index and a copy of each value. The code discards the index and adds each value to `total`.",
            typescript: "`for...of` gives you each value directly.",
          },
          {
            from: 16,
            to: 18,
            note: "`len` counts each list's items. Both counts are three, and the total is 65. The final `}` closes `main`.",
            typescript: "`length` counts the array's items. The total prints on its own line.",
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
            note: "The program starts at `main`. The array stays at three items. The `Vec` uses growable memory.",
            typescript: "Both values are ordinary arrays that can grow.",
          },
          {
            from: 5,
            to: 6,
            note: "`push` adds an item, and the next line changes the first item. `scores` needs `mut` to allow both changes.",
            typescript: "`push` and index assignment need no extra keyword.",
          },
          {
            from: 7,
            to: 7,
            note: "`total` starts at zero. It needs `mut` because the loop changes it.",
            typescript: "The total uses `let` because the loop assigns it a new number.",
          },
          {
            from: 8,
            to: 10,
            note: "The loop borrows the `Vec` with `&`, so the vector remains usable. `*score` reads the number through that borrow.",
            typescript: "The loop reads the same array directly.",
          },
          {
            from: 12,
            to: 16,
            note: "`len` counts each collection's items. The code prints both counts and the total, then `main` ends.",
            typescript: "Both lengths and the total print with one `console.log`.",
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
      "The outputs match. Go and Rust separate fixed arrays from growable lists. Both `append` and `push` may need more space. Go also exposes capacity.",
  },
  differences: {
    go: {
      summary:
        "An array has a fixed length. A slice points to a stored array and can grow.",
      points: [
        "The length of `[3]int` is part of its type. `[4]int` is a different type.",
        "A slice holds a pointer, a length, and a capacity. Capacity is its reserved space. `append` may reuse the stored array or request a new one.",
        "Slices can share one stored array. A change through one slice can appear through another.",
        "An out-of-range index panics and stops the program. Check the length or use `range` if the index may be unsafe.",
      ],
    },
    rust: {
      summary:
        "An array has a fixed size and sits inside the value. A `Vec` owns a growable list in separate memory.",
      points: [
        "`[T; N]` has a fixed length set before the program runs. `Vec<T>` owns its memory and can grow.",
        "Bracket reads panic and stop the program if the index is out of range. `get` returns an `Option`, so you must handle a missing item.",
        "Borrowing a `Vec` with `&` lets you read it. The original owner keeps the list.",
        "Capacity is reserved spare space. `len` counts items. Use `with_capacity` when you know the final size.",
      ],
    },
    caveat:
      "JavaScript arrays can have holes. Go slices and Rust `Vec` values have no holes. `len` counts items. Go's `cap` and Rust's `capacity` count spare space.",
  },
  takeaways: [
    "A Go array is a value with a fixed size. A slice is the usual list that can grow.",
    "Rust makes the choice clear: use an array or a `Vec`.",
    "TypeScript has one array type. It hides whether storage is shared or replaced with a larger block.",
    "Out-of-range reads stop Go and Rust programs. Use a checked read if the index may be too large.",
    "Use `range` or `for...of` when you do not need each item's index.",
  ],
  exercise: {
    task: "Build a small shopping list in all three languages. Add three items. Change the second item. Print the item count and join the items into one line.",
    requirements: [
      "In TypeScript, start with two items and `push` a third.",
      "In Go, use a slice and `append`. Also create a fixed array of the same size for comparison.",
      "In Rust, use a `Vec`. Borrow it with `&` while you loop.",
      "Print the length and the joined list.",
      "Explain why a Go change can appear through another slice that shares the same storage.",
    ],
    hint: "Go's `strings.Join(items, \", \")` needs the `strings` import. Rust's `items.join(\", \")` works on a string slice. TypeScript already provides `items.join(\", \")`.",
  },
  quiz: [
    {
      question: "Which Go type can grow with `append`?",
      options: ["A fixed array", "A slice", "A string"],
      correctIndex: 1,
      explanation:
        "A slice holds a pointer, a length, and spare capacity. `append` can grow it. A fixed array's length is part of its type.",
    },
    {
      question:
        "Which Rust method returns an `Option` instead of panicking on a bad index?",
      options: ["`get`", "`index`", "`at`"],
      correctIndex: 0,
      explanation:
        "`Vec::get` returns `Option<&T>`, so you must handle a missing item. Bracket reads panic and stop the program when the index is out of range.",
    },
    {
      question: "What does a TypeScript array hide compared with Go and Rust?",
      options: [
        "The type of each item",
        "Whether its stored items are shared, or replaced with a new block",
        "Whether you can loop over it",
      ],
      correctIndex: 1,
      explanation:
        "TypeScript names point to one growable array. Go slices can share stored arrays. Rust keeps fixed arrays separate from `Vec` values, which own their storage.",
    },
  ],
};
