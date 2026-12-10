import type { Lesson } from "./types";

export const pointersAndReferences: Lesson = {
  slug: "pointers-and-references",
  number: 17,
  title: "Pointers and references",
  description:
    "See when functions copy or share values. Learn how Go pointers and Rust references change the caller's data.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "Why changing a number inside a TypeScript function does not change the caller's variable",
    "How Go uses `&` for an address and `*` to reach the value",
    "Why Rust needs `&mut` for a change and a name marked `mut`",
  ],
  typescript: {
    intro:
      "TypeScript copies simple values like numbers. It shares objects. There is no `&` or `*`. The signature does not show if the function gets a copy or shared data.",
    points: [
      "Numbers, strings, and booleans are copied when passed to a function.",
      "Objects, arrays, and functions are shared. The caller can see property changes.",
      "Assigning a new value to the parameter does not change the caller's variable.",
      "Use `structuredClone` to copy an object and all its nested values.",
    ],
  },
  comparison: {
    problem:
      "Increment a counter with a copy, a Go pointer, and a Rust mutable reference. See which change reaches the caller.",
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
            note: "`package main` marks this file as a runnable Go program.",
            typescript: "TypeScript needs no package line.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` so the program can print.",
            typescript: "`console.log` is already built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`bump` gets a copy of the `int`. `value++` changes only that copy. The function returns nothing.",
            typescript: "TypeScript also copies a number. This Go function returns nothing, while the TypeScript `bump` returns a new number.",
          },
          {
            from: 9,
            to: 11,
            note: "`bumpPtr` gets a pointer to an `int`. `*value++` follows the address and changes the value, so the caller sees the update.",
            typescript: "TypeScript has no pointer syntax here. Changing the shared property with `state.value += 1` also reaches the caller.",
          },
          {
            from: 13,
            to: 19,
            note: "`count` starts at 1. The copy call leaves it unchanged. `bumpPtr(&count)` passes its address, so this call changes it to 2. The last `}` ends `main`.",
            typescript: "Passing a number leaves `count` at 1. Changing the shared object sets `state.value` to 2.",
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
            note: "`bump` gets a copy of the `i32`. `mut` allows that copy to change. The function returns the new number.",
            typescript: "TypeScript also changes a copy of the number and returns it.",
          },
          {
            from: 6,
            to: 8,
            note: "`bump_ref` gets `&mut i32`, a mutable reference. No other reference may change the value at the same time. `*value` updates the caller's number.",
            typescript: "TypeScript has no borrow checker. A shared object property is the closest match because the caller can see the change.",
          },
          {
            from: 10,
            to: 16,
            note: "`count` needs `mut` before `&mut` can change it. The copy call's result is unused. The reference call changes `count` from 1 to 2. The last `}` ends `main`.",
            typescript: "The TypeScript number call also discards its result. Changing the shared object updates `state.value`.",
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
      "Numbers are copied. Object fields are shared. Go uses `int` and `*int`. Rust uses `i32` and `&mut i32`, with exclusive access for changes.",
  },
  differences: {
    go: {
      summary: "Go pointers are written as addresses. A pointer can be `nil`. Go's garbage collector frees unused memory.",
      points: [
        "`&value` takes an address. `*pointer` follows it to the value. A pointer defaults to `nil`, which points nowhere.",
        "Go has no pointer arithmetic. You cannot add to an address to walk memory. Pointers help with changes, missing values, and avoiding large copies.",
        "A pointer receiver lets a method change its value. A value receiver gets a copy.",
        "Go's garbage collector tracks pointers. You do not free the pointed-to value yourself.",
      ],
    },
    rust: {
      summary: "A Rust reference borrows a value without taking ownership. It cannot be null, and the compiler checks its use.",
      points: [
        "`&T` borrows without allowing changes. `&mut T` allows changes and must be exclusive. Conflicting shared and mutable borrows cannot overlap.",
        "Mark the name `mut` before you take `&mut`.",
        "A reference is valid only for its lifetime. There are no null references.",
        "`Box<T>` stores a value on the heap. `Rc<T>` and `Arc<T>` share ownership between parts of the program.",
      ],
    },
    caveat:
      "Object references, Go pointers, and Rust references differ. Go pointers can be `nil`. Rust references cannot be null, and the compiler checks borrow conflicts.",
  },
  takeaways: [
    "A TypeScript number is copied. An object property is shared.",
    "Go uses `&` to pass an address and `*` to read or write through it.",
    "Rust uses `&mut` when a function may change a value. The borrow checker prevents conflicting references.",
    "Mark a Rust name `mut` before taking a mutable reference to it.",
    "Use the least access you need: a copy, a shared reference, then a mutable reference.",
  ],
  exercise: {
    task: "Write an increment function that changes a counter through a Go pointer or Rust reference. Write another that takes a copy and leaves the caller unchanged.",
    requirements: [
      "TypeScript: show a copied number and a change to an object property.",
      "Go: use an `int` value and an `*int` pointer. Print before and after each call.",
      "Rust: use an `i32` copy and a `&mut i32`. Mark the name `mut`.",
      "Print two lines. Show that the copy stayed unchanged and the shared value changed.",
      "Explain which code may change the value at each call.",
    ],
    hint: "Go's `bumpPtr(&count)` passes the address. Rust's `bump_ref(&mut count)` gets exclusive access. In TypeScript, put the number in an object to share a change.",
  },
  quiz: [
    {
      question: "When does a TypeScript number argument change the caller's variable?",
      options: [
        "Whenever the function assigns a new value to the parameter",
        "Only when the function returns the new value and the caller uses it",
        "Always, because all arguments are shared",
      ],
      correctIndex: 1,
      explanation:
        "The function gets a copy. Assigning to the parameter changes only that copy. Return the new value if the caller should use it.",
    },
    {
      question: "What does `&count` mean in Go?",
      options: [
        "A copy of `count`",
        "The address of `count`",
        "A test for `nil`",
      ],
      correctIndex: 1,
      explanation:
        "`&count` takes the address of `count`. The address is a pointer. Use `*pointer` to read or write the value at that address.",
    },
    {
      question: "Which Rust parameter lets the function change the caller's value?",
      options: ["`value: i32`", "`value: &i32`", "`value: &mut i32`"],
      correctIndex: 2,
      explanation:
        "`&mut i32` is a mutable reference. It can change the value, and no other reference may change it at the same time. The caller's name must also be `mut`.",
    },
  ],
};
