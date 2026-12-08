import type { Lesson } from "./types";

export const memoryManagement: Lesson = {
  slug: "memory-management",
  number: 20,
  title: "Memory management",
  description:
    "Garbage collection, ownership and the practical cost model behind each runtime.",
  difficulty: "Advanced",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "Where TypeScript, Go and Rust allocate memory",
    "How garbage collection differs from ownership and drop",
    "Why a Rust value is freed at a predictable point",
  ],
  typescript: {
    intro:
      "TypeScript runs on JavaScript's garbage collector. You create objects and arrays without tracking their lifetime; the runtime frees them when they are unreachable. That removes a whole class of bugs, but it hides allocation and can retain memory longer than expected.",
    points: [
      "Primitive values are cheap; objects, arrays and closures allocate on the heap.",
      "A reachable reference keeps the whole object graph alive.",
      "Closures and long-lived caches are common sources of accidental retention.",
      "WeakMap and WeakRef can hold references without preventing collection.",
    ],
  },
  comparison: {
    problem:
      "Allocate three zeros, return the collection from a helper, and print its length. The output is simple; the ownership story is not.",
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
            to: 7,
            note: "`makeData` returns a slice. `make` allocates a backing array of three zeroed ints, and the slice header points at it.",
            typescript: "`new Array(3).fill(0)` allocates an array on the JavaScript heap.",
          },
          {
            from: 9,
            to: 12,
            note: "`main` receives the slice and prints its length. The garbage collector frees the backing array after it becomes unreachable. The final brace ends `main`.",
            typescript: "The array is collected when `data` is no longer reachable.",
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
            note: "`make_data` creates a Vec with three zeros and returns it. Returning a Vec moves ownership to the caller.",
            typescript: "The returned array is a reference to a heap object managed by the collector.",
          },
          {
            from: 5,
            to: 8,
            note: "`main` owns the returned Vec. It is dropped automatically at the end of the scope, which frees the heap allocation. The final brace ends `main`.",
            typescript: "The garbage collector decides when the unreachable array is freed.",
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
      "The three programs all print 3, but only Rust has a deterministic free point: the end of `main`'s scope drops the Vec. Go and JavaScript use a garbage collector and choose when to reclaim unreachable memory. The trade-off is control and predictability versus convenience.",
  },
  differences: {
    go: {
      summary: "The runtime manages memory with a concurrent garbage collector.",
      points: [
        "Local values may stay on the stack or escape to the heap; escape analysis decides.",
        "Slices and maps keep backing storage reachable through their internal pointers.",
        "The collector is tuned with GOGC and related runtime settings, but you rarely free manually.",
        "Finalizers exist but are unpredictable; prefer explicit cleanup through Close methods.",
      ],
    },
    rust: {
      summary: "Ownership and Drop determine exactly when memory is released.",
      points: [
        "Stack values are reclaimed when the scope ends; Box and Vec own heap allocations.",
        "`Drop` runs deterministic cleanup, which is the basis of RAII-style resource handling.",
        "`Rc` and `Arc` share ownership; reference cycles can leak unless you break them with Weak.",
        "The borrow checker prevents use-after-free and most aliasing bugs at compile time.",
      ],
    },
    caveat:
      "Garbage collection is not the same as leak freedom. A JavaScript closure or cache can retain an object graph indefinitely, and a Go map can keep large values alive. Rust removes the collector, but `mem::forget`, reference cycles and global state can still leak. Memory safety, leak freedom and deterministic cleanup are three different guarantees.",
  },
  takeaways: [
    "TypeScript and Go trade control for garbage collection.",
    "Rust frees owned values deterministically through Drop.",
    "Stack versus heap is an implementation detail in Go and JavaScript, but explicit in Rust.",
    "A reachable reference keeps memory alive in every language.",
    "Choose ownership, shared references or garbage collection based on the lifetime you need.",
  ],
  exercise: {
    task: "Allocate a list of three values, return it from a helper, and print its length in all three languages.",
    requirements: [
      "TypeScript: return an array from a function and explain when it becomes collectible.",
      "Go: return a slice from a helper and explain what the slice header points at.",
      "Rust: return a Vec and identify the exact drop point.",
      "Print the length.",
      "Add one sentence about a possible leak or retention risk in each language.",
    ],
    hint: "In Go, the slice header contains a pointer, length and capacity. In Rust, the Vec owns its heap buffer and drops it when the binding leaves scope. In TypeScript, the array is collectible when no reachable reference points to it.",
  },
  quiz: [
    {
      question: "Which language frees an owned Vec at a deterministic point?",
      options: ["TypeScript", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust runs Drop when the owning binding leaves scope. Go and JavaScript rely on a garbage collector and do not expose a deterministic free point.",
    },
    {
      question: "What does a Go slice header contain?",
      options: [
        "Only a length",
        "A pointer, a length and a capacity",
        "A full copy of the backing array",
      ],
      correctIndex: 1,
      explanation:
        "A slice is a descriptor with a pointer to the backing array, a length and a capacity. Copying the slice copies the descriptor, not the elements.",
    },
    {
      question: "Which statement about garbage collection is accurate?",
      options: [
        "It prevents every kind of memory leak",
        "It frees unreachable objects, but reachable caches can still retain memory",
        "It makes stack allocation impossible",
      ],
      correctIndex: 1,
      explanation:
        "A collector reclaims unreachable memory. It cannot reclaim an object that is still reachable through a cache, closure or global reference.",
    },
  ],
};
