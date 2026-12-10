import type { Lesson } from "./types";

export const methodsAndComposition: Lesson = {
  slug: "methods-and-composition",
  number: 11,
  title: "Methods and composition",
  description:
    "Methods that belong to values, Rust `impl` blocks, and how to build behavior from smaller parts.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "intermediate-concepts",
  learn: [
    "How a Go method attaches behavior to a named type",
    "Why Rust keeps data in a struct and behavior in an `impl` block",
    "When a Go method should use a pointer, and when a copy is enough",
  ],
  typescript: {
    intro:
      "TypeScript keeps data and methods in a class. A `Counter` can hold a `Label` without extending it. Holding smaller objects is often better.",
    points: [
      "Class methods receive `this`. TypeScript checks `private` while you write, but not when the code runs.",
      "The short form `constructor(private text: string)` saves the parameter on a field.",
      "Composition means one object holds another object and asks it to do work.",
      "A class can extend another class or hold a smaller object. Both can share behavior.",
    ],
  },
  comparison: {
    problem:
      "Build a counter that holds a label. The label formats itself. The counter adds twice and prints a summary.",
    code: {
      typescript: {
        filename: "counter.ts",
        code: `class Label {
  constructor(private text: string) {}

  format(): string {
    return \`[\${this.text}]\`;
  }
}

class Counter {
  private count = 0;

  constructor(private label: Label) {}

  add(): void {
    this.count += 1;
  }

  summary(): string {
    const label = this.label.format();
    return \`\${label} \${this.count}\`;
  }
}

const label = new Label("go");
const counter = new Counter(label);
counter.add();
counter.add();
console.log(counter.summary());`,
        output: "[go] 2",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "The `package main` line marks this file as a runnable program.",
            typescript: "TypeScript files do not need a package line.",
          },
          {
            from: 3,
            to: 6,
            note: "Import `fmt` to print and `strconv` to turn the count into text.",
            typescript: "TypeScript provides both features without imports.",
          },
          {
            from: 8,
            to: 10,
            note: "`Label` is a struct, so it groups fields. It holds data only. Go writes its methods outside the struct.",
            typescript: "A TypeScript class declares fields and methods together.",
          },
          {
            from: 12,
            to: 14,
            note: "`Format` names `l Label` as its receiver, so it belongs to `Label`. The receiver is a copy and cannot change the original.",
            typescript: "TypeScript puts `format()` in the class. It reads the object through `this.text`.",
          },
          {
            from: 16,
            to: 19,
            note: "`Counter` embeds `Label` by using its type without a field name. Go promotes the `Label` fields and methods to `Counter`.",
            typescript: "TypeScript stores a `Label` in a field. The counter calls `this.label.format()`.",
          },
          {
            from: 21,
            to: 23,
            note: "`Add` uses `*Counter`, so it can change `Count`. You can call it on a plain `Counter` because Go takes its address.",
            typescript: "TypeScript lets `add()` change `this.count`. It does not use a separate pointer receiver.",
          },
          {
            from: 25,
            to: 28,
            note: "`Summary` uses a value receiver because it only reads. `c.Format()` is a promoted method from the embedded `Label`.",
            typescript: "TypeScript reads the private count field and calls `this.label.format()`.",
          },
          {
            from: 30,
            to: 33,
            note: "`main` starts the program. It sets the `Label` field by name. `Count` starts at 0 without being set.",
            typescript: "In TypeScript, `new Counter(label)` runs the constructor and sets the count.",
          },
          {
            from: 34,
            to: 37,
            note: "Two calls change the counter, then `fmt.Println` prints the summary. The last `}` ends `main`.",
            typescript: "In TypeScript, the same two calls and one log produce the same output.",
          },
        ],
        code: `package main

import (
    "fmt"
    "strconv"
)

type Label struct {
    Text string
}

func (l Label) Format() string {
    return "[" + l.Text + "]"
}

type Counter struct {
    Label
    Count int
}

func (c *Counter) Add() {
    c.Count++
}

func (c Counter) Summary() string {
    count := strconv.Itoa(c.Count)
    return c.Format() + " " + count
}

func main() {
    counter := Counter{
        Label: Label{Text: "go"},
    }
    counter.Add()
    counter.Add()
    fmt.Println(counter.Summary())
}`,
        output: "[go] 2",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`Label` holds a `String`. The struct declares data only. Its methods appear later in an `impl` block.",
            typescript: "A TypeScript class declares its data and methods together.",
          },
          {
            from: 5,
            to: 9,
            note: "The `impl Label` block adds `format`. `&self` borrows the value without allowing changes. `format!` returns a new `String`.",
            typescript: "TypeScript puts `format` in the class. It reads `this.text`.",
          },
          {
            from: 11,
            to: 14,
            note: "`Counter` holds a `Label` field and uses it. This is composition, not inheritance from a parent type.",
            typescript: "TypeScript also stores a `Label` in a `Counter` field.",
          },
          {
            from: 16,
            to: 19,
            note: "The first `impl Counter` block defines `new`. `Self` means `Counter`. The `{ label, count: 0 }` shorthand sets both fields.",
            typescript: "In TypeScript, `new Counter(label)` builds the object and sets its fields.",
          },
          {
            from: 21,
            to: 23,
            note: "`add` uses `&mut self` because it changes `count`. The binding must also be mutable, or the compiler rejects the call.",
            typescript: "TypeScript lets `add()` change `this.count` when the program runs.",
          },
          {
            from: 25,
            to: 30,
            note: "`summary` uses `&self` because it only reads. It formats the label and count into a new `String`. The closing `}` ends `impl Counter`.",
            typescript: "TypeScript reads the fields and returns text from a template literal.",
          },
          {
            from: 32,
            to: 39,
            note: "`main` starts the program. It creates a mutable counter, adds twice, and prints the summary.",
            typescript: "TypeScript runs the same three statements at the top level.",
          },
        ],
        code: `struct Label {
    text: String,
}

impl Label {
    fn format(&self) -> String {
        format!("[{}]", self.text)
    }
}

struct Counter {
    label: Label,
    count: u32,
}

impl Counter {
    fn new(label: Label) -> Self {
        Self { label, count: 0 }
    }

    fn add(&mut self) {
        self.count += 1;
    }

    fn summary(&self) -> String {
        let label = self.label.format();
        let count = self.count;
        format!("{} {}", label, count)
    }
}

fn main() {
    let mut counter = Counter::new(Label {
        text: String::from("go"),
    });
    counter.add();
    counter.add();
    println!("{}", counter.summary());
}`,
        output: "[go] 2",
      },
    },
    note:
      "All three print `[go] 2`. TypeScript and Rust hold a `Label`. Go embeds it and promotes its methods. Rust calls `self.label.format()`. None uses inheritance.",
  },
  differences: {
    go: {
      summary:
        "Go writes methods outside the type. The receiver can be a copy or a pointer.",
      points: [
        "A method is a function with a receiver. Write the receiver between `func` and the method name.",
        "A receiver without `*` gets a copy. A `*` receiver can change the original and avoids copying a large struct.",
        "Embedding lifts a type's fields and methods to the outer type. It does not create a subclass. The outer type can override a promoted method.",
        "You can add methods to any named type in the same package, not just structs.",
      ],
    },
    rust: {
      summary:
        "A struct holds data. An `impl` block holds methods. The method signature states whether it can change the value.",
      points: [
        "Methods live in `impl Type` blocks. A type can have several blocks, often split by trait, a set of shared methods.",
        "`&self` borrows without changing the value. `&mut self` can change it. `self` takes ownership of the value.",
        "A struct cannot extend a parent struct. Store one struct inside another. Use a trait when several types need shared methods.",
        "`Self` means the current `impl` type. It keeps `new` and return types short.",
      ],
    },
    caveat:
      "Go embedding is not a subclass. Rust traits add methods, not parent code. TypeScript's `private` is removed at runtime; JavaScript `#private` is not.",
  },
  takeaways: [
    "Use a Go pointer receiver to change a value or avoid copying a large struct.",
    "Rust keeps data in a struct and methods in an `impl` block.",
    "Build a larger type by holding a smaller part and asking it to do work.",
    "Go's embedded fields and methods do not create a parent class.",
    "In Rust, start with `&self`. Use `&mut self` only when the method must change the value.",
  ],
  exercise: {
    task: "Build a labeled temperature in all three languages. The label formats itself. The temperature can add degrees and describe itself.",
    requirements: [
      "TypeScript: use a class with a private value and a `Label` field.",
      "Go: embed `Label` without a field name. Use a `*` receiver on the method that changes the value.",
      "Rust: use an `impl` block. Use `&self` to read and `&mut self` to update.",
      "Add 3 degrees twice, then print the label and final value.",
      "TypeScript: hold the label in a field. Do not extend a parent class.",
    ],
    hint: "The label's `format` or `Format` method returns `[outside]`. Start at 18. Add 3 twice to get `[outside] 24`.",
  },
  quiz: [
    {
      question: "Which Go receiver lets a method change the original value?",
      options: ["`func (c Counter)`", "`func (c *Counter)`", "`func (Counter) c`"],
      correctIndex: 1,
      explanation:
        "`*Counter` points to the original, so field changes are visible to the caller. A receiver without `*` gets a copy.",
    },
    {
      question: "Which Rust receiver should a read-only method use?",
      options: ["`&self`", "`&mut self`", "`self`"],
      correctIndex: 0,
      explanation:
        "`&self` can read the value but cannot change it. Use `&mut self` when the method must change the value.",
    },
    {
      question:
        "What happens when Go embeds a type without a field name?",
      options: [
        "Go creates a subclass of the inner type",
        "Each method becomes an interface",
        "Go lifts the fields and methods to the outer type",
      ],
      correctIndex: 2,
      explanation:
        "The outer type holds the inner type and gains its fields and methods. It does not become a kind of the inner type.",
    },
  ],
};
