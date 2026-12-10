import type { Lesson } from "./types";

export const typesAndTypeSystems: Lesson = {
  slug: "types-and-type-systems",
  number: 5,
  title: "Types and type systems",
  description:
    "Compare shape matching, name matching, type inference, and written types.",
  difficulty: "Beginner",
  minutes: 9,
  moduleId: "core-fundamentals",
  learn: [
    "Why TypeScript type names do not create new runtime types",
    "How Go named types and Rust wrappers prevent accidental mixing",
    "When you must write a type instead of letting the language work it out",
  ],
  typescript: {
    intro:
      "TypeScript matches by shape and removes types before runtime. Aliases for one type can share values. Objects pass if fields match. Some mistakes survive.",
    points: [
      "A type alias names an existing type. `type UserId = number` and `type OrderId = number` are both numbers to the checker.",
      "Shape matching checks a value's fields. It does not check the type's name.",
      "Types disappear before runtime. Nothing checks that an `OrderId` was passed where a `UserId` is expected.",
      "TypeScript infers local and return types. Written function types show what other code can expect.",
    ],
  },
  comparison: {
    problem:
      "Format two kinds of ids. Both values are numbers. Mixing a user id with an order id should fail before runtime. See which languages prevent this.",
    code: {
      typescript: {
        filename: "ids.ts",
        code: `type UserId = number;
type OrderId = number;

function formatId(id: UserId): string {
  return \`#\${id}\`;
}

const userId: UserId = 42;
const orderId: OrderId = 7;

console.log(formatId(userId));
console.log(formatId(orderId));`,
        output: "#42\n#7",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Every Go file names its package. `main` marks a runnable program.",
            typescript: "TypeScript needs no package line.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` to print. Go rejects unused imports.",
            typescript: "`console.log` is built in. Printing needs no import.",
          },
          {
            from: 5,
            to: 6,
            note: "`UserID` and `OrderID` are different named types. Both hold whole numbers. Go does not treat them as the same type.",
            typescript: "`type UserId = number` is only an alias. It does not create a new value type.",
          },
          {
            from: 8,
            to: 10,
            note: "`formatID` requires a `UserID`. An `OrderID` needs an explicit conversion before you can pass it.",
            typescript: "The parameter is still a number. Any number is allowed.",
          },
          {
            from: 12,
            to: 12,
            note: "The program starts at `main`. Go code cannot sit at the top level.",
            typescript: "TypeScript can run top-level code.",
          },
          {
            from: 13,
            to: 14,
            note: "`var` gives both names a written type. This helps when the exact type matters.",
            typescript: "You can write these types too. Both names are still numbers.",
          },
          {
            from: 15,
            to: 18,
            note: "The first call works because `userID` is a `UserID`. The second uses `UserID(orderID)` to convert the order id. The closing `}` ends `main`.",
            typescript: "Both calls work. Both names are numbers.",
          },
        ],
        code: `package main

import "fmt"

type UserID int
type OrderID int

func formatID(id UserID) string {
    return fmt.Sprintf("#%d", id)
}

func main() {
    var userID UserID = 42
    var orderID OrderID = 7
    fmt.Println(formatID(userID))
    converted := UserID(orderID)
    fmt.Println(formatID(converted))
}`,
        output: "#42\n#7",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`UserId` wraps one number. It is a distinct type, so Rust stops accidental mixing with plain numbers. It adds no cost when the program runs.",
            typescript: "A TypeScript alias for `number` disappears at runtime. Rust keeps `UserId` as its own type.",
          },
          {
            from: 3,
            to: 3,
            note: "`OrderId` is another wrapper. It also holds a whole number. Rust does not allow it where a `UserId` is expected.",
            typescript: "If both alias `number`, TypeScript treats them as the same type.",
          },
          {
            from: 5,
            to: 7,
            note: "`format_id` accepts only a `UserId`. `id.0` reads the inner number. `format!` builds the text.",
            typescript: "The function accepts the number alias. A template string builds the text.",
          },
          {
            from: 9,
            to: 9,
            note: "A Rust program starts at `main`.",
            typescript: "TypeScript can run top-level code.",
          },
          {
            from: 10,
            to: 11,
            note: "Rust infers both types from `UserId(...)` and `OrderId(...)`. It knows the id types are different.",
            typescript: "You can omit the type labels. TypeScript still sees both values as numbers.",
          },
          {
            from: 12,
            to: 14,
            note: "The user id goes to `format_id`. The order id prints on its own because `format_id` would reject it. The closing `}` ends `main`.",
            typescript: "Both calls work. The two aliases use the same number type.",
          },
        ],
        code: `struct UserId(u64);

struct OrderId(u64);

fn format_id(id: UserId) -> String {
    format!("#{}", id.0)
}

fn main() {
    let user_id = UserId(42);
    let order_id = OrderId(7);
    println!("{}", format_id(user_id));
    println!("#{}", order_id.0);
}`,
        output: "#42\n#7",
      },
    },
    note:
      "In TypeScript, `UserId` and `OrderId` are aliases for `number`. At runtime, both are numbers. Go and Rust keep them as different types.",
  },
  differences: {
    go: {
      summary: "Named types stay distinct. An interface is a list of methods. It matches by shape.",
      points: [
        "`type UserID int` creates a named type. Use `UserID(orderID)` to convert an `OrderID` explicitly.",
        "Two structs with the same fields are still different named types. Go interfaces are the main way to match by shape.",
        "Zero values: 0 for numbers, `false` for booleans, `\"\"` for strings, and `nil` for pointers (memory addresses), slices, maps, and interfaces.",
        "`:=` infers types. Function parameter and return types must always be written.",
      ],
    },
    rust: {
      summary:
        "Structs, enums, and one-field wrappers match by name. Rust checks them before runtime.",
      points: [
        "A one-field wrapper gives an existing type its own identity. `struct UserId(u64)` adds no runtime cost.",
        "Rust does not convert number types for you. Use `as` or a checked conversion when the change is intentional.",
        "Rust infers local types. Function definitions must write parameter and return types.",
        "A trait defines shared behavior. Rust also limits which code can add that behavior to a type.",
      ],
    },
    caveat:
      "Shape checks catch field errors. TypeScript aliases can mix values unless branded. Go interfaces match method lists by shape. Go and Rust types match by name.",
  },
  takeaways: [
    "A TypeScript type alias documents a shape. It does not create a new runtime type.",
    "Go named types and Rust wrappers reject accidental id mixing before runtime.",
    "Inferred types reduce extra code inside functions. Written function types show what callers can expect.",
    "Shape matching checks a value's fields. Name matching checks the type's name.",
    "Use types to prevent swaps. Do not rely on a comment.",
  ],
  exercise: {
    task: "Create `Meters` and `Feet` types in all three languages. Write a function that accepts only `Meters`.",
    requirements: [
      "In TypeScript, use a branded number or wrapper object. A plain number must not pass by accident.",
      "In Go, define `type Meters float64` and `type Feet float64`. Show that conversion is required.",
      "In Rust, use one-field wrapper structs. Add a method that returns the value.",
      "Print one converted distance. Explain why you wrote the conversion.",
    ],
    hint: "Use `type Meters = number & { readonly __unit: \"meters\" }` in TypeScript. Go needs `Meters(feet * 0.3048)`. Rust uses `struct Meters(f64);` and `meters.0`.",
  },
  quiz: [
    {
      question: "What does `type UserId = number` create in TypeScript?",
      options: [
        "A separate type that remains at runtime and cannot mix with `number`",
        "Another name for `number`, removed before runtime",
        "A wrapper object around a number",
      ],
      correctIndex: 1,
      explanation:
        "A type alias gives an existing type a new name. It disappears when TypeScript becomes JavaScript. At runtime, `UserId` and `OrderId` are both numbers.",
    },
    {
      question: "Which Go line creates a separate named type?",
      options: ["`type UserID = int`", "`type UserID int`", "`var UserID int`"],
      correctIndex: 1,
      explanation:
        "`type UserID int` creates a named type. `type UserID = int` is an alias. `var UserID int` creates a variable, not a type.",
    },
    {
      question: "What is the main benefit of Rust's one-field wrapper?",
      options: [
        "It makes the wrapped value immutable",
        "It adds a runtime check every time you read the value",
        "It gives an existing type its own identity at no runtime cost",
      ],
      correctIndex: 2,
      explanation:
        "`struct UserId(u64)` is its own named type. Rust removes the wrapper in the built program. You get a safer type without an extra runtime object.",
    },
  ],
};
