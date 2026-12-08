import type { Lesson } from "./types";

export const pointersAndReferences: Lesson = {
  slug: "pointers-and-references",
  number: 17,
  title: "Pointers and references",
  description:
    "What is actually passed, when a copy happens, and why Go and Rust make it visible.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "Why a TypeScript primitive changes do not escape a function",
    "How Go uses & and * to share a value",
    "Why Rust needs &mut and a mutable binding",
  ],
  typescript: {
    intro:
      "TypeScript passes primitives by value and objects by reference. There is no address-of operator and no explicit dereference. That is convenient, but it hides whether a function receives a copy or a shared object.",
    points: [
      "Numbers, strings and booleans are copied when passed to a function.",
      "Objects, arrays and functions are reference values; mutating a property is visible to the caller.",
      "Reassigning the parameter itself does not change the caller's variable.",
      "`structuredClone` makes a deep copy when sharing is not intended.",
    ],
  },
  comparison: {
    problem:
      "Increment a counter in three ways: through a copied value, through a Go pointer, and through a Rust mutable reference. Watch which change reaches the caller.",
    code: {
      typescript: {
        filename: "bump.ts",
        code: `type State = { value: number };

function bump(value: number): number {
  return value + 1;
}

function bumpObject(state: State) {
  state.value += 1;
}

let count = 1;
bump(count);
console.log(count);

const state = { value: 1 };
bumpObject(state);
console.log(state.value);`,
        output: "1\n2",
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
            note: "`bump` receives an int by value, so `value++` changes only the local copy. The function has no return value.",
            typescript: "`bump` also receives a primitive copy and returns a new number.",
          },
          {
            from: 9,
            to: 11,
            note: "`bumpPtr` receives a pointer. `*value++` dereferences it, so the caller's int is updated.",
            typescript: "The object property is shared, so `state.value += 1` is visible to the caller.",
          },
          {
            from: 13,
            to: 19,
            note: "`count` starts at 1. The value call leaves it unchanged; the pointer call receives `&count` and changes it. The final brace ends `main`.",
            typescript: "The primitive call leaves `count` at 1; the object call changes `state.value` to 2.",
          },
        ],
        code: `package main

import "fmt"

func bump(value int) {
    value++
}

func bumpPtr(value *int) {
    *value++
}

func main() {
    count := 1
    bump(count)
    fmt.Println(count)
    bumpPtr(&count)
    fmt.Println(count)
}`,
        output: "1\n2",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "`bump` takes an i32 by value. `mut` makes the local copy mutable, and the incremented value is returned.",
            typescript: "The primitive copy is changed inside the function and returned as a new number.",
          },
          {
            from: 6,
            to: 8,
            note: "`bump_ref` takes `&mut i32`, an exclusive mutable borrow. `*value` dereferences it and updates the caller's binding.",
            typescript: "The shared object property is the closest equivalent, but there is no borrow checker.",
          },
          {
            from: 10,
            to: 16,
            note: "`count` must be `mut` before it can be borrowed mutably. The value call is discarded, then the reference call changes count from 1 to 2. The closing brace ends `main`.",
            typescript: "The primitive call is discarded; the object mutation changes the shared state.",
          },
        ],
        code: `fn bump(mut value: i32) -> i32 {
    value += 1;
    value
}

fn bump_ref(value: &mut i32) {
    *value += 1;
}

fn main() {
    let mut count = 1;
    let _ = bump(count);
    println!("{}", count);
    bump_ref(&mut count);
    println!("{}", count);
}`,
        output: "1\n2",
      },
    },
    note:
      "The TypeScript version does not use a pointer, but the behavior is the same split: a primitive is copied, while an object property is shared. Go makes the split explicit with `int` and `*int`. Rust makes it explicit with `i32` and `&mut i32`, and the compiler enforces that the mutable borrow is exclusive.",
  },
  differences: {
    go: {
      summary: "Pointers are explicit, nullable and garbage collected.",
      points: [
        "`&value` takes an address and `*pointer` dereferences it. The zero value of a pointer is nil.",
        "Go has no pointer arithmetic. Pointers are mainly for mutation, optional values and avoiding large copies.",
        "A pointer receiver lets a method mutate its receiver; a value receiver gets a copy.",
        "Pointers are traced by the garbage collector; taking an address does not require manual freeing.",
      ],
    },
    rust: {
      summary: "References are non-nullable borrows checked by the compiler.",
      points: [
        "`&T` is a shared borrow and `&mut T` is an exclusive mutable borrow. They cannot overlap in conflicting ways.",
        "A binding must be declared `mut` before it can be borrowed mutably.",
        "References are always valid for their lifetime; there is no null reference.",
        "`Box<T>` owns a heap allocation, while `Rc<T>` and `Arc<T>` share ownership explicitly.",
      ],
    },
    caveat:
      "A TypeScript object reference, a Go pointer and a Rust reference are not the same concept. TypeScript references are implicit and garbage collected. Go pointers are explicit addresses and can be nil. Rust references are borrows with compile-time aliasing rules and no null. When moving between the languages, ask whether the callee needs to mutate, read, or take ownership.",
  },
  takeaways: [
    "A TypeScript primitive is copied; an object property is shared.",
    "Go uses `&` to pass an address and `*` to read or write through it.",
    "Rust uses `&mut` for mutation and checks that no conflicting borrow exists.",
    "A mutable binding is a prerequisite for a mutable reference in Rust.",
    "Prefer the least powerful option: value, shared reference, then mutable reference.",
  ],
  exercise: {
    task: "Write an increment function that updates a counter through a pointer or reference, and a second function that receives a copy and leaves the caller unchanged.",
    requirements: [
      "TypeScript: show a primitive copy and an object property mutation.",
      "Go: use an int value and an `*int` pointer; print before and after each call.",
      "Rust: use an i32 copy and a `&mut i32`; make the binding mutable.",
      "Print exactly two lines that show the copy stayed unchanged and the shared value changed.",
      "Explain who is allowed to mutate the value at each call site.",
    ],
    hint: "In Go, `bumpPtr(&count)` passes the address. In Rust, `bump_ref(&mut count)` borrows exclusively. In TypeScript, the object wrapper is what makes the mutation visible.",
  },
  quiz: [
    {
      question: "When does a TypeScript primitive argument change the caller's variable?",
      options: [
        "Whenever the function reassigns the parameter",
        "Only when the function returns the new value and the caller uses it",
        "Always, because all arguments are references",
      ],
      correctIndex: 1,
      explanation:
        "Primitives are passed by value. Reassigning the parameter changes only the local copy; return the new value to update the caller.",
    },
    {
      question: "What does `&count` mean in Go?",
      options: [
        "A copy of count",
        "The address of count",
        "A boolean test for nil",
      ],
      correctIndex: 1,
      explanation:
        "`&` takes the address, producing a pointer. Use `*pointer` to read or write the value at that address.",
    },
    {
      question: "Which Rust parameter allows mutation of the caller's value?",
      options: ["value: i32", "value: &i32", "value: &mut i32"],
      correctIndex: 2,
      explanation:
        "`&mut i32` is an exclusive mutable borrow. The caller's binding must also be declared mut.",
    },
  ],
};
