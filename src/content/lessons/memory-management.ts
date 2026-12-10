import type { Lesson } from "./types";

export const memoryManagement: Lesson = {
  slug: "memory-management",
  number: 20,
  title: "Memory management",
  description:
    "The garbage collector, which cleans up unused memory for you, who keeps a value, and what each language costs you in practice.",
  difficulty: "Advanced",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "Where TypeScript, Go, and Rust ask for memory",
    "How a garbage collector differs from ownership, who keeps the value, and `Drop`, the cleanup that runs when the owner is done",
    "Why a Rust value is freed at a moment you can point to",
  ],
  typescript: {
    intro:
      "TypeScript runs on JavaScript's garbage collector, which cleans up unused memory for you. You create objects and arrays without tracking how long they live. The runtime frees them when nothing can reach them. That removes a whole class of bugs. It also hides when memory is asked for, and it can keep memory longer than you expect.",
    points: [
      "A simple value, such as a number, is cheap. Objects, arrays, and closures ask for heap memory. A closure is a function that remembers values from where it was written. Heap memory can outlive the function.",
      "A look that something can still reach keeps the whole group of connected objects alive.",
      "A closure, and a cache that lives a long time, often keep memory by accident.",
      "`WeakMap` and `WeakRef` can hold a look at a value without stopping the garbage collector from cleaning it up.",
    ],
  },
  comparison: {
    problem:
      "Ask for memory for three zeros, return the collection from a helper, and print its length. The printed number is simple. Who keeps the value is the part to notice.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the tool that prints the length.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 7,
            note: "`makeData` gives back a list. `make` creates space for three zeros, and the list points at that space.",
            typescript: "In TypeScript, `new Array(3).fill(0)` creates an array of three zeros in memory that is cleaned up for you.",
          },
          {
            from: 9,
            to: 12,
            note: "`main` receives the list and prints how many items it has. The closing `}` ends `main`. After that, once nothing can reach the list's memory, it is cleaned up for you.",
            typescript: "In TypeScript, the array is cleaned up when nothing can still reach `data`.",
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
            note: "`make_data` creates a list of three zeros and gives it back. After the return, the caller is the one who keeps this value.",
            typescript: "In TypeScript, what comes back is a name pointing at flexible memory. That memory is cleaned up for you later.",
          },
          {
            from: 5,
            to: 8,
            note: "`main` is the one who keeps the list. When `main` ends, that memory is freed right away. The closing `}` ends `main`.",
            typescript: "In TypeScript, JavaScript decides later, on its own, when to clean up an array that nothing can reach.",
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
      "All three print 3. Only Rust frees the list at a moment you can point to: the end of `main`. Go and JavaScript clean up unused memory later, when they decide to. Rust gives you a clear moment. The others give you less to think about.",
  },
  differences: {
    go: {
      summary: "The runtime manages memory with a garbage collector, which cleans up unused memory for you, and it can run alongside your code.",
      points: [
        "A local value may stay on the stack, memory that ends with the function, or move to the heap, memory that can live longer. Escape analysis, a check while the program is built, decides.",
        "A slice, a view of a list, and a map keep their storage reachable through pointers inside them. A pointer is an address that points at a value.",
        "You can tune the collector with `GOGC` and related settings. You rarely free memory yourself.",
        "A finalizer is a function that runs when the collector frees a value. You cannot predict when it runs. Prefer cleanup you call yourself, through a `Close` method.",
      ],
    },
    rust: {
      summary: "Ownership, who keeps the value, and `Drop` decide the exact moment memory is freed.",
      points: [
        "A value on the stack is taken back when the block ends. `Box` and `Vec` keep heap memory, which can outlive the function that asked for it.",
        "`Drop` runs cleanup at a moment you can point to. That is the basis of RAII: holding a value keeps a resource, and leaving scope releases it.",
        "`Rc` and `Arc` share ownership, so more than one part of the program keeps the value. A cycle, where values point at each other, can leak unless you break it with `Weak`.",
        "The borrow checker, the check that stops conflicting looks, prevents use-after-free and most bugs from two names changing the same value. It does that while you write.",
      ],
    },
    caveat:
      "A garbage collector does not mean nothing can leak. A JavaScript closure, a function that remembers values from where it was written, or a cache, can keep a group of objects alive forever. A Go map can keep large values alive. Rust has no collector. `mem::forget`, cycles of references, and global state can still leak. Safe memory, no leaks, and cleanup at a moment you can point to are three different promises.",
  },
  takeaways: [
    "TypeScript and Go give up some control and use a garbage collector, which cleans up unused memory for you.",
    "Rust frees a value it owns at a moment you can point to, through `Drop`.",
    "Stack memory ends with the function. Heap memory can live longer. That split is hidden in Go and JavaScript. In Rust you write it down.",
    "A look that something can still reach keeps memory alive in every language.",
    "Choose who keeps the value, a shared look, or a garbage collector, based on how long the value needs to live.",
  ],
  exercise: {
    task: "Ask for a list of three values, return it from a helper, and print its length in all three languages.",
    requirements: [
      "TypeScript: return an array from a function and explain when the garbage collector can free it.",
      "Go: return a slice, a view of a list, from a helper and explain what the slice header points at.",
      "Rust: return a `Vec` and name the exact moment it is dropped, when its memory is freed.",
      "Print the length.",
      "Add one sentence about a possible leak, or a way each language can keep memory longer than you expect.",
    ],
    hint: "In Go, the slice header contains a pointer, an address that points at a value, plus a length and a capacity. In Rust, the `Vec` keeps its heap memory and frees it when the name leaves scope. In TypeScript, the array can be cleaned up when nothing that can still be reached points at it.",
  },
  quiz: [
    {
      question: "Which language frees an owned `Vec`, a list the program keeps, at a moment you can point to?",
      options: ["TypeScript", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust runs `Drop` when the name that keeps the value leaves scope. Go and JavaScript use a garbage collector, which cleans up unused memory for you. They do not give you one fixed moment when that happens.",
    },
    {
      question: "What does a Go slice header contain? A slice is a view of a list.",
      options: [
        "Only a length",
        "A pointer, an address that points at a value, a length, and a capacity",
        "A full copy of the array behind the slice",
      ],
      correctIndex: 1,
      explanation:
        "A slice is a small record with a pointer to the array behind it, a length, and a capacity, how much room it has. Copying the slice copies that record, not the items.",
    },
    {
      question: "Which statement about a garbage collector, which cleans up unused memory for you, is accurate?",
      options: [
        "It stops every kind of memory leak",
        "It frees objects nothing can reach, but a cache something can still reach can keep memory",
        "It makes stack memory, which ends with the function, impossible",
      ],
      correctIndex: 1,
      explanation:
        "A collector frees memory that nothing can reach. It cannot free an object that a cache, a closure, or a global name can still reach. A closure is a function that remembers values from where it was written.",
    },
  ],
};
