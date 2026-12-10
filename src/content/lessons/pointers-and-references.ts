import type { Lesson } from "./types";

export const pointersAndReferences: Lesson = {
  slug: "pointers-and-references",
  number: 17,
  title: "Pointers and references",
  description:
    "What a function actually receives, when a copy happens, and why Go and Rust write that down.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "Why changing a simple TypeScript value, such as a number, inside a function does not change the caller's variable",
    "How Go uses `&` and `*` to share a value. `&` takes an address, and `*` follows it",
    "Why Rust needs `&mut`, a look that is allowed to change the value, and a name marked `mut`",
  ],
  typescript: {
    intro:
      "TypeScript copies a simple value, such as a number, when it passes it. It shares an object. There is no `&` to take an address, and no `*` to follow one. That is convenient. It also hides whether a function receives a copy or a shared object.",
    points: [
      "Numbers, strings, and booleans are copied when passed to a function.",
      "Objects, arrays, and functions are shared. Changing a property is visible to the caller.",
      "Pointing the parameter at a new value does not change the caller's variable.",
      "`structuredClone` makes a full copy, including nested values, when you do not want to share the object.",
    ],
  },
  comparison: {
    problem:
      "Increment a counter in three ways: through a copied value, through a Go pointer, an address that points at a value, and through a Rust mutable reference, a look that is allowed to change the value. Watch which change reaches the caller.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in `fmt` so the program can print.",
            typescript: "`console.log` is already built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`bump` receives an `int` as a copy, so `value++` changes only that copy. The function returns nothing.",
            typescript: "In TypeScript, `bump` also receives a copy of a primitive, a simple value such as a number, and it returns a new number.",
          },
          {
            from: 9,
            to: 11,
            note: "`bumpPtr` receives a pointer, the address of an `int`. `*value++` follows the pointer and changes the value, so the caller's number is updated.",
            typescript: "In TypeScript, the object property is shared, so `state.value += 1` is visible to the caller.",
          },
          {
            from: 13,
            to: 19,
            note: "`count` starts at 1. The copy call leaves it unchanged. The pointer call receives `&count`, the address of `count`, and changes it. The last `}` ends `main`.",
            typescript: "In TypeScript, passing the number leaves `count` at 1. Passing the object changes `state.value` to 2.",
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
            note: "`bump` takes an `i32`, a whole number, as a copy. `mut` lets that local copy change. The new number is returned.",
            typescript: "In TypeScript, the copy of the number is changed inside the function and returned as a new number.",
          },
          {
            from: 6,
            to: 8,
            note: "`bump_ref` takes `&mut i32`. That looks at the number without taking it, and it is the only one allowed to change it. `*value` follows the pointer and updates the caller's number.",
            typescript: "In TypeScript, a shared object property is the closest match. There is no borrow checker, a check that stops two conflicting looks at the same value.",
          },
          {
            from: 10,
            to: 16,
            note: "`count` must be `mut`, so the name can change, before something can change it through `&mut`. The copy call's result is thrown away. Then the reference call changes `count` from 1 to 2. The closing `}` ends `main`.",
            typescript: "In TypeScript, the number call's result is thrown away. Changing the object updates the shared state.",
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
      "TypeScript does not show a pointer, but the split is the same. A plain number is copied. An object's field is shared. Go writes that split as `int` versus `*int`. Rust writes it as `i32` versus `&mut i32`, and only one part of the program can change the value through that look at a time.",
  },
  differences: {
    go: {
      summary: "A pointer, an address that points at a value, is written out. It can be empty. The language cleans up unused memory for you.",
      points: [
        "`&value` takes an address, and `*pointer` follows that address to the value. The default for a pointer is `nil`, which points at nothing.",
        "Go has no pointer arithmetic, so you cannot add to an address to walk memory. Pointers are mainly for changing a value, for a value that might be missing, and for skipping a large copy.",
        "A pointer receiver lets a method change the value it belongs to. A value receiver gets a copy.",
        "The garbage collector, which cleans up unused memory for you, tracks pointers. Taking an address does not mean you free it yourself.",
      ],
    },
    rust: {
      summary: "A reference is a borrow, a look at a value without taking it. It cannot be empty, and the compiler checks it.",
      points: [
        "`&T` is a shared borrow, a look that cannot change the value. `&mut T` is a borrow that can change it, and only one such look is allowed. The two kinds cannot overlap in conflicting ways.",
        "A name must be declared `mut`, so it can change, before you can borrow it in a way that changes it.",
        "A reference is always valid for its lifetime, the span of code where that look is allowed. There is no null reference.",
        "`Box<T>` keeps a value in heap memory, memory that can outlive the function. `Rc<T>` and `Arc<T>` share ownership, who keeps the value, and you write that sharing down.",
      ],
    },
    caveat:
      "A TypeScript object reference, a Go pointer, and a Rust reference are three different ideas. A TypeScript reference is hidden, and the language cleans up unused memory for you. A Go pointer is an address you write down, and it can be `nil`. A Rust reference is a borrow, a look at the value without taking it. The compiler checks that those looks do not conflict, and the reference cannot be null. When you move between the languages, ask whether the function needs to change the value, only read it, or keep it.",
  },
  takeaways: [
    "A simple TypeScript value, such as a number, is copied. An object property is shared.",
    "Go uses `&` to pass an address and `*` to read or write through it.",
    "Rust uses `&mut` when the function may change the value. It checks that no conflicting borrow exists. A borrow is a look at the value without taking it.",
    "In Rust, the name must be marked `mut`, so it can change, before you can take a reference that changes the value.",
    "Prefer the smallest power you need: a copy, then a shared look, then a look that can change the value.",
  ],
  exercise: {
    task: "Write an increment function that updates a counter through a pointer, an address that points at a value, or a reference, a look at the value. Write a second function that receives a copy and leaves the caller unchanged.",
    requirements: [
      "TypeScript: show a copied number, and a change to an object property.",
      "Go: use an `int` value and an `*int` pointer. Print before and after each call.",
      "Rust: use an `i32` copy and a `&mut i32`. Mark the name `mut` so it can change.",
      "Print exactly two lines that show the copy stayed unchanged and the shared value changed.",
      "Explain who is allowed to change the value at each place you call the function.",
    ],
    hint: "In Go, `bumpPtr(&count)` passes the address. In Rust, `bump_ref(&mut count)` is the only look allowed to change the value. In TypeScript, wrapping the number in an object is what makes the change visible.",
  },
  quiz: [
    {
      question: "When does a simple TypeScript argument, such as a number, change the caller's variable?",
      options: [
        "Whenever the function points the parameter at a new value",
        "Only when the function returns the new value and the caller uses it",
        "Always, because every argument is shared",
      ],
      correctIndex: 1,
      explanation:
        "A simple value is passed as a copy. Pointing the parameter at a new value changes only that copy. Return the new value if the caller should use it.",
    },
    {
      question: "What does `&count` mean in Go?",
      options: [
        "A copy of `count`",
        "The address of `count`",
        "A true-or-false test for `nil`",
      ],
      correctIndex: 1,
      explanation:
        "`&` takes the address. That address is a pointer, an address that points at a value. Use `*pointer` to read or write the value at that address.",
    },
    {
      question: "Which Rust parameter lets the function change the caller's value?",
      options: ["`value: i32`", "`value: &i32`", "`value: &mut i32`"],
      correctIndex: 2,
      explanation:
        "`&mut i32` is a borrow that can change the value, and it is the only one allowed to do so. A borrow is a look at the value without taking it. The caller's name must also be declared `mut`.",
    },
  ],
};
