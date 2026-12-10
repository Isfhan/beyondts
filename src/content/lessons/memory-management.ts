import type { Lesson } from "./types";

export const memoryManagement: Lesson = {
  slug: "memory-management",
  number: 20,
  title: "Memory management",
  description:
    "Compare garbage collection with Rust ownership and `Drop`. See when each language frees memory and what can still leak.",
  difficulty: "Advanced",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "Where TypeScript, Go, and Rust store values",
    "How garbage collection differs from ownership and `Drop`",
    "Why Rust frees an owned value at a clear point",
  ],
  typescript: {
    intro:
      "A garbage collector frees data when nothing can reach it. You do not track object lifetimes. This prevents bugs but hides memory requests and cleanup times.",
    points: [
      "Numbers are cheap. Objects, arrays, and closures use heap memory. A closure is a function that remembers values from where it was written.",
      "One reachable reference can keep a whole group of connected objects alive.",
      "Closures and long-lived caches often keep memory alive by accident.",
      "`WeakMap` and `WeakRef` can refer to a value without preventing its cleanup.",
    ],
  },
  comparison: {
    problem:
      "Create three zeros, return them from a helper, and print the list length. The output is simple. Focus on who owns the data.",
    code: {
      typescript: {
        filename: "data.ts",
        code: `function makeData(): number[] {
  return new Array(3).fill(0);
}

const data = makeData();
console.log(data.length);`,
        output: "3",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`package main` marks this file as a runnable Go program.",
            typescript: "TypeScript needs no package line.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` to print the length.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 7,
            note: "`makeData` returns a list. `make` creates space for three zeros, and the list refers to that space.",
            typescript: "`new Array(3).fill(0)` creates three zeros. JavaScript's garbage collector later frees unreachable arrays.",
          },
          {
            from: 9,
            to: 12,
            note: "`main` receives the list and prints its length. The last `}` ends `main`. The collector can free the array after nothing can reach it.",
            typescript: "The array can be freed after nothing can reach `data`.",
          },
        ],
        code: `package main

import "fmt"

func makeData() []int {
    return make([]int, 3)
}

func main() {
    data := makeData()
    fmt.Println(len(data))
}`,
        output: "3",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`make_data` creates and returns a list of three zeros. Ownership moves to the caller.",
            typescript: "TypeScript returns a reference to the array. The garbage collector manages its memory.",
          },
          {
            from: 5,
            to: 8,
            note: "`main` owns the list. The last `}` ends `main`, so Rust frees the list's memory there.",
            typescript: "JavaScript may free the array later, when the collector runs and nothing can reach it.",
          },
        ],
        code: `fn make_data() -> Vec<i32> {
    vec![0; 3]
}

fn main() {
    let data = make_data();
    println!("{}", data.len());
}`,
        output: "3",
      },
    },
    note:
      "All print 3. Rust frees the list when `main` ends. Go and JavaScript free it later, when their collectors run. Rust makes the timing clear.",
  },
  differences: {
    go: {
      summary: "Go's runtime uses a garbage collector. It can run alongside your code.",
      points: [
        "A local value may stay on the stack, which ends with the function, or move to the longer-lived heap. Escape analysis decides while the program is built.",
        "A slice header and a map hold pointers to their storage. A pointer is an address of a value.",
        "Tune the collector with `GOGC` and related settings. You rarely free memory yourself.",
        "A finalizer runs when the collector frees a value. Its timing is not predictable. Prefer explicit cleanup with `Close`.",
      ],
    },
    rust: {
      summary: "Rust uses ownership and `Drop` to free memory at a clear point.",
      points: [
        "Stack values are freed when their block ends. `Box` and `Vec` store data on the heap, which can outlive the function.",
        "`Drop` runs cleanup at a clear point. This supports `RAII`: holding a value keeps a resource, and leaving scope releases it.",
        "`Rc` and `Arc` share ownership. A cycle, where values refer to each other, can leak. Break it with `Weak`.",
        "The borrow checker prevents `use-after-free` while you write. It also stops most bugs where two names change the same value.",
      ],
    },
    caveat:
      "Collectors can leak when closures, caches, or Go maps stay reachable. Rust can leak with `mem::forget`, cycles, or global state. Safety does not prevent leaks.",
  },
  takeaways: [
    "TypeScript and Go use garbage collectors. You give up some control over cleanup.",
    "Rust frees owned values at a clear point through `Drop`.",
    "Stack memory ends with the function. Heap memory can live longer. Go and JavaScript hide this split. Rust makes it visible.",
    "A reachable reference keeps memory alive in every language.",
    "Choose ownership, shared references, or garbage collection based on how long the data must live.",
  ],
  exercise: {
    task: "Create a list of three values in each language. Return it from a helper and print its length.",
    requirements: [
      "TypeScript: return an array and explain when the garbage collector can free it.",
      "Go: return a slice and explain what its header points to.",
      "Rust: return a `Vec` and name the exact point where it is dropped.",
      "Print the length.",
      "Add one sentence about a possible leak. Or explain how each language can keep memory longer than expected.",
    ],
    hint: "A Go slice header has a pointer, length, and capacity. A Rust `Vec` frees its heap memory when its owner leaves scope. TypeScript can free unreachable arrays.",
  },
  quiz: [
    {
      question: "Which language frees an owned `Vec` at a clear point?",
      options: ["TypeScript", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust runs `Drop` when the owner leaves scope. Go and JavaScript use garbage collectors, so cleanup does not happen at one fixed time.",
    },
    {
      question: "What does a Go slice header contain? A slice is a view of a list.",
      options: [
        "Only a length",
        "A pointer, a length, and a capacity",
        "A full copy of the array",
      ],
      correctIndex: 1,
      explanation:
        "A slice header points to the array and stores a length and capacity. Copying the slice copies this header, not the array items.",
    },
    {
      question: "Which statement about garbage collectors is true?",
      options: [
        "They stop every memory leak",
        "They free unreachable objects, but reachable caches can keep memory",
        "They make stack memory impossible",
      ],
      correctIndex: 1,
      explanation:
        "A collector cannot free data that a cache, closure, or global name can still reach. A closure is a function that remembers values from where it was written.",
    },
  ],
};
