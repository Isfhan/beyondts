import type { Lesson } from "./types";

export const ownershipAndBorrowing: Lesson = {
  slug: "ownership-and-borrowing",
  number: 18,
  title: "Ownership and borrowing",
  description:
    "Learn who owns a Rust value and when it moves. Compare this with Go copies and TypeScript's garbage collector.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "What ownership means and when a Rust value moves to a new owner",
    "Why `&str` and `&String` differ",
    "What Go and TypeScript do instead, and what they give up",
  ],
  typescript: {
    intro:
      "You can pass a string without tracking its lifetime. JavaScript strings cannot change. The garbage collector frees memory only when nothing can reach it.",
    points: [
      "A TypeScript string is a simple value. Passing it is cheap for you, and the original name stays usable.",
      "Passing a string never makes the caller's name unusable.",
      "Memory stays alive until the garbage collector finds nothing can reach it. You do not choose when cleanup happens.",
      "There is no ownership rule. A function can keep its argument for as long as it needs. The runtime tracks how long the value lives.",
    ],
  },
  comparison: {
    problem:
      "Turn a username into an uppercase word with `!`. Print both the new text and the original name. The Rust function must borrow the name without copying its text.",
    code: {
      typescript: {
        filename: "shout.ts",
        code: `function shout(name: string): string {
  return \`\${name.toUpperCase()}!\`;
}

const name = "ada";
const loud = shout(name);

console.log(loud);
console.log(name);`,
        output: `ADA!
ada`,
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
            to: 6,
            note: "Import `fmt` for printing and `strings` for `ToUpper`. Go rejects unused imports.",
            typescript: "`console.log` and `toUpperCase` need no import.",
          },
          {
            from: 8,
            to: 10,
            note: "`shout` takes a string and returns a new uppercase string with `!`. Go strings cannot change, so the result needs new memory.",
            typescript: "TypeScript also returns a new string from a template. Strings cannot change, and the garbage collector frees unreachable memory.",
          },
          {
            from: 12,
            to: 18,
            note: "`main` creates `name`, calls `shout`, and prints both values. Passing it copies a header with a pointer and length. The bytes are shared and cannot change.",
            typescript: "The original string stays usable. The garbage collector keeps memory alive while something can reach it.",
          },
        ],
        code: `package main

import (
    "fmt"
    "strings"
)

func shout(name string) string {
    return strings.ToUpper(name) + "!"
}

func main() {
    name := "ada"
    loud := shout(name)

    fmt.Println(loud)
    fmt.Println(name)
}`,
        output: `ADA!
ada`,
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`shout` takes `&str` and returns a new `String`. The caller owns the result. Taking `String` by value would move it, so `main` could not use `name` later.",
            typescript: "TypeScript needs no `&` here. The caller keeps the original string, and the function returns a new one.",
          },
          {
            from: 5,
            to: 11,
            note: "`String::from` creates the `String` that `main` owns. `shout(&name)` borrows it. The borrow ends after the call, so both `loud` and `name` can be printed.",
            typescript: "TypeScript needs no `&` here. The garbage collector manages the memory.",
          },
        ],
        code: `fn shout(name: &str) -> String {
    format!("{}!", name.to_uppercase())
}

fn main() {
    let name = String::from("ada");
    let loud = shout(&name);

    println!("{loud}");
    println!("{name}");
}`,
        output: `ADA!
ada`,
      },
    },
    note:
      "Rust borrows `name` with `&name`. If `shout` took ownership, `main` could not print `name` later. Use `&str` when a function only reads the text.",
  },
  differences: {
    go: {
      summary: "Go copies small values. Its garbage collector decides how long their memory stays alive.",
      points: [
        "A Go string is a small header with a pointer and length. Passing it copies the header, not the bytes.",
        "Strings cannot change. `strings.ToUpper` allocates a new string instead of editing the original bytes.",
        "Go has no ownership checker. Both caller and function can keep the string alive. The garbage collector frees it later.",
        "Copying a slice copies its header. The array behind it is shared, so a function can change items the caller sees.",
        "Go keeps this simple. You handle memory at runtime and through team habits.",
      ],
    },
    rust: {
      summary: "Rust checks ownership and borrowing while you write. It does not use a garbage collector.",
      points: [
        "A `String` owns heap memory. When its owner leaves scope, Rust frees that memory once.",
        "Assigning a `String` moves it. After `let other = name;`, you cannot use `name`. Use `clone()` to copy the contents.",
        "`&name` borrows the value. A function taking `&str` can read the text but cannot free it or take ownership.",
        "Rust often converts `&String` to `&str` automatically. This is why `shout(&name)` works.",
        "Ownership and mutability are separate. A `String` can change if its name is `mut` or you have `&mut` access.",
        "A lifetime links a borrow to its source. Many function types hide it. The next lesson's `Option` example names it because two inputs could be the source.",
      ],
    },
    caveat:
      "This example does not try to use a moved value. Rust still makes you choose: borrow, move, or clone. TypeScript and Go usually hide that choice.",
  },
  takeaways: [
    "Every Rust value has one owner. Moving gives ownership to a new name. Borrowing gives access without transferring ownership.",
    "Use `&str` for a string parameter you only read. Use `String` when the function must keep or return the text.",
    "Use `clone()` when you need a copy. Do not add it just to silence the borrow checker before you understand the error.",
    "A Go string is a header with a pointer and length. Copying the variable does not copy the bytes.",
    "TypeScript and Go use garbage collectors. Rust checks ownership while you write. Each approach has different costs.",
  ],
  exercise: {
    task: "Write `word_count` to count words in a string. In Rust, the caller must still be able to print the original string after the call.",
    requirements: [
      "Split on whitespace and return the word count.",
      "In Rust, take `&str`, not `String`. This borrows the text without taking ownership.",
      "Use a string parameter in TypeScript and Go.",
      "For “the path is open”, print the count and the original text.",
      "Add one sentence explaining why the Rust caller can still use the string.",
    ],
    hint: "In Rust, use `split_whitespace().count()`. The type can be `fn word_count(text: &str) -> usize`. The caller keeps the text. In Go, use `strings.Fields`.",
  },
  quiz: [
    {
      question: "What happens to `name` after `let other = name;` when `name` is a Rust `String`?",
      options: [
        "Both names can use the same `String`",
        "The `String` copies itself",
        "`other` becomes the owner. Using `name` afterward is a compile-time error",
      ],
      correctIndex: 2,
      explanation:
        "`String` owns heap memory and does not implement `Copy`. Assignment moves ownership. Use `clone()` for a copy or `&name` to borrow the value.",
    },
    {
      question: "Which Rust parameter type is usually best for text you only read?",
      options: [
        "`String`, which the function keeps",
        "`&str`, which borrows the text",
        "`Box<str>`, which stores the text on the heap",
      ],
      correctIndex: 1,
      explanation:
        "`&str` accepts string literals and borrowed `String` values. Rust can convert `&String` to `&str`. Use `String` when the function must keep the text.",
    },
    {
      question: "How does Go keep a string alive after its function returns?",
      options: [
        "The programmer frees it by hand",
        "The garbage collector tracks anything that can still reach it",
        "Every string is copied into one shared pool",
      ],
      correctIndex: 1,
      explanation:
        "Go's garbage collector keeps the bytes alive while something can reach them. Rust uses ownership and frees the value at a point known while you write.",
    },
  ],
};
