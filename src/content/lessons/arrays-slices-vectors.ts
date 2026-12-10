import type { Lesson } from "./types";

export const arraysSlicesVectors: Lesson = {
  slug: "arrays-slices-vectors",
  number: 8,
  title: "Arrays, slices and vectors",
  description:
    "Lists with a fixed size, lists that can grow, and lists a value keeps for itself.",
  difficulty: "Beginner",
  minutes: 10,
  moduleId: "core-fundamentals",
  learn: [
    "Why a Go slice is a different thing from an array",
    "How Rust splits a fixed array from a `Vec`, a list that can grow",
    "What `append`, `push`, `len`, and spare room actually change",
  ],
  typescript: {
    intro:
      "A TypeScript array is one list that can grow. Its length can change at any time, and several names can point at the same list. That is convenient, and it hides the split between the stored items and the name that points at them.",
    points: [
      "`number[]` can grow. `push` adds an item, and `length` changes.",
      "Arrays are shared. Two names can point at the same stored items.",
      "Reading by index gives you the item's type. An index past the end is `undefined` when the program runs, unless a check stops it.",
      "A readonly array, or a tuple with a fixed list of types, adds checks while you write. Those checks do not change the JavaScript array underneath.",
    ],
  },
  comparison: {
    problem:
      "Keep a small list of scores, add one score, change the first score, then print the list length and the total. The same steps show the difference between a fixed array, a Go slice, and a Rust `Vec`.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the printing tool.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 6,
            note: "The program starts at `main`. This array has exactly three items, and that size is part of its type.",
            typescript: "A TypeScript array can grow or shrink. There is no fixed-size array when the program runs.",
          },
          {
            from: 7,
            to: 8,
            note: "A slice is a list that can grow. It starts with two items. `append` gives you back a list that may reuse the old storage or get new storage.",
            typescript: "`push` changes the same array and gives back the new length.",
          },
          {
            from: 9,
            to: 9,
            note: "The first item is at position 0. Changing an item changes the list's stored values.",
            typescript: "The same assignment changes the array in place. The first item is also at position 0.",
          },
          {
            from: 11,
            to: 14,
            note: "`range` gives the position and a copy of each value. The position is thrown away, and `total` adds the values up.",
            typescript: "`for...of` gives you each value directly.",
          },
          {
            from: 16,
            to: 18,
            note: "`len` tells you how many items are in the list. Both collections have three, and the total is 65. The closing `}` ends `main`.",
            typescript: "`length` tells you how many items are in the array. The total is printed on its own line.",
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
            note: "The program starts at `main`. The array stays at three items. The vector lives in flexible memory and can grow.",
            typescript: "Both of these are ordinary arrays that can grow.",
          },
          {
            from: 5,
            to: 6,
            note: "`push` adds an item, and the next line changes the first item. The name has to be `mut`, or Rust will refuse the change.",
            typescript: "`push` and changing an item by position work with no extra word.",
          },
          {
            from: 7,
            to: 7,
            note: "`total` starts at zero. It is `mut` because the loop will change it.",
            typescript: "The total uses `let` because the loop will point it at a new number.",
          },
          {
            from: 8,
            to: 10,
            note: "The loop looks at the vector with `&`, so you can still use the vector afterward. `*score` follows that look and reads the number.",
            typescript: "The loop reads the same array directly.",
          },
          {
            from: 12,
            to: 16,
            note: "`len` tells you how many items each collection has. Those counts and the total are printed, then `main` ends.",
            typescript: "Both lengths and the total are printed with one `console.log`.",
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
      "The printed values match. The lists do not. TypeScript has one array that can grow. Go has a fixed array, and a slice that points at the stored items and can grow. Rust has a fixed array and a `Vec` that keeps its own growing list. `append` and `push` can both need more room. Go is the one that also shows how much spare room the list has.",
  },
  differences: {
    go: {
      summary:
        "An array has a fixed length. A slice is a small record that points at a stored array and can grow.",
      points: [
        "The length of `[3]int` is part of the type. `[4]int` is a different type.",
        "A slice holds a pointer, a length, and a capacity, which is how much room was set aside. `append` may reuse that stored array, or ask for a new one.",
        "Slices can share one stored array. Changing an item through one slice can show up through another.",
        "An index past the end panics, which stops the program. Check the length, or use a `range` loop, when you are not sure the index is safe.",
      ],
    },
    rust: {
      summary:
        "An array has a fixed size and sits inside the value. `Vec` is a list the value keeps, stored in memory that can grow.",
      points: [
        "`[T; N]` has a length that is fixed before the program runs. `Vec<T>` keeps its own block of memory and can grow.",
        "Reading with brackets panics, and stops the program, when the index is past the end. `get` returns an `Option` instead, so you have to handle the missing case.",
        "Looking at a `Vec` with `&` lets you read it. The name that keeps the list still keeps it.",
        "Capacity is spare room that was set aside. `len` is the number of items. Use `with_capacity` when you already know the final size.",
      ],
    },
    caveat:
      "A TypeScript array is closer to a Rust `Vec` than to a Go slice. They are alike because both can grow. A JavaScript array can have holes. A Go slice always sits on one stored array with items next to each other. Rust `Vec` items sit next to each other too, and every item is filled in. `length` counts items you can use. Go's `cap` and Rust's `capacity` count extra room that was set aside.",
  },
  takeaways: [
    "A Go array is a value with a fixed size. A slice is the everyday list that can grow.",
    "Rust makes the fixed or growable choice clear: an array, or a `Vec`.",
    "TypeScript has one array type, so it hides whether the stored items are shared or replaced with a bigger block.",
    "Reading past the end stops a Go or Rust program. Use a checked read when the index might be too big.",
    "Use `range` or `for...of` when you do not need the position of each item.",
  ],
  exercise: {
    task: "Build a small shopping list in all three languages. Add three items, change the second item, print how many items are in the list, and join the items into one line.",
    requirements: [
      "In TypeScript, start with two items and `push` a third.",
      "In Go, use a slice and `append`. Also create a fixed array of the same size so you can compare them.",
      "In Rust, use a `Vec` and look at it with `&` while you loop.",
      "Print the length and the joined list.",
      "Say why changing one item in Go can show up in another look at the same stored items.",
    ],
    hint: "Go's `strings.Join(items, \", \")` needs the `strings` import. Rust's `items.join(\", \")` works on a slice of strings. In TypeScript, `items.join(\", \")` is already there.",
  },
  quiz: [
    {
      question: "Which Go type can grow with `append`?",
      options: ["A fixed array", "A slice", "A string"],
      correctIndex: 1,
      explanation:
        "A slice is a small record with a pointer, a length, and spare room. `append` can grow it. A fixed array's length is part of its type.",
    },
    {
      question:
        "Which Rust method returns an `Option` instead of stopping the program on a bad index?",
      options: ["`get`", "`index`", "`at`"],
      correctIndex: 0,
      explanation:
        "`Vec::get` returns `Option<&T>`, so you must handle the missing case. Reading with brackets panics, and stops the program, when the index is past the end.",
    },
    {
      question: "What does a TypeScript array hide, compared with Go and Rust?",
      options: [
        "The type of each item",
        "Whether its stored items are shared, or replaced with a new block",
        "Whether you can loop over it",
      ],
      correctIndex: 1,
      explanation:
        "A TypeScript array is always a list that can grow, and names point at it. A Go slice can share its stored array with another slice. Rust keeps a fixed array separate from a `Vec`, which keeps its own growing list.",
    },
  ],
};
