import type { Lesson } from "./types";

export const typesAndTypeSystems: Lesson = {
  slug: "types-and-type-systems",
  number: 5,
  title: "Types and type systems",
  description:
    "Structural, nominal, inferred and explicit: what each compiler actually checks.",
  difficulty: "Beginner",
  minutes: 9,
  moduleId: "core-fundamentals",
  learn: [
    "Why a TypeScript type alias does not create a new runtime type",
    "How Go named types and Rust newtypes prevent accidental mixing",
    "Where inference stops and explicit annotations begin",
  ],
  typescript: {
    intro:
      "TypeScript is structurally typed and erases types at runtime. Two aliases with the same underlying type are interchangeable, and an object is accepted when its shape matches. That flexibility is useful, but it means some mistakes survive until a value is used in the wrong place.",
    points: [
      "A type alias names an existing type; it does not create a distinct type. `type UserId = number` and `type OrderId = number` are both numbers to the compiler.",
      "Structural typing checks the shape of a value, not the name of its declared type.",
      "Types are erased when the program runs, so there is no runtime check that an OrderId is not passed where a UserId is expected.",
      "TypeScript infers local variables and return values, but annotations make the contract at a function boundary explicit.",
    ],
  },
  comparison: {
    problem:
      "Format two kinds of identifiers. The values are both numbers, but mixing a user ID with an order ID should be a compile error. Watch which languages can enforce that distinction.",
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
            note: "Declares an executable package. Every Go program starts with a package clause.",
            typescript: "TypeScript files do not need a package declaration.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` for printing. Go rejects unused imports at compile time.",
            typescript: "`console.log` is available without an import.",
          },
          {
            from: 5,
            to: 6,
            note: "`type UserID int` creates a distinct named type with an int underlying type. `OrderID` is a different type even though both wrap int.",
            typescript: "`type UserId = number` is only an alias; it does not create a new type.",
          },
          {
            from: 8,
            to: 10,
            note: "The parameter is `UserID`, not `int`. The function only accepts that named type without an explicit conversion.",
            typescript: "The parameter is a number alias, so any number is accepted.",
          },
          {
            from: 12,
            to: 12,
            note: "`main` is the entry point. Top-level statements are not allowed in an executable Go package.",
            typescript: "Top-level statements run directly in a TypeScript file.",
          },
          {
            from: 13,
            to: 14,
            note: "Both values are explicitly typed. `var` is useful when the named type matters more than brevity.",
            typescript: "The annotations document intent, but both aliases still mean number.",
          },
          {
            from: 15,
            to: 18,
            note: "The first call is valid. `orderID` needs an explicit `UserID(...)` conversion before the second call, which demonstrates the named type boundary. The closing brace ends `main`.",
            typescript: "Both calls compile because both aliases are number.",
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
            note: "`UserId` is a tuple struct with one field. This is the newtype pattern: a distinct type with no runtime overhead.",
            typescript: "A type alias disappears at compile time; a Rust newtype remains a distinct type.",
          },
          {
            from: 3,
            to: 3,
            note: "`OrderId` is also a distinct type. Even though both wrap `u64`, they cannot be mixed.",
            typescript: "`OrderId = number` would be interchangeable with `UserId`.",
          },
          {
            from: 5,
            to: 7,
            note: "The function accepts only `UserId`. `id.0` reads the tuple field and `format!` builds the string.",
            typescript: "The function accepts the number alias and uses a template literal.",
          },
          {
            from: 9,
            to: 9,
            note: "Rust binaries start at `main`.",
            typescript: "A TypeScript file can run top-level code.",
          },
          {
            from: 10,
            to: 11,
            note: "Both values are inferred from their constructors. The compiler knows `user_id` is `UserId` and `order_id` is `OrderId`.",
            typescript: "The annotations are optional; inference gives both values the same underlying number type.",
          },
          {
            from: 12,
            to: 14,
            note: "`UserId` is moved into the function. The order ID is printed through its tuple field instead. Passing `order_id` to `format_id` would not compile. The closing brace ends `main`.",
            typescript: "Both calls succeed because the aliases are identical.",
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
      "TypeScript's aliases are erased, so `UserId` and `OrderId` are the same type at runtime. Go named types and Rust newtypes keep the distinction. Go interfaces are structural like TypeScript, while named concrete types are nominal. Rust traits provide shared behavior, but a struct's identity is still nominal.",
  },
  differences: {
    go: {
      summary: "Named types are distinct, and interfaces are satisfied structurally.",
      points: [
        "`type UserID int` creates a new named type. You need an explicit conversion such as `UserID(orderID)` to pass it to a function expecting `UserID`.",
        "Two structs with identical fields are still different named types. Interfaces are the main structural mechanism in Go.",
        "Every type has a zero value: 0 for numbers, false for booleans, \"\" for strings and nil for pointers, slices, maps and interfaces.",
        "Type inference works with `:=`, but function parameters and return types are always written explicitly.",
      ],
    },
    rust: {
      summary: "Structs, enums and newtypes are nominal and checked at compile time.",
      points: [
        "The newtype pattern wraps an existing type in a one-field tuple struct, giving it a distinct identity with no runtime cost.",
        "There are no implicit conversions between numeric types; use `as` or a checked conversion when the change is intentional.",
        "Local types are inferred, but function signatures always name their parameter and return types.",
        "Traits define shared behavior, and the orphan rule controls where implementations may live.",
      ],
    },
    caveat:
      "TypeScript's structural typing is not weaker by definition; it catches many shape errors that nominal systems miss. The trade-off is that names and brand-like distinctions are not enforced unless you add a branded type. Go's interfaces are structural, but its named concrete types are nominal. Rust is consistently nominal and uses traits for shared behavior.",
  },
  takeaways: [
    "A TypeScript type alias documents a shape; it does not create a new runtime type.",
    "Go named types and Rust newtypes make accidental ID mixing a compile error.",
    "Inference removes noise inside a function, but explicit signatures define the contract at the boundary.",
    "Structural typing checks what a value can do; nominal typing checks what a value is.",
    "When two values must not be interchangeable, encode that in the type instead of a comment.",
  ],
  exercise: {
    task: "Create `Meters` and `Feet` types in all three languages and write a function that accepts only `Meters`.",
    requirements: [
      "In TypeScript, use a branded type or a wrapper object so a plain number cannot be passed accidentally.",
      "In Go, define `type Meters float64` and `type Feet float64`; show that a conversion is required.",
      "In Rust, use newtype structs and implement a method that returns the value.",
      "Print one converted distance and explain why the conversion is explicit.",
    ],
    hint: "A TypeScript brand can be as small as `type Meters = number & { readonly __unit: \"meters\" }`. In Go, `Meters(feet * 0.3048)` is an explicit conversion, not an implicit cast. In Rust, `struct Meters(f64);` and `meters.0` are enough.",
  },
  quiz: [
    {
      question: "What does `type UserId = number` create in TypeScript?",
      options: [
        "A distinct runtime type that cannot be mixed with number",
        "An alias for number that is erased at runtime",
        "A wrapper object around a number",
      ],
      correctIndex: 1,
      explanation:
        "A type alias only gives an existing type another name. It is erased during compilation, so a UserId and an OrderId are both numbers at runtime.",
    },
    {
      question: "Which Go declaration creates a distinct named type?",
      options: ["type UserID = int", "type UserID int", "var UserID int"],
      correctIndex: 1,
      explanation:
        "`type UserID int` defines a new named type. `type UserID = int` is an alias, and `var UserID int` declares a variable rather than a type.",
    },
    {
      question: "What is the main benefit of Rust's newtype pattern?",
      options: [
        "It makes the wrapped value immutable",
        "It adds a runtime check on every access",
        "It gives an existing type a distinct identity with no runtime cost",
      ],
      correctIndex: 2,
      explanation:
        "A tuple struct such as `struct UserId(u64)` is a distinct nominal type. The wrapper is compiled away, so it adds type safety without a runtime object.",
    },
  ],
};
