import type { Lesson } from "./types";

export const methodsAndComposition: Lesson = {
  slug: "methods-and-composition",
  number: 11,
  title: "Methods and composition",
  description:
    "No class hierarchy: receiver methods, impl blocks and behavior built from smaller parts.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "intermediate-concepts",
  learn: [
    "How Go methods attach behavior to a named type",
    "Why Rust separates data in structs from behavior in impl blocks",
    "When to use a pointer receiver instead of a value receiver",
  ],
  typescript: {
    intro:
      "TypeScript uses classes when state and behavior belong together. A class can implement an interface, extend another class or hold smaller objects as fields. Composition is often the better default: a Counter can own a Label without inheriting from it.",
    points: [
      "Methods live on the class and receive `this`; private members are checked at compile time only.",
      "Constructor parameter properties are shorthand for assigning parameters to fields.",
      "Composition means one object holds another and delegates work to it.",
      "Inheritance is optional; extending a class is not the only way to share behavior.",
    ],
  },
  comparison: {
    problem:
      "Build a counter with a label. The label formats itself, and the counter owns a label, adds twice and prints a summary. The example is small so the method mechanics stay visible.",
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
            note: "Declares an executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 6,
            note: "Imports `fmt` for output and `strconv` to turn the count into text.",
            typescript: "String conversion and logging are built in.",
          },
          {
            from: 8,
            to: 10,
            note: "`Label` is a named struct. It holds data but no methods yet; Go keeps data and behavior separate.",
            typescript: "A class declaration contains fields and methods together.",
          },
          {
            from: 12,
            to: 14,
            note: "`Format` is a method because it declares a receiver, `l Label`. A value receiver gets a copy and cannot mutate the original.",
            typescript: "`format()` uses `this.text` and is declared inside the class.",
          },
          {
            from: 16,
            to: 19,
            note: "`Counter` embeds `Label` by naming the type without a field name. The embedded methods are promoted to `Counter`.",
            typescript: "The Counter holds a `Label` field and calls `this.label.format()`.",
          },
          {
            from: 21,
            to: 23,
            note: "`Add` uses a pointer receiver, so it can mutate `Count`. Calling it on a `Counter` value still works because Go takes the address automatically.",
            typescript: "`add()` mutates `this.count`; there is no receiver choice.",
          },
          {
            from: 25,
            to: 28,
            note: "`Summary` uses a value receiver because it only reads. `c.Format()` is promoted from the embedded label.",
            typescript: "`summary()` reads the private field and delegates formatting to the label.",
          },
          {
            from: 30,
            to: 33,
            note: "`main` builds the embedded label and counter with keyed fields. The zero value of `Count` is already 0.",
            typescript: "`new Counter(label)` runs the constructor and initializes the count.",
          },
          {
            from: 34,
            to: 37,
            note: "Two calls mutate the counter, then the summary is printed. The final brace ends `main`.",
            typescript: "The same two calls and one log produce the same output.",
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
            note: "`Label` owns a `String`. Data lives in the struct; methods are added separately.",
            typescript: "The class and its fields are one declaration.",
          },
          {
            from: 5,
            to: 9,
            note: "An `impl` block adds methods to `Label`. `&self` borrows the value immutably, and `format!` returns a new String.",
            typescript: "The `format` method lives inside the class and reads `this.text`.",
          },
          {
            from: 11,
            to: 14,
            note: "`Counter` composes a `Label` as a field. This is composition, not inheritance.",
            typescript: "The Counter holds a Label field in the same way.",
          },
          {
            from: 16,
            to: 19,
            note: "The first `impl Counter` block defines the constructor. `Self` is an alias for `Counter`, and field init shorthand fills both fields.",
            typescript: "`new Counter(label)` initializes the object.",
          },
          {
            from: 21,
            to: 23,
            note: "`add` takes `&mut self` because it changes `count`. The compiler rejects the call on an immutable binding.",
            typescript: "`add()` mutates `this.count`; mutability is checked at runtime by JavaScript.",
          },
          {
            from: 25,
            to: 30,
            note: "`summary` takes `&self` because it only reads. It delegates formatting to the composed label, copies the count and returns a new String. The closing brace ends the impl block.",
            typescript: "`summary()` reads the field and returns a template literal.",
          },
          {
            from: 32,
            to: 39,
            note: "`main` creates a mutable counter, adds twice and prints the summary. The final brace ends `main`.",
            typescript: "The same three statements run at the top level of the file.",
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
      "The three programs return `[go] 2`, but the composition is expressed differently. TypeScript nests a Label object inside a Counter class. Go embeds Label and promotes its methods. Rust stores a Label field and calls its methods through `self.label`. None of the Go or Rust examples uses inheritance.",
  },
  differences: {
    go: {
      summary: "Methods are declared outside the type and can use value or pointer receivers.",
      points: [
        "A method is a function with a receiver. The receiver appears between `func` and the method name.",
        "Value receivers copy the receiver. Pointer receivers can mutate it and avoid copying large structs.",
        "Embedding promotes fields and methods, but it is not subclassing. The outer type can override a promoted method.",
        "Methods can be defined for any named type in the same package, not just structs.",
      ],
    },
    rust: {
      summary: "Structs hold data; impl blocks hold behavior; borrowing is explicit.",
      points: [
        "Methods live in `impl Type` blocks. Multiple impl blocks are allowed and are often split by trait.",
        "`&self` borrows immutably, `&mut self` borrows mutably, and `self` takes ownership when appropriate.",
        "There is no inheritance. Compose structs as fields and use traits to share behavior.",
        "`Self` refers to the implementing type, which keeps constructors and return types concise.",
      ],
    },
    caveat:
      "Go embedding can look like inheritance because fields and methods are promoted, but the outer type is not a subtype of the embedded type. Rust has no inheritance at all; traits provide interfaces, not base-class implementation sharing. TypeScript's private keyword is erased at runtime, so it is not a security boundary; JavaScript's #private fields are closer to runtime privacy.",
  },
  takeaways: [
    "Go attaches methods with receivers; choose a pointer receiver when the method mutates or the value is large.",
    "Rust separates data from behavior: structs for state, impl blocks for methods.",
    "Composition means holding a smaller part and delegating to it, not extending a base class.",
    "Go embedding promotes behavior but is not inheritance.",
    "Use `&self` in Rust until a method genuinely needs mutation.",
  ],
  exercise: {
    task: "Build a labeled temperature in all three languages. The label formats itself, and the temperature can add degrees and describe itself.",
    requirements: [
      "TypeScript: use a class with a private value and compose a Label instance.",
      "Go: use a struct with an embedded Label and a pointer receiver for the mutation.",
      "Rust: use an impl block with `&self` for reads and `&mut self` for the update.",
      "Add 3 degrees twice, then print the label and final value.",
      "Do not use inheritance in TypeScript; use composition.",
    ],
    hint: "The composed label can expose a `format`/`Format` method that returns `[outside]`. The owned value starts at 18, and two updates add 3 and 3, so the final summary is `[outside] 24`.",
  },
  quiz: [
    {
      question: "Which Go receiver allows a method to mutate the value?",
      options: ["func (c Counter)", "func (c *Counter)", "func (Counter) c"],
      correctIndex: 1,
      explanation:
        "A pointer receiver, `*Counter`, shares the original value, so assignments to its fields are visible to the caller. A value receiver gets a copy.",
    },
    {
      question: "Which Rust receiver should a read-only method use?",
      options: ["&self", "&mut self", "self"],
      correctIndex: 0,
      explanation:
        "`&self` borrows immutably and is enough for reading. `&mut self` is only needed when the method changes the value.",
    },
    {
      question: "What does Go embedding actually provide?",
      options: [
        "Subclassing with an is-a relationship",
        "Automatic interface implementation for every method",
        "Field and method promotion through composition",
      ],
      correctIndex: 2,
      explanation:
        "Embedding promotes fields and methods to the outer type. It is composition, not inheritance, and it does not create a subtype relationship.",
    },
  ],
};
