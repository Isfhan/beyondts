import type { Lesson } from "./types";

export const ownershipAndBorrowing: Lesson = {
  slug: "ownership-and-borrowing",
  number: 18,
  title: "Ownership and borrowing",
  description:
    "Who keeps a value in Rust, shown next to Go's copies and TypeScript's garbage collector, which cleans up unused memory for you.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "What ownership, who keeps the value, means, and when a value moves to a new owner",
    "Why `&str` and `&String` are different",
    "How Go and TypeScript skip these rules, and what that costs",
  ],
  typescript: {
    intro:
      "You pass a string into a function without worrying about how long it lives. A JavaScript string cannot change. The garbage collector, which cleans up unused memory for you, keeps that memory alive while anything can still reach it.",
    points: [
      "A TypeScript string is a simple value. Passing it to a function is cheap from your point of view, and the original variable stays usable.",
      "You cannot move a string in a way that makes the caller's variable unusable.",
      "Memory stays alive until the garbage collector can prove nothing can reach it. You do not choose when that cleanup happens.",
      "There is no ownership, who keeps the value. A function can keep a look at its argument for as long as it wants. That is convenient. The check for how long the value lives happens when the program runs.",
    ],
  },
  comparison: {
    problem:
      "Turn a username into an uppercase shout, then print both the shout and the original username. The Rust version must show its borrow, a look at the value without taking it, and it must not copy the text.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 6,
            note: "These lines bring in printing and string helpers. Go will not compile the file if an import is unused.",
            typescript: "`console.log` and `toUpperCase` are available with no import.",
          },
          {
            from: 8,
            to: 10,
            note: "`shout` takes a string value, builds a new uppercase string, and adds `!`. Go strings cannot change, so this has to ask for new memory for the result.",
            typescript: "In TypeScript, a function takes a string and returns a new string written with a template. Strings cannot change, and the garbage collector frees memory that nothing can reach.",
          },
          {
            from: 12,
            to: 18,
            note: "`main` is where the program starts. It creates a string, passes it to `shout`, and still uses the original afterward. Passing a string copies a small header, a pointer and a length. The bytes are shared, but they cannot change.",
            typescript: "In TypeScript, the original string stays usable. Nothing takes it away from the caller. The garbage collector keeps memory that something can still reach.",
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
            note: "`shout` takes `&str`, so it looks at the text without taking it, and returns a new `String` that the caller keeps. If it took `String` by value, the caller would lose access to it.",
            typescript: "In TypeScript, there is no `&` for a look-only use, and nothing takes the string away from the caller. The function receives the string and returns a new one.",
          },
          {
            from: 5,
            to: 11,
            note: "`String::from` creates a `String` that `main` keeps. `shout(&name)` lets the function look at it without taking it. Both `loud` and `name` can be printed because that look ended when `shout` returned.",
            typescript: "In TypeScript, the same code works without `&`. The garbage collector manages the memory.",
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
      "The Rust example looks at `name` with `&name`. If `shout` took the text and kept it, the last print would not be allowed, because `main` would no longer have the text. `&str` is a choice: read the text without taking it.",
  },
  differences: {
    go: {
      summary: "Go copies small values. The garbage collector, which cleans up unused memory for you, decides how long they live.",
      points: [
        "A string is a small header. It holds a pointer, an address that points at the bytes, and a length. Passing it to a function copies the header, not the bytes.",
        "A string cannot change. `strings.ToUpper` asks for memory for a new string. It does not edit the original bytes.",
        "There is no checker for who keeps the value. The caller and the function can both keep the string alive. The garbage collector frees it later.",
        "A slice, a view of a list, is different. Copying a slice copies its header, and the array behind it is shared. A function can change items the caller can see.",
        "Go stays simple here. You think about memory when the program runs, and through your team's habits.",
      ],
    },
    rust: {
      summary: "Rust tracks ownership, who keeps the value, and borrows, looks without taking the value, while you write. It does not use a garbage collector.",
      points: [
        "A `String` keeps its own heap memory, memory that can outlive the function. When the owner leaves scope, that memory is freed exactly once.",
        "Assigning a `String` to another variable moves it. `let other = name;` makes `name` unusable. Copying the contents requires `clone()`.",
        "`&name` creates a borrow, a look at the value without taking it. A function that takes `&str` can read the text. It cannot free the text or become the owner.",
        "An automatic step turns `&String` into `&str`. That is why you can pass `&String` where `&str` is expected, and why `shout(&name)` works.",
        "Ownership, who keeps the value, is separate from whether the value can change. A `String` can change when the name is marked `mut`, or when you have a borrow that is allowed to change it.",
        "A lifetime is a label that ties a borrow to the data it came from. Most function types hide that label. A returned look that is tied to an input needs the label written out, as in the next lesson's `Option` example.",
      ],
    },
    caveat:
      "This example does not show a use-after-free being stopped, because the code never tries to use a value that was moved. The lesson is in the shape of the function. Rust makes you choose among borrowing, looking without taking the value, moving it to a new owner, and cloning, which copies it. TypeScript and Go hide that choice most of the time. The cost is paid in a different place.",
  },
  takeaways: [
    "Every Rust value has one owner, the part of the program that keeps it. Moving hands that ownership over. Borrowing lends a look without handing the value over.",
    "Prefer `&str` for a string parameter you only read. Use `String` when the function needs to keep the text or return new text.",
    "Cloning is allowed, and you write it down because it asks for new memory. Do not call `clone` just to quiet the borrow checker before you understand the error. The borrow checker stops conflicting looks at the same value.",
    "A Go string is a header that cannot change, and the bytes are shared. Copying a string variable does not copy those bytes.",
    "TypeScript and Go use a garbage collector, which cleans up unused memory for you. Rust decides who keeps the value while you write. Each one has a cost, and each one makes different code easy to write.",
  ],
  exercise: {
    task: "Write a `word_count` function that counts the words in a string. In Rust, the caller must be able to print the original string after the call.",
    requirements: [
      "Split on whitespace and return the number of words.",
      "In Rust, use a `&str` parameter, so the function looks at the text without taking it. Do not take a `String`.",
      "Use a string parameter in TypeScript and Go.",
      "Print the count and the original text for the input “the path is open”.",
      "Add one sentence in your notes explaining why the Rust caller can still use the string.",
    ],
    hint: "In Rust, use `split_whitespace().count()`. The type can be `fn word_count(text: &str) -> usize`. The function only borrows `text`, so it looks at the value without taking it, and the caller still keeps it. In Go, `strings.Fields` is the helper that splits on whitespace.",
  },
  quiz: [
    {
      question: "What happens after `let other = name;` when `name` is a Rust `String`?",
      options: [
        "Both names point at the same `String`, and either can be used",
        "The `String` is copied on its own",
        "Ownership, who keeps the value, moves to `other`. Using `name` afterward is an error while you write",
      ],
      correctIndex: 2,
      explanation:
        "`String` does not implement `Copy` because it keeps heap memory, memory that can outlive the function. Assignment moves ownership. Use `clone()` for a full copy you write down, or borrow with `&name` to keep the original usable. A borrow is a look at the value without taking it.",
    },
    {
      question: "Which Rust parameter type is usually best for text you only read?",
      options: [
        "`String`, which the function keeps",
        "`&str`, which looks at the text without taking it",
        "`Box<str>`, a string kept in heap memory",
      ],
      correctIndex: 1,
      explanation:
        "`&str` accepts both a string written in the code and a borrowed `String`. An automatic step turns `&String` into `&str`. It does not take ownership, who keeps the value. Use `String` when the function must keep or store the text.",
    },
    {
      question: "How does Go keep a string alive after the function that created it returns?",
      options: [
        "The programmer frees it by hand",
        "The garbage collector, which cleans up unused memory for you, tracks what can still be reached",
        "Every string is copied into one shared pool",
      ],
      correctIndex: 1,
      explanation:
        "Go uses a garbage collector. As long as something can still reach the string's bytes, the collector keeps that memory alive. Rust uses ownership, who keeps the value, and frees the memory at a point decided while you write.",
    },
  ],
};
