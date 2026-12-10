import type { Lesson } from "./types";

export const whyGoAndRust: Lesson = {
  slug: "why-go-and-rust",
  number: 1,
  title: "Why learn Go and Rust?",
  description:
    "Go and Rust are two languages people use for servers and tools. See what each one offers if you already know TypeScript.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "getting-started",
  learn: [
    "What Go and Rust are built to do well",
    "How both differ from TypeScript when the program runs",
    "Which language is the easier next step, and why",
  ],
  typescript: {
    intro:
      "You already know how to describe data, write functions, and handle work that finishes later. Those skills still help. What changes is the set of rules around them.",
    points: [
      "TypeScript checks types while you write, then removes them. When the program runs, JavaScript sees ordinary values.",
      "JavaScript cleans up unused memory for you, so you rarely think about who keeps a value.",
      "A Node.js service runs inside a JavaScript program that is already installed. A Go or Rust service is usually its own program file.",
    ],
  },
  comparison: {
    problem:
      "Represent a user and generate a profile line. You have written this exact TypeScript a hundred times. The interesting part is what each language asks you to write out.",
    code: {
      typescript: {
        filename: "profile.ts",
        code: `type User = {
  name: string;
  years: number;
};

function describe(user: User): string {
  const years = user.years;
  return \`\${user.name}: \${years} years\`;
}

const user: User = {
  name: "Ada",
  years: 6,
};
console.log(describe(user));`,
        output: "Ada: 6 years",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "This line says the file is a program called `main`. Go wants that at the top, before anything else.",
            typescript: "TypeScript does not need this line. The file is already something you can run.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in `fmt`, the tool that prints text. If you bring something in and never use it, Go will not run the program.",
            typescript: "In TypeScript you can print with `console.log` without bringing anything in.",
          },
          {
            from: 5,
            to: 8,
            note: "A struct is a group of named fields that describe a user. A name that starts with a capital letter can be used from other files, and each field says what kind of value it holds.",
            typescript: "`type User = { ... }` describes the same group of fields. TypeScript checks it while you write. When the program runs, it is just a normal object.",
          },
          {
            from: 10,
            to: 16,
            note: "This function receives a whole user and gives back a sentence. `fmt.Sprintf` fills the blanks. It does the job of a template string.",
            typescript: "A TypeScript function can also take a user and return text. A template string usually does what `Sprintf` does here.",
          },
          {
            from: 18,
            to: 24,
            note: "The program starts at `main`. `:=` creates the user and works out the type from the value you wrote. Each field is filled in by name.",
            typescript: "A TypeScript file can run code at the top. It does not need `main` or `:=`. You write the object directly.",
          },
        ],
        code: `package main

import "fmt"

type User struct {
    Name  string
    Years int
}

func describe(user User) string {
    return fmt.Sprintf(
        "%s: %d years",
        user.Name,
        user.Years,
    )
}

func main() {
    user := User{
        Name:  "Ada",
        Years: 6,
    }
    fmt.Println(describe(user))
}`,
        output: "Ada: 6 years",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "This struct holds the user's data. `name` is text that this value keeps. `years` is a whole number that cannot be negative.",
            typescript: "`type User` describes the same fields. In TypeScript you do not say who keeps the text. The language cleans up unused memory for you.",
          },
          {
            from: 6,
            to: 12,
            note: "`&User` lets the function look at the user without taking it away from the caller. `format!` builds a new piece of text and gives that back.",
            typescript: "In TypeScript a function can read an object without a special mark. A template string builds the sentence.",
          },
          {
            from: 14,
            to: 20,
            note: "The program starts at `main`. `String::from` makes text this value keeps. `describe(&user)` only looks at the user, and `println!` prints the result.",
            typescript: "TypeScript can run code at the top of the file, with no `main`. Text is a normal value, and `console.log` is a regular function.",
          },
        ],
        code: `struct User {
    name: String,
    years: u32,
}

fn describe(user: &User) -> String {
    format!(
        "{}: {} years",
        user.name,
        user.years
    )
}

fn main() {
    let user = User {
        name: String::from("Ada"),
        years: 6,
    };
    println!("{}", describe(&user));
}`,
        output: "Ada: 6 years",
      },
    },
    note:
      "This small program does not show speed or safety differences. Those show up as programs get bigger. Here, notice the shape of the data, and that every value is written out.",
  },
  differences: {
    go: {
      summary: "Go keeps a familiar shape, then asks you to write the labels out.",
      points: [
        "A struct is a named group of fields. You do not write a separate object style. You write `User{Name: ...}`.",
        "Any field you leave out gets a starting value. An `int` becomes 0 and a string becomes an empty string, not `undefined`.",
        "A name that starts with a capital letter can be used from other files.",
        "Go refuses unused names and unused imports, so small mistakes are caught before the program runs.",
      ],
    },
    rust: {
      summary: "Rust keeps the same kind of data, then adds strict rules about who keeps it.",
      points: [
        "`String` keeps its own text in memory that can grow. In this example the function takes `&User`, so it looks at the user instead of taking it.",
        "Every field must be filled in. There is no `undefined`, no `null`, and no default filled in for you.",
        "Fields stay private unless you mark them `pub`. This example is all in one place, so it can read them directly.",
        "Rust checks, before the program runs, that memory is used safely. That is why the first Rust programs can feel like a back and forth.",
      ],
    },
    caveat:
      "It is tempting to say Go is simple and Rust is complex. A more useful split is where each language puts the extra work. Go puts it in code you write out and can predict. Rust puts it in checks that happen before the program runs. Both give up some shortcuts you get from TypeScript.",
  },
  takeaways: [
    "Go is built for small programs you write out clearly, fast builds, and tools that come with the language and are easy to read.",
    "Rust is built to keep memory safe and fast, without a cleaner that throws unused memory away for you.",
    "TypeScript runs inside a JavaScript program. Go and Rust turn your code into a program file you can run on its own.",
    "Learn how each language thinks before you memorize the spelling. Most trouble comes from TypeScript habits that no longer fit.",
  ],
  exercise: {
    task: "Create a Project type, or a struct, in all three languages with a name and a star count, then print a one-line summary.",
    requirements: [
      "Use a string for the name and a whole number for the star count.",
      "Create one project called “BeyondTS” with 12 stars.",
      "Print: BeyondTS has 12 stars.",
      "In Rust, do not copy the `String` just to print it. Look at it instead.",
    ],
    hint: "Start with the TypeScript version you would write in ten seconds. Then ask which parts are types, which parts are values, and who keeps those values. In Rust, looking at a string costs less than copying it.",
  },
  quiz: [
    {
      question: "When a TypeScript program runs, what happens to its types?",
      options: [
        "The JavaScript program checks them while it runs",
        "They are removed before the program runs",
        "They are turned into Go interfaces, named lists of methods",
      ],
      correctIndex: 1,
      explanation:
        "TypeScript types help you while you write. The JavaScript that comes out has no type labels, so any check while the program runs needs its own code.",
    },
    {
      question:
        "Which language tracks who keeps a value, and who is only looking at it, in order to manage memory?",
      options: ["TypeScript", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust checks those rules before the program runs. Go and JavaScript clean up unused memory for you instead.",
    },
    {
      question:
        "Why can a Go or Rust service be easier to put on a server than a Node.js one?",
      options: [
        "They cannot use libraries written by other people",
        "They usually become a program file that does not need the language installed next to it",
        "They do not need an operating system",
      ],
      correctIndex: 1,
      explanation:
        "A finished Go or Rust service is usually one program file. You do not also have to ship Node.js or the `node_modules` folder.",
    },
  ],
};
