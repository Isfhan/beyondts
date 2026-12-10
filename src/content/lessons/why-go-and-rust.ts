import type { Lesson } from "./types";

export const whyGoAndRust: Lesson = {
  slug: "why-go-and-rust",
  number: 1,
  title: "Why learn Go and Rust?",
  description:
    "Go and Rust build servers and tools. See how each one differs from TypeScript.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "getting-started",
  learn: [
    "What Go and Rust do well",
    "How they run code differently from TypeScript",
    "Which language is easier to learn next, and why",
  ],
  typescript: {
    intro:
      "You know how to describe data, write functions, and handle work that finishes later. Those skills still help. The rules around them change.",
    points: [
      "TypeScript checks types as you write. Then it removes them. JavaScript sees normal values.",
      "JavaScript cleans up unused memory for you. You rarely track which values still use memory.",
      "A Node.js service runs inside an installed JavaScript program. A Go or Rust service is usually its own program file.",
    ],
  },
  comparison: {
    problem:
      "Represent a user and print a profile line. You know this TypeScript pattern. Compare what each language makes you write.",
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
            note: "`package main` marks this as a runnable program. Go requires it at the top.",
            typescript: "TypeScript needs no package line. It can run top-level code.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` to print text. Go rejects imports you do not use.",
            typescript: "TypeScript can print with `console.log`. It needs no import for that.",
          },
          {
            from: 5,
            to: 8,
            note: "`User` is a struct with named fields. Other files can use capitalized names. Each field has a value type.",
            typescript: "`type User = { ... }` describes the same fields. TypeScript checks them as you write. At runtime, the value is a normal object.",
          },
          {
            from: 10,
            to: 16,
            note: "`describe` takes a `User` and returns text. `fmt.Sprintf` fills the template.",
            typescript: "A TypeScript function can also take a user and return text. A template string can do what `fmt.Sprintf` does here.",
          },
          {
            from: 18,
            to: 24,
            note: "`main` starts the program. `:=` creates `user` and works out its type. The fields are set by name.",
            typescript: "TypeScript can run code at the top level. It needs no `main` or `:=`. You write the object directly.",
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
            note: "The `User` struct holds user data. `name` owns its text. `years` is a whole number that cannot be negative.",
            typescript: "`type User` describes the same fields. TypeScript does not track text ownership. It cleans up unused memory for you.",
          },
          {
            from: 6,
            to: 12,
            note: "`&User` lets `describe` read the user without taking ownership. `format!` builds the returned text.",
            typescript: "TypeScript can read an object without an ownership mark. A template string builds the sentence.",
          },
          {
            from: 14,
            to: 20,
            note: "`main` starts the program. `String::from` creates text that `user` owns. `describe(&user)` only reads the user. `println!` prints the result.",
            typescript: "TypeScript can run code at the top level, with no `main`. Text is a normal value. `console.log` is a regular function.",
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
      "This small program does not show speed or safety. Those differences appear in larger programs. Notice the data shape and how values are written.",
  },
  differences: {
    go: {
      summary: "Go keeps a familiar shape. You write the labels yourself.",
      points: [
        "A struct is a named group of fields. You write `User{Name: ...}`.",
        "Omitted fields get zero values. An `int` becomes 0. A string becomes empty, not `undefined`.",
        "Names that start with a capital letter are available to other files.",
        "Go rejects unused names and imports. This catches some mistakes before the program runs.",
      ],
    },
    rust: {
      summary: "Rust keeps the same data shape. It adds strict ownership rules.",
      points: [
        "`String` owns text that can grow. Here, `describe` takes `&User`, so it only reads the user.",
        "Every field must have a value. Rust has no `undefined`, `null`, or automatic default.",
        "Fields are private unless marked `pub`. This example uses them in one module.",
        "Rust checks memory safety before the program runs. Your first Rust programs may need several fixes.",
      ],
    },
    caveat:
      "Go asks you to write more code. Rust adds checks before runtime. Both are less flexible than TypeScript.",
  },
  takeaways: [
    "Go supports small, clear programs, fast builds, and standard tools that are easy to read.",
    "Rust aims for memory safety and speed without automatic memory cleanup.",
    "TypeScript runs inside a JavaScript program. Go and Rust usually build one standalone program file.",
    "Learn the rules before you memorize the syntax. Most trouble comes from TypeScript habits that no longer fit.",
  ],
  exercise: {
    task: "Create a `Project` type or struct in all three languages. Add a name and star count. Print a one-line summary.",
    requirements: [
      "Use a string for the name and a whole number for the star count.",
      "Create one project named “BeyondTS” with 12 stars.",
      "Print: BeyondTS has 12 stars.",
      "In Rust, print the `String` by borrowing it. Do not copy it.",
    ],
    hint: "Start with TypeScript. Ask which parts are types, which are values, and who owns them. In Rust, borrowing costs less than copying.",
  },
  quiz: [
    {
      question: "What happens to TypeScript types when the program runs?",
      options: [
        "The JavaScript program checks them while it runs",
        "They are removed before the program runs",
        "They turn into Go interfaces, named lists of methods",
      ],
      correctIndex: 1,
      explanation:
        "TypeScript types help as you write. The generated JavaScript has no type labels. Runtime checks need their own code.",
    },
    {
      question:
        "Which language tracks who owns a value and who only reads it?",
      options: ["TypeScript", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust checks these rules before runtime. Go and JavaScript clean up unused memory for you.",
    },
    {
      question:
        "Why is a Go or Rust service often easier to put on a server?",
      options: [
        "They cannot use other people's libraries",
        "They usually become one program file, with no language install needed",
        "They do not need an operating system",
      ],
      correctIndex: 1,
      explanation:
        "A Go or Rust service usually builds one program file. You need not ship Node.js or `node_modules` with it.",
    },
  ],
};
