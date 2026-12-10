import type { Lesson } from "./types";

export const objectsStructsEnums: Lesson = {
  slug: "objects-structs-enums",
  number: 9,
  title: "Objects, structs and enums",
  description:
    "Describe a user and a status with TypeScript types, a Go struct and constants, or a Rust enum.",
  difficulty: "Beginner",
  minutes: 10,
  moduleId: "core-fundamentals",
  learn: [
    "How a TypeScript object type compares with Go and Rust structs",
    "Why a Rust enum offers more than a TypeScript list of strings",
    "How each language helps you handle every case",
  ],
  typescript: {
    intro:
      "Object types describe data such as a user. Union types limit a value to choices, such as exact status strings. TypeScript checks both while you write.",
    points: [
      "TypeScript matches by shape. Any object with the right fields counts as `User`, wherever it came from.",
      "A union such as `\"active\" | \"suspended\" | \"deleted\"` exists only while you write. It is removed at run time.",
      "A new status adds another allowed string. An existing `switch` does not fail on its own.",
      "A `default` branch that uses `never` can flag a missing case before the program runs.",
    ],
  },
  comparison: {
    problem:
      "Represent a user with a name and status. Then create a clear label. Each language describes the status in its own way.",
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
            note: "The `package` line marks this file as a runnable program.",
            typescript: "TypeScript does not need a `package` line.",
          },
          {
            from: 3,
            to: 3,
            note: "The import provides printing through `fmt`.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 11,
            note: "`Status` names a string type. The constants name its known values. The list stays open: `Status(\"archived\")` is allowed.",
            typescript: "TypeScript removes a string union at run time. Go keeps its named type but still allows other strings.",
          },
          {
            from: 13,
            to: 16,
            note: "`User` groups the fields into a struct. Capitalized fields are available to other packages.",
            typescript: "An object type describes the same fields.",
          },
          {
            from: 18,
            to: 29,
            note: "`switch` checks the status and returns a label. Go needs `default` because it cannot prove that every status is covered.",
            typescript: "TypeScript can narrow a string union. A `never` check can prove that every allowed case is covered.",
          },
          {
            from: 31,
            to: 37,
            note: "`main` sets each field by name. It then passes a copy of the `User` value to `label`.",
            typescript: "You can write the object directly. TypeScript does not require a type name here.",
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
            note: "The enum has three choices. `Clone` and `Copy` allow the status to be copied instead of moved.",
            typescript: "A string union disappears at run time. A Rust enum is a real value and can carry data.",
          },
          {
            from: 8,
            to: 11,
            note: "The struct stores the name and status. You must set every field.",
            typescript: "An object type with `name` and `status` is the closest match.",
          },
          {
            from: 13,
            to: 21,
            note: "`match` must handle every status. It returns a short word that the code joins to the user's name.",
            typescript: "A `never` check can make a TypeScript `switch` complete. Rust rejects a missing choice at compile time.",
          },
          {
            from: 23,
            to: 29,
            note: "`main` creates the owned text and the `User` value. `&user` lets `label` borrow it without taking ownership.",
            typescript: "A plain object is enough. TypeScript has no marker for ownership or borrowing.",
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
      "TypeScript and Go can meet unknown statuses at run time. A Rust enum has fixed choices. Go needs `default` because it cannot prove every status is covered.",
  },
  differences: {
    go: {
      summary:
        "Go provides structs and named constants. It has no classes or enums with a fixed set of values.",
      points: [
        "Assigning a struct copies it. Giving a `User` to another name also copies its fields.",
        "`type Status string` names the type. You can still write `Status(\"archived\")`. Go does not limit the allowed strings.",
        "Constants give known values clear names. A `switch` still needs `default` for unnamed values.",
        "Go has no classes or parent types to extend. Add behavior with methods. Build larger types by placing smaller types inside them.",
        "Other packages can use fields that start with a capital letter. A field tag can control how the field appears in JSON.",
      ],
    },
    rust: {
      summary: "A Rust enum is a real data type. `match` must handle every choice.",
      points: [
        "`Status` has three choices. Each choice can carry data, so an enum is more than a new name for a string.",
        "`match` must handle every choice. Adding `Archived` later makes every incomplete `match` fail at compile time.",
        "Structs cannot extend a parent struct. Store one struct inside another to build larger types.",
        "`Status` is `Copy`, so reading `user.status` copies it. The function only borrows the `User` through `&User`.",
        "Fields do not default to `null` or `undefined`. You must set every field when you create the struct.",
      ],
    },
    caveat:
      "TypeScript unions vanish at run time, so JSON can hold unknown statuses. Rust enums only hold declared choices. New choices require updates to every `match`.",
  },
  takeaways: [
    "Use TypeScript object types and string unions. These checks do not validate data at run time.",
    "In Go, use a struct and named constants. Add `default` to handle unknown values safely.",
    "In Rust, use an enum for fixed states. The compiler keeps every `match` complete.",
    "Go and Rust build larger types from smaller types. Methods sit outside the struct.",
    "In TypeScript, assign the leftover value to `never` in `default` to catch a missing `switch` case.",
  ],
  exercise: {
    task: "Describe an order with an id, a total, and a status: pending, paid, or shipped. Print a sentence for each status.",
    requirements: [
      "In TypeScript, use a union of pending, paid, and shipped. In Go, use constants. In Rust, use an enum.",
      "In Go, add a `default` branch for an unknown status.",
      "Use a `never` check to make the TypeScript `switch` cover every case.",
      "Add a shipped order and print: Order 42 is shipped.",
      "In Rust, decide whether the status needs `Copy`. Explain your choice in a comment.",
    ],
    hint: "In Rust, matching `order.status` from `&Order` needs `Copy`, or match `&order.status`. Fieldless enums can use `Copy`. Go allows `OrderStatus(\"refunded\")`.",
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
        "A Rust enum choice can hold data, such as `Active { since: String }`. A string union only allows its listed strings. Go constants are single values.",
    },
    {
      question:
        "Can Go stop a conversion from any string to a named status type?",
      options: [
        "Yes, a named string type is a fixed list",
        "No, `Status(\"archived\")` is allowed",
        "Only if the status is lowercase",
      ],
      correctIndex: 1,
      explanation:
        "A named type shows your intent, but Go does not limit its values. You still need `default` or your own check.",
    },
    {
      question: "How do you make a TypeScript `switch` cover every case?",
      options: [
        "Add a keyword that means every case is covered",
        "Use `default` to assign the leftover value to `never`",
        "Enable `strictNullChecks`",
      ],
      correctIndex: 1,
      explanation:
        "Once every allowed string is handled, the leftover type is `never`. If you add a status but forget its case, that assignment to `never` causes a compile error.",
    },
  ],
};
