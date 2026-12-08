import type { Lesson } from "./types";

export const objectsStructsEnums: Lesson = {
  slug: "objects-structs-enums",
  number: 9,
  title: "Objects, structs and enums",
  description:
    "Model a user with status using a union type, a struct plus constants, or a Rust enum.",
  difficulty: "Beginner",
  minutes: 10,
  moduleId: "core-fundamentals",
  learn: [
    "How object types map to Go structs and Rust structs",
    "Why a Rust enum is more than a TypeScript string union",
    "How each language encourages exhaustive handling",
  ],
  typescript: {
    intro:
      "You model application state with object types and union types. A User is an object, and status is a closed set of string literals. The compiler checks both shapes as long as you keep them typed.",
    points: [
      "TypeScript is structurally typed: any object with the right fields satisfies User, even if it was created elsewhere.",
      "A union like \"active\" | \"suspended\" | \"deleted\" exists only at compile time. It is erased at runtime.",
      "Adding a new status makes the union wider, but existing switch statements do not automatically become errors.",
      "An exhaustive default branch using never can turn a forgotten case into a compile error.",
    ],
  },
  comparison: {
    problem:
      "Represent a user with a name and a status, then produce a human-readable label. Each language should use its native way to model the status.",
    code: {
      typescript: {
        filename: "user.ts",
        code: `type Status =
  | "active"
  | "suspended"
  | "deleted";

type User = {
  name: string;
  status: Status;
};

function label(user: User): string {
  switch (user.status) {
    case "active":
      return \`\${user.name} is active\`;
    case "suspended":
      return \`\${user.name} is suspended\`;
    case "deleted":
      return \`\${user.name} is deleted\`;
    default: {
      const check: never = user.status;
      return check;
    }
  }
}

const user: User = {
  name: "Ada",
  status: "active",
};
console.log(label(user));`,
        output: "Ada is active",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Declares the executable package.",
            typescript: "No package declaration is required in TypeScript.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports formatting for the label output.",
            typescript: "The console is globally available.",
          },
          {
            from: 5,
            to: 11,
            note: "`Status` is a named string type, and the constants give the known values readable names. Go does not make this set closed: `Status(\"archived\")` is still possible.",
            typescript: "A string-literal union is closed at compile time but erased at runtime. Go has real named types but no closed enum.",
          },
          {
            from: 13,
            to: 16,
            note: "The User struct groups the fields. Go fields are exported when capitalized.",
            typescript: "An object type describes the same data shape.",
          },
          {
            from: 18,
            to: 29,
            note: "`switch` checks the status and returns a label. The `default` branch is necessary because Go cannot prove that all status values were handled.",
            typescript: "A switch can narrow a union, and a `never` check can make it exhaustive. TypeScript's compiler understands the closed union.",
          },
          {
            from: 31,
            to: 37,
            note: "`main` builds a User with named fields and passes it by value to `label`.",
            typescript: "An object literal passes the same shape; structural typing does not require a named type here.",
          },
        ],
        code: `package main

import "fmt"

type Status string

const (
    Active    Status = "active"
    Suspended Status = "suspended"
    Deleted   Status = "deleted"
)

type User struct {
    Name   string
    Status Status
}

func label(user User) string {
    switch user.Status {
    case Active:
        return user.Name + " is active"
    case Suspended:
        return user.Name + " is suspended"
    case Deleted:
        return user.Name + " is deleted"
    default:
        return "unknown status"
    }
}

func main() {
    user := User{
        Name:   "Ada",
        Status: Active,
    }
    fmt.Println(label(user))
}`,
        output: "Ada is active",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 6,
            note: "An enum is a real sum type with three variants. `Clone, Copy` let the small status value be copied instead of moved.",
            typescript: "A string union is a compile-time type with no runtime variants. Rust's enum exists as a value at runtime and can carry data.",
          },
          {
            from: 8,
            to: 11,
            note: "The struct owns its name and stores the status enum. Every field must be initialized.",
            typescript: "An object type with `name` and `status` is the closest comparison.",
          },
          {
            from: 13,
            to: 21,
            note: "`match` must handle every enum variant. The match returns a `&str` word, which is then formatted with the user's name.",
            typescript: "A switch over a union can be exhaustive with a `never` check. Rust enforces exhaustiveness directly.",
          },
          {
            from: 23,
            to: 29,
            note: "`main` creates an owned `String` and a User. `&user` borrows it for the label function.",
            typescript: "A plain object literal is enough; there is no owner or borrow marker.",
          },
        ],
        code: `#[derive(Clone, Copy)]
enum Status {
    Active,
    Suspended,
    Deleted,
}

struct User {
    name: String,
    status: Status,
}

fn label(user: &User) -> String {
    let state = match user.status {
        Status::Active => "active",
        Status::Suspended => "suspended",
        Status::Deleted => "deleted",
    };

    format!("{} is {state}", user.name)
}

fn main() {
    let user = User {
        name: String::from("Ada"),
        status: Status::Active,
    };
    println!("{}", label(&user));
}`,
        output: "Ada is active",
      },
    },
    note:
      "These status types are not equivalent. The TypeScript union and Go constants are open to runtime surprises, while the Rust enum is a real value with a known set of variants. Go also needs a default branch because its compiler cannot prove the switch is exhaustive.",
  },
  differences: {
    go: {
      summary: "Go gives you structs and named constants, not classes or closed enums.",
      points: [
        "A struct is a value type. Assigning a User to another variable copies the struct, including its fields.",
        "Defining type Status string gives the status a name, but Go can still create Status(\"archived\") with a conversion. The type is not a closed enumeration.",
        "Constants make the known values readable and reusable. A switch still needs a default branch for unknown values.",
        "There are no classes or inheritance. Behavior is added with methods, and composition is preferred over hierarchies.",
        "Exported fields start with a capital letter. Tags on fields can later control JSON encoding.",
      ],
    },
    rust: {
      summary: "Rust enums are real data types, and match checks every variant.",
      points: [
        "Status is an enum with three variants. It can also carry data, which makes it a true sum type rather than a renamed string.",
        "match must handle every variant. If you add Archived later, every incomplete match becomes a compile error.",
        "Structs do not inherit from each other. You compose behavior by storing one struct inside another.",
        "user.status is copied because Status derives Copy. The User itself is borrowed through &User.",
        "There is no implicit null or undefined for fields. Every field must be initialized when the struct is created.",
      ],
    },
    caveat:
      "TypeScript's union is erased, so JSON can still contain status: \"archived\" even though the type says otherwise. Go's named string can also hold any string after conversion. Only Rust's enum guarantees at runtime that the value is one of the declared variants, and that is why adding a variant forces you to revisit every match.",
  },
  takeaways: [
    "Use object types and unions in TypeScript, but remember that they do not validate runtime data.",
    "In Go, use a struct for the data and named constants for the known values. Add a default branch for safety.",
    "In Rust, prefer an enum when a value has a closed set of states. The compiler will keep your matches honest.",
    "Go and Rust use composition rather than class inheritance. Methods live outside the struct declaration.",
    "If you want compile-time exhaustiveness in TypeScript, add a never check in the default branch.",
  ],
  exercise: {
    task: "Model an order with an id, a total and a status of pending, paid or shipped. Print a sentence for each status.",
    requirements: [
      "Use a string union in TypeScript, constants in Go and an enum in Rust.",
      "Include a default or unknown handling story in Go.",
      "Make the TypeScript switch exhaustive with a never check.",
      "Add a shipped order and print: Order 42 is shipped.",
      "In Rust, decide whether the status needs Copy. Explain your choice in a comment.",
    ],
    hint: "If your Rust label function takes &Order and matches order.status, Status must be Copy or you need to match a reference. Deriving Copy is fine for a fieldless enum. In Go, remember that type OrderStatus string does not prevent OrderStatus(\"refunded\") from existing.",
  },
  quiz: [
    {
      question: "Which language's enum can carry additional data in each variant?",
      options: ["TypeScript string union", "Go constants", "Rust enum"],
      correctIndex: 2,
      explanation:
        "Rust enum variants can hold data, such as Active { since: String }. TypeScript unions can model this, but TypeScript has no runtime enum representation. Go constants are only values.",
    },
    {
      question: "Can Go prevent someone from converting an arbitrary string to a named status type?",
      options: [
        "Yes, named string types are closed",
        "No, a conversion such as Status(\"archived\") is allowed",
        "Only if the status is lowercase",
      ],
      correctIndex: 1,
      explanation:
        "A defined type makes the intent clearer, but Go does not close the set of values. You still need a default branch or validation.",
    },
    {
      question: "How do you make a TypeScript switch exhaustive?",
      options: [
        "Mark the function with the exhaustive keyword",
        "Use a default branch that assigns the remaining value to never",
        "Enable strictNullChecks",
      ],
      correctIndex: 1,
      explanation:
        "If every union member is handled, the remaining value narrows to never. Assigning it to a never-typed variable produces a compile error when a new case is added.",
    },
  ],
};
