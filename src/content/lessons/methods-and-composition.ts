import type { Lesson } from "./types";

export const methodsAndComposition: Lesson = {
  slug: "methods-and-composition",
  number: 11,
  title: "Methods and composition",
  description:
    "Methods that belong to a value, Rust `impl` blocks, and behavior built by holding a smaller part inside a bigger one.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "intermediate-concepts",
  learn: [
    "How a Go method attaches behavior to a named type",
    "Why Rust keeps data in a struct and behavior in an `impl` block",
    "When the value a Go method belongs to should be a pointer, and when a copy is enough",
  ],
  typescript: {
    intro:
      "TypeScript uses a class when data and behavior belong together. A class can promise a set of methods, extend another class, or hold smaller objects as fields. Holding a smaller part is often the better default. A `Counter` can hold a `Label` without extending `Label`.",
    points: [
      "Methods live on the class and receive `this`. A `private` member is checked while you write, and that check is gone when the program runs.",
      "Writing `constructor(private text: string)` is a short way to save that parameter on a field.",
      "Holding a smaller part means one object keeps another and hands work to it.",
      "Extending a class is optional. It is one way to share behavior, and holding a smaller object is another.",
    ],
  },
  comparison: {
    problem:
      "Build a counter with a label. The label formats itself. The counter holds a label, adds twice, and prints a summary. The example is small so you can see how the methods work.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 6,
            note: "These lines bring in `fmt` to print, and `strconv` to turn the count into text.",
            typescript: "Printing, and turning a number into text, are already built in.",
          },
          {
            from: 8,
            to: 10,
            note: "`Label` is a struct, a named group of fields. It holds data, but no methods yet. Go keeps the data and the methods in separate places.",
            typescript: "In TypeScript, a class puts the fields and the methods in one declaration.",
          },
          {
            from: 12,
            to: 14,
            note: "`Format` is a method because it names a receiver, the value the method belongs to: `l Label`. This receiver gets a copy, so it cannot change the original.",
            typescript: "In TypeScript, `format()` is written inside the class and reads `this.text`.",
          },
          {
            from: 16,
            to: 19,
            note: "`Counter` includes a `Label` by writing the type with no field name. That is called embedding. `Label`'s methods then show up on `Counter` too. Go calls that promotion.",
            typescript: "In TypeScript, `Counter` holds a `Label` field and calls `this.label.format()`.",
          },
          {
            from: 21,
            to: 23,
            note: "`Add` uses a pointer receiver, so the method gets a pointer and can change `Count`. You can still call it on a plain `Counter`. Go takes the address on its own.",
            typescript: "In TypeScript, `add()` changes `this.count`. There is no choice between a copy and a pointer.",
          },
          {
            from: 25,
            to: 28,
            note: "`Summary` uses a value receiver, a copy of the counter, because it only reads. `c.Format()` comes from the `Label` included inside `Counter`, so you can call it on the counter.",
            typescript: "In TypeScript, `summary()` reads the private field and asks the label to format the text.",
          },
          {
            from: 30,
            to: 33,
            note: "`main` is where the program starts. It builds the label inside the counter, and the counter, by naming each field. `Count` is already 0 if you do not set it.",
            typescript: "In TypeScript, `new Counter(label)` runs the constructor, the function that sets up the object, and sets the count.",
          },
          {
            from: 34,
            to: 37,
            note: "Two calls change the counter, then the summary is printed. The last `}` ends `main`.",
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
            note: "`Label` keeps its own `String`. The struct holds the data. The methods are added later, in a separate place.",
            typescript: "In TypeScript, the class and its fields are one declaration.",
          },
          {
            from: 5,
            to: 9,
            note: "An `impl` block adds methods to `Label`. `&self` looks at the value without taking it, and this method cannot change it. `format!` returns a new `String`.",
            typescript: "In TypeScript, the `format` method lives inside the class and reads `this.text`.",
          },
          {
            from: 11,
            to: 14,
            note: "`Counter` holds a `Label` as a field. That is composition: the counter contains a label and uses it. It does not extend a parent type.",
            typescript: "In TypeScript, `Counter` holds a `Label` field in the same way.",
          },
          {
            from: 16,
            to: 19,
            note: "The first `impl Counter` block defines `new`, the function that builds a counter. `Self` is another name for `Counter`. `{ label, count: 0 }` fills both fields, and `label` is short for `label: label`.",
            typescript: "In TypeScript, `new Counter(label)` builds the object and sets its fields.",
          },
          {
            from: 21,
            to: 23,
            note: "`add` takes `&mut self` because it changes `count`. That looks at the value and is allowed to change it. The compiler rejects the call if the name cannot change.",
            typescript: "In TypeScript, `add()` changes `this.count`. JavaScript applies that change while the program runs.",
          },
          {
            from: 25,
            to: 30,
            note: "`summary` takes `&self` because it only reads. It asks the label it holds to format the text, copies the count, and returns a new `String`. The closing `}` ends the `impl` block.",
            typescript: "In TypeScript, `summary()` reads the field and returns a template literal, text written with backticks.",
          },
          {
            from: 32,
            to: 39,
            note: "`main` is where the program starts. It creates a counter that can change, adds twice, and prints the summary. The last `}` ends `main`.",
            typescript: "In TypeScript, the same three statements run at the top of the file.",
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
      "All three print `[go] 2`. They build the counter out of a label in different ways. TypeScript puts a Label object inside a class. Go includes the Label type, and its methods show up on the counter. Rust stores a Label field and calls it through `self.label`. Go and Rust are not using class inheritance here.",
  },
  differences: {
    go: {
      summary:
        "Methods are written outside the type. The value they belong to can be a copy, or a pointer.",
      points: [
        "A method is a function with a value it belongs to. That value is written between `func` and the method name.",
        "A value written without `*` gets a copy. A pointer, written with `*`, can change the original and skips copying a large struct.",
        "You can put a type inside another with no field name. Go then lifts that type's fields and methods onto the outer type. That is not a subclass. The outer type can replace a lifted method with its own.",
        "You can write methods for any named type in the same package, not only for structs.",
      ],
    },
    rust: {
      summary:
        "A struct holds the data. An `impl` block holds the behavior. When a method only looks at a value, you write that out.",
      points: [
        "Methods live in `impl Type` blocks. You can write more than one `impl` block. People often split them by trait, a named set of shared behavior.",
        "`&self` looks at the value and cannot change it. `&mut self` looks at the value and can change it. `self` takes the value for itself.",
        "A struct cannot extend a parent struct. Store one struct inside another. Use a trait, a named set of shared methods, when several types should share behavior.",
        "`Self` means the type the `impl` block is for. That keeps `new`, and the types a method returns, short to write.",
      ],
    },
    caveat:
      "Putting a Go type inside another with no field name can look like extending a parent, because the fields and methods are lifted up. The outer type is still its own type. Rust has no parent types to extend. A trait is a named set of shared behavior you choose to add. It does not pass a parent class's code down. TypeScript's `private` word is removed when the program runs, so other code can still reach the field. A JavaScript `#private` field stays private while the program runs.",
  },
  takeaways: [
    "Go attaches a method to the value it belongs to. Use a pointer when the method changes that value, or when the value is large.",
    "Rust splits data from behavior. A struct holds the state. An `impl` block holds the methods.",
    "Build a bigger type by holding a smaller part and handing work to it.",
    "When Go lifts fields and methods from a type you put inside another, that is still one value holding another. It is not a parent class.",
    "In Rust, use `&self` until a method really needs to change the value.",
  ],
  exercise: {
    task: "Build a labeled temperature in all three languages. The label formats itself. The temperature can add degrees and describe itself.",
    requirements: [
      "In TypeScript, use a class with a private value, and hold a `Label` inside it.",
      "In Go, use a struct that includes a `Label` with no extra field name. Use a pointer, written with `*`, on the method that changes the value.",
      "In Rust, use an `impl` block. Use `&self` for a method that only reads, and `&mut self` for the method that updates.",
      "Add 3 degrees twice, then print the label and the final value.",
      "In TypeScript, hold the label inside the temperature. Do not extend a parent class.",
    ],
    hint: "The label you hold inside can offer a `format` or `Format` method that returns `[outside]`. The temperature starts at 18. Two updates add 3 and 3, so the final line is `[outside] 24`.",
  },
  quiz: [
    {
      question: "Which Go form lets a method change the original value?",
      options: ["`func (c Counter)`", "`func (c *Counter)`", "`func (Counter) c`"],
      correctIndex: 1,
      explanation:
        "A pointer, `*Counter`, shares the original value, so changes to its fields are visible to the code that called the method. A value written without `*` gets a copy.",
    },
    {
      question: "Which Rust form should a method that only reads use?",
      options: ["`&self`", "`&mut self`", "`self`"],
      correctIndex: 0,
      explanation:
        "`&self` looks at the value and cannot change it, which is enough for reading. `&mut self` is for a method that changes the value.",
    },
    {
      question:
        "What do you get when Go puts a type inside another with no field name?",
      options: [
        "A subclass, so the outer type is a kind of the inner type",
        "Each method becomes its own interface, a named list of methods",
        "Fields and methods lifted onto the outer type, because it holds the smaller type",
      ],
      correctIndex: 2,
      explanation:
        "The inner type's fields and methods show up on the outer type. The outer type holds the smaller one. It does not become a kind of the inner type.",
    },
  ],
};
