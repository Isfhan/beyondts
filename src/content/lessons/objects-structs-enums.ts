import type { Lesson } from "./types";

export const objectsStructsEnums: Lesson = {
  slug: "objects-structs-enums",
  number: 9,
  title: "Objects, structs and enums",
  description:
    "Describe a user and a status with a TypeScript type that lists allowed strings, a Go struct plus constants, or a Rust enum.",
  difficulty: "Beginner",
  minutes: 10,
  moduleId: "core-fundamentals",
  learn: [
    "How an object type lines up with a Go struct and a Rust struct",
    "Why a Rust enum is more than a TypeScript list of allowed strings",
    "How each language pushes you to handle every case",
  ],
  typescript: {
    intro:
      "You describe the state of a program with object types, and with types that are one of several choices. A user is an object. Status is a closed list of exact strings. The checker looks at both shapes as long as you keep the types on them.",
    points: [
      "TypeScript matches by shape. Any object with the right fields counts as `User`, even if it was created somewhere else.",
      "A type that lists allowed strings, such as `\"active\" | \"suspended\" | \"deleted\"`, exists only while you write. It is removed when the program runs.",
      "Adding a new status adds another allowed string. An old `switch` does not start failing on its own.",
      "A final `default` branch that uses `never` can turn a forgotten case into an error before the program runs.",
    ],
  },
  comparison: {
    problem:
      "Represent a user with a name and a status, then produce a label a person can read. Each language should use its own way to describe the status.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the tool that prints the label.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 11,
            note: "`Status` is a named text type, and the constants give the known values readable names. Go does not lock the list: `Status(\"archived\")` is still allowed.",
            typescript: "A union of exact strings is checked while you write, then forgotten when the program runs. Go keeps the named type, but it does not lock the set of values.",
          },
          {
            from: 13,
            to: 16,
            note: "The User struct groups the fields together. A field that starts with a capital letter can be used from other files.",
            typescript: "An object type describes the same group of fields.",
          },
          {
            from: 18,
            to: 29,
            note: "`switch` checks the status and returns a label. The `default` branch is needed because Go cannot prove you covered every possible status.",
            typescript: "A switch can narrow a union of exact strings. A `never` check can make sure every case was written, because TypeScript knows the list is closed.",
          },
          {
            from: 31,
            to: 37,
            note: "`main` builds a user by filling in each field by name, then hands a copy to `label`.",
            typescript: "An object written in place is enough. TypeScript does not make you name the type here.",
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
            note: "An enum is a value that is one of three choices. `Clone` and `Copy` let this small status be copied instead of moved away from the caller.",
            typescript: "A string union is only a check while you write. It is not a real value when the program runs. A Rust enum is a real value, and it can carry data.",
          },
          {
            from: 8,
            to: 11,
            note: "The struct keeps the name and stores the status. You have to fill in every field.",
            typescript: "An object type with `name` and `status` is the closest match.",
          },
          {
            from: 13,
            to: 21,
            note: "`match` must handle every status. It gives back a short word, which is then placed next to the user's name.",
            typescript: "A switch over a union can be made complete with a `never` check. Rust simply refuses to compile if a choice is missing.",
          },
          {
            from: 23,
            to: 29,
            note: "`main` creates text the user keeps, and a User value. `&user` lets the label function look at it without taking it.",
            typescript: "A plain object is enough. There is no mark for who keeps it or who is only looking.",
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
      "These status types are not the same idea. A TypeScript union and Go's named constants can still be surprised by a value that shows up when the program runs. A Rust enum is a real value with a fixed set of choices. Go also needs a `default` branch, because it cannot prove you covered every status.",
  },
  differences: {
    go: {
      summary:
        "Go gives you structs and named constants. It does not give you classes, or an enum whose list of values is locked.",
      points: [
        "A struct is copied when you assign it. Giving a `User` to another name copies the struct, including its fields.",
        "`type Status string` gives the status a name. Go can still build `Status(\"archived\")` with a conversion you write. The list of values is not locked.",
        "Constants make the known values easy to read and easy to reuse. A `switch` still needs a `default` branch for a value you did not name.",
        "There are no classes, and no building a new type by extending a parent. You add behavior with methods. You build a bigger type by putting a smaller one inside it.",
        "A field that other files can use starts with a capital letter. A tag on a field can later control how that field is written as JSON.",
      ],
    },
    rust: {
      summary: "A Rust enum is a real data type, and `match` checks every choice.",
      points: [
        "`Status` is an enum with three choices. A choice can also carry its own data, so this is a real type with several shapes, not just a new name for a string.",
        "`match` must handle every choice. If you add `Archived` later, every `match` that skips it becomes an error before the program runs.",
        "Structs do not extend a parent struct. You build behavior by storing one struct inside another.",
        "`user.status` is copied because `Status` is marked `Copy`. The `User` itself is only looked at, through `&User`.",
        "Fields do not get `null` or `undefined` filled in for you. Every field must be set when you create the struct.",
      ],
    },
    caveat:
      "TypeScript's list of allowed strings is removed before the program runs, so incoming JSON, a text format for data, can still contain `status: \"archived\"` even when the type does not list that string. A Go named string can also hold any string after you convert it. A Rust enum still guarantees, while the program runs, that the value is one of the choices you wrote. Adding a choice forces you to update every `match`.",
  },
  takeaways: [
    "Use object types in TypeScript, and types that list the allowed strings. Remember that those checks happen while you write, and they do not check data when the program runs.",
    "In Go, use a struct for the data and named constants for the known values. Add a `default` branch so an unknown value has a safe path.",
    "In Rust, use an enum when a value has a fixed set of states. The checker keeps every `match` complete.",
    "Go and Rust build bigger types by putting smaller parts inside them. Methods are written outside the struct.",
    "To make TypeScript catch a missing `switch` case before the program runs, assign the leftover value to `never` in the `default` branch.",
  ],
  exercise: {
    task: "Describe an order with an id, a total, and a status of pending, paid, or shipped. Print a sentence for each status.",
    requirements: [
      "In TypeScript, use a type that is one of the strings pending, paid, or shipped. In Go, use constants. In Rust, use an enum.",
      "In Go, include a `default` branch for a status you do not know.",
      "Make the TypeScript `switch` cover every case with a `never` check.",
      "Add a shipped order and print: Order 42 is shipped.",
      "In Rust, decide whether the status needs `Copy`. Explain your choice in a comment.",
    ],
    hint: "If your Rust label function takes `&Order` and matches `order.status`, `Status` must be `Copy`, or you must match a look at the value instead of the value itself. Adding `Copy` is fine for an enum with no fields of its own. In Go, `type OrderStatus string` still allows `OrderStatus(\"refunded\")`.",
  },
  quiz: [
    {
      question: "Which of these can carry extra data in each choice?",
      options: [
        "A TypeScript type that is one of several strings",
        "Go constants",
        "A Rust enum",
      ],
      correctIndex: 2,
      explanation:
        "A Rust enum choice can hold data, such as `Active { since: String }`. A type that is one of several strings is only those strings. Go constants are only values.",
    },
    {
      question:
        "Can Go stop someone from turning any string into a named status type?",
      options: [
        "Yes, a named string type is a locked list",
        "No, a conversion such as `Status(\"archived\")` is allowed",
        "Only if the status is lowercase",
      ],
      correctIndex: 1,
      explanation:
        "A named type makes the intent clearer, but Go does not lock the set of values. You still need a `default` branch, or your own check.",
    },
    {
      question: "How do you make a TypeScript `switch` cover every case?",
      options: [
        "Mark the function with a keyword that means every case is covered",
        "Use a `default` branch that assigns the leftover value to `never`",
        "Turn on `strictNullChecks`",
      ],
      correctIndex: 1,
      explanation:
        "When every allowed string is handled, the leftover value has type `never`, a type with no possible value. If you later add a case and forget to handle it, assigning that leftover to a `never` name is an error before the program runs.",
    },
  ],
};
