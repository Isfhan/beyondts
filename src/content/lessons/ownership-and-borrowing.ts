import type { Lesson } from "./types";

export const ownershipAndBorrowing: Lesson = {
  slug: "ownership-and-borrowing",
  number: 18,
  title: "Ownership and borrowing",
  description:
    "The rule that changes how you design Rust APIs, shown next to Go's copies and TypeScript's garbage collection.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "language-differences",
  learn: [
    "What ownership means and when a value moves",
    "Why &str and &String are different",
    "How Go and TypeScript avoid these rules, and what they trade for it",
  ],
  typescript: {
    intro:
      "You pass a string into a function without worrying about its lifetime. JavaScript strings are immutable values, and the garbage collector keeps the underlying memory alive while anything can still reach it.",
    points: [
      "A TypeScript string is a primitive value. Passing it to a function is cheap from your perspective, and the original variable remains usable.",
      "There is no way to “move” a string in a way that invalidates the caller's variable.",
      "Memory stays alive until the garbage collector can prove it is unreachable. You do not choose when the collection happens.",
      "Because there is no ownership, a function can keep a reference to its argument indefinitely. That is convenient, but the lifetime analysis happens at runtime.",
    ],
  },
  comparison: {
    problem:
      "Turn a username into an uppercase shout, then print both the shout and the original username. The Rust version must make its borrowing decisions explicit without cloning the text.",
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
            note: "Declares the executable package.",
            typescript: "TypeScript needs no package declaration.",
          },
          {
            from: 3,
            to: 6,
            note: "Imports formatting and string helpers. Go rejects unused imports.",
            typescript: "`console.log` and `toUpperCase` are available without imports.",
          },
          {
            from: 8,
            to: 10,
            note: "`shout` takes a string by value, uppercases it into a new string, and appends a mark. Go strings are immutable, so this allocates.",
            typescript: "A function takes a string and returns a template string. Strings are immutable and garbage-collected.",
          },
          {
            from: 12,
            to: 18,
            note: "`main` creates a string, passes it to `shout`, and still uses the original afterward. The string header is copied; the bytes are shared but immutable.",
            typescript: "The original string remains usable because there is no ownership transfer; the GC keeps referenced memory alive.",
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
            note: "Taking `&str` borrows text without taking ownership and returns a new owned String. If this took `String` by value, the caller would lose access.",
            typescript: "There is no borrow marker or ownership transfer. The function receives the string value and returns a new string.",
          },
          {
            from: 5,
            to: 11,
            note: "`String::from` creates an owner. `shout(&name)` lends it to the function. Both `loud` and `name` can be printed because the borrow ended.",
            typescript: "The same code works without `&` because memory is managed by the garbage collector.",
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
      "The Rust example borrows name with &name. If shout took a String by value instead, the call would move the String into the function, and the final println would not compile. The &str parameter is a deliberate API choice: read-only access without taking ownership.",
  },
  differences: {
    go: {
      summary: "Go copies small values and lets the garbage collector handle lifetimes.",
      points: [
        "A string is a small header containing a pointer to bytes and a length. Passing it to a function copies the header, not the bytes.",
        "Strings are immutable. strings.ToUpper allocates a new string rather than editing the original buffer.",
        "There is no ownership checker. Both the caller and the function can keep the string alive; the garbage collector frees it later.",
        "Slices are different: copying a slice copies its header, but the backing array is shared. A function can modify elements the caller can see.",
        "Go's simplicity here is real, but it moves memory reasoning from compile time to runtime and to your team's discipline.",
      ],
    },
    rust: {
      summary: "Rust tracks ownership and loans at compile time instead of using a collector.",
      points: [
        "String owns a heap buffer. When its owner goes out of scope, the buffer is freed exactly once.",
        "Assigning a String to another variable moves it by default: let other = name; invalidates name. Copying the contents requires clone().",
        "&name creates a borrow. A function taking &str can read the text but cannot drop or take ownership of it.",
        "Deref coercion lets you pass &String where &str is expected, which is why shout(&name) works.",
        "Ownership is not the same as immutability. String can be mutated when you have a mutable binding or a mutable borrow.",
        "Lifetimes are the compiler's way of relating borrows. Most function signatures elide them; a returned reference tied to an input needs an annotation, as in the next lesson's Option example.",
      ],
    },
    caveat:
      "This example does not show a use-after-free being prevented, because the code never tries to use a moved value. The real lesson is in the API shape: Rust makes you choose between borrowing, moving and cloning. TypeScript and Go make that choice invisible most of the time. Invisible is not careless; it is just a different place to pay the cost.",
  },
  takeaways: [
    "Every Rust value has one owner. Moving transfers ownership; borrowing lends access without transferring it.",
    "Prefer &str for read-only string parameters. Use String when the function needs to own or return new text.",
    "Cloning is allowed, but it is explicit because it allocates. Do not clone just to silence the borrow checker before understanding the error.",
    "Go strings are immutable headers with shared bytes. Copying a string variable does not copy its contents.",
    "TypeScript and Go use garbage collection; Rust uses compile-time ownership. None of these is free, and each makes different code easy to write.",
  ],
  exercise: {
    task: "Write a word_count function that counts the words in a string. In Rust, the caller must be able to print the original string after the call.",
    requirements: [
      "Split on whitespace and return the number of words.",
      "Use a &str parameter in Rust, not String.",
      "Use a string parameter in TypeScript and Go.",
      "Print the count and the original text for the input “the path is open”.",
      "Add one sentence in your notes explaining why the Rust caller can still use the string.",
    ],
    hint: "In Rust, name.chars? Use split_whitespace().count(). The signature can be fn word_count(text: &str) -> usize. Because the function only borrows text, ownership stays with the caller. In Go, strings.Fields is the equivalent split helper.",
  },
  quiz: [
    {
      question: "What happens after `let other = name;` when `name` is a Rust `String`?",
      options: [
        "Both variables point to the same `String` and either can be used",
        "The `String` is copied automatically",
        "Ownership moves to `other`, and using `name` afterwards is a compile error",
      ],
      correctIndex: 2,
      explanation:
        "String does not implement Copy because it owns heap memory. Assignment moves ownership. Use clone() for an explicit deep copy or borrow with &name to keep the original usable.",
    },
    {
      question: "Which Rust parameter type is usually best for read-only text?",
      options: ["`String`", "`&str`", "`Box<str>`"],
      correctIndex: 1,
      explanation:
        "`&str` accepts both string literals and borrowed Strings through deref coercion, and it does not take ownership. Use `String` when the function must own or store the text.",
    },
    {
      question: "How does Go keep a string alive after the function that created it returns?",
      options: [
        "The programmer manually frees it",
        "The garbage collector tracks reachability",
        "Every string is copied into a global pool",
      ],
      correctIndex: 1,
      explanation:
        "Go uses a garbage collector. As long as a reference to the string's bytes is reachable, the collector keeps the backing memory alive. Rust instead uses ownership and drop at compile-time-determined points.",
    },
  ],
};
