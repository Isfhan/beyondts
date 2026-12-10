import type { Lesson } from "./types";

export const typesAndTypeSystems: Lesson = {
  slug: "types-and-type-systems",
  number: 5,
  title: "Types and type systems",
  description:
    "Matching by shape, matching by name, types the language works out, and types you write out.",
  difficulty: "Beginner",
  minutes: 9,
  moduleId: "core-fundamentals",
  learn: [
    "Why a TypeScript type name does not create a new type when the program runs",
    "How Go named types and Rust one-field wrappers stop you from mixing values by accident",
    "Where the language stops working out the type, and you have to write it yourself",
  ],
  typescript: {
    intro:
      "TypeScript matches types by shape, and it removes types when the program runs. Two names for the same underlying type can be swapped. An object is accepted when its fields match. That flexibility is useful, but some mistakes survive until a value is used in the wrong place.",
    points: [
      "A type name is another name for a type that already exists. It does not create a separate type. `type UserId = number` and `type OrderId = number` are both numbers to the checker.",
      "Matching by shape checks the fields of a value, not the name you gave the type.",
      "Types are removed when the program runs, so nothing checks that an `OrderId` was not passed where a `UserId` is expected.",
      "TypeScript works out types for names inside a function and for return values. Writing the types on a function makes the agreement at its edge clear.",
    ],
  },
  comparison: {
    problem:
      "Format two kinds of ids. The values are both numbers, but mixing a user id with an order id should be an error before the program runs. Watch which languages can keep them apart.",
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
            note: "Every Go program starts by saying it belongs to a package. `main` means you can run this file.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the printing tool. If you import it and never use it, Go will not run the program.",
            typescript: "`console.log` is already available. You do not import anything just to print.",
          },
          {
            from: 5,
            to: 6,
            note: "`UserID` is its own kind of whole number, and `OrderID` is a different kind. Both are stored as whole numbers, but Go will not treat them as the same thing.",
            typescript: "`type UserId = number` is only another name for number. It does not create a new kind of value.",
          },
          {
            from: 8,
            to: 10,
            note: "This function asks for a `UserID`, not just any whole number. You cannot pass an `OrderID` unless you convert it on purpose.",
            typescript: "The parameter is still just a number, so any number is allowed.",
          },
          {
            from: 12,
            to: 12,
            note: "The program starts at `main`. Code cannot just sit at the top of a Go program.",
            typescript: "TypeScript can run code at the top of the file.",
          },
          {
            from: 13,
            to: 14,
            note: "Both names say their type out loud. `var` is handy when the exact type matters more than a short line.",
            typescript: "You can write the types here too, but both names are still just numbers.",
          },
          {
            from: 15,
            to: 18,
            note: "The first call works because `userID` is a `UserID`. The second call needs `UserID(orderID)` to turn the order id into a user id on purpose. The closing `}` ends `main`.",
            typescript: "Both calls work, because both names are just numbers.",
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
            note: "`UserId` is a tiny wrapper around one number. It is its own type, so you cannot mix it up with a plain number by accident. It does not cost extra when the program runs.",
            typescript: "A TypeScript nickname for number disappears when the program runs. Rust keeps `UserId` as its own type.",
          },
          {
            from: 3,
            to: 3,
            note: "`OrderId` is a different wrapper, even though it also holds a whole number. Rust will not let you use one where the other is expected.",
            typescript: "If both are nicknames for number, TypeScript treats them as the same thing.",
          },
          {
            from: 5,
            to: 7,
            note: "This function only accepts a `UserId`. `id.0` reads the number inside the wrapper, and `format!` builds the sentence.",
            typescript: "The function accepts the number nickname and builds the sentence with a template string.",
          },
          {
            from: 9,
            to: 9,
            note: "A Rust program starts at `main`.",
            typescript: "A TypeScript file can run code at the top.",
          },
          {
            from: 10,
            to: 11,
            note: "Rust works out the types from `UserId(...)` and `OrderId(...)`. It knows these two names are different kinds of id.",
            typescript: "You can skip the type labels. TypeScript still sees both values as numbers.",
          },
          {
            from: 12,
            to: 14,
            note: "The user id is handed to the function. The order id is printed on its own, because passing it to `format_id` would be rejected. The closing `}` ends `main`.",
            typescript: "Both calls work, because the two nicknames are the same number type.",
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
      "In TypeScript, `UserId` and `OrderId` are only nicknames for number. When the program runs, they are the same. Go and Rust keep them as different types, so you cannot mix them by accident.",
  },
  differences: {
    go: {
      summary: "Named types stay different from each other. Interfaces are matched by shape.",
      points: [
        "`type UserID int` creates a new named type. You need a conversion you write out, such as `UserID(orderID)`, to pass it where a `UserID` is expected.",
        "Two structs with the same fields are still different named types. Interfaces are the main way Go matches a value by its shape.",
        "Every type has a starting value: 0 for numbers, `false` for yes-or-no values, `\"\"` for strings, and `nil` for pointers (a stored address), slices, maps, and interfaces (a named list of methods).",
        "Working out the type happens with `:=`. The types of function inputs, and the type a function returns, are always written out.",
      ],
    },
    rust: {
      summary:
        "Structs, enums, and one-field wrappers are matched by name, and checked before the program runs.",
      points: [
        "A one-field wrapper puts an existing type inside a struct with one field, such as `struct UserId(u64)`. That gives it its own identity, and it costs nothing extra when the program runs.",
        "Rust will not turn one number type into another for you. Use `as`, or a conversion that checks the value, when the change is on purpose.",
        "Types of names inside a function are worked out. The line that defines a function always names its input types and the type it returns.",
        "A trait names shared behavior. Rust also limits which code is allowed to add that behavior to a type.",
      ],
    },
    caveat:
      "Matching by shape catches many mistakes about fields. Two names for the same TypeScript type can still be swapped, unless you add a brand, an extra hidden label that keeps them apart. A Go interface, a named list of methods, matches by shape. A Go named type, such as a struct, matches by name. Rust matches by name. Shared behavior in Rust comes from a trait, a named set of methods you add to a type.",
  },
  takeaways: [
    "A TypeScript type name documents a shape. It does not create a new type when the program runs.",
    "Go named types and Rust one-field wrappers make mixing ids by accident an error before the program runs.",
    "Letting the language work out types removes noise inside a function. Types you write on the function say what other code can rely on.",
    "Matching by shape checks what a value looks like. Matching by name checks what a value is.",
    "When two values must not be swapped, put that rule in the type instead of a comment.",
  ],
  exercise: {
    task: "Create `Meters` and `Feet` types in all three languages and write a function that accepts only `Meters`.",
    requirements: [
      "In TypeScript, use a branded type, a number with an extra hidden label, or a wrapper object, so a plain number cannot be passed by accident.",
      "In Go, define `type Meters float64` and `type Feet float64`. Show that you must convert on purpose.",
      "In Rust, use one-field wrapper structs and add a method that returns the value.",
      "Print one converted distance and say why you had to write the conversion out.",
    ],
    hint: "A TypeScript brand can be as small as `type Meters = number & { readonly __unit: \"meters\" }`. In Go, `Meters(feet * 0.3048)` is a conversion you write out. The language does not do it for you. In Rust, `struct Meters(f64);` and `meters.0` are enough.",
  },
  quiz: [
    {
      question: "What does `type UserId = number` create in TypeScript?",
      options: [
        "A separate type, still there when the program runs, that cannot be mixed with `number`",
        "Another name for `number` that is removed when the program runs",
        "A wrapper object around a number",
      ],
      correctIndex: 1,
      explanation:
        "A type name only gives an existing type another name. It is removed when TypeScript becomes JavaScript, so a `UserId` and an `OrderId` are both numbers when the program runs.",
    },
    {
      question: "Which Go line creates a separate named type?",
      options: ["`type UserID = int`", "`type UserID int`", "`var UserID int`"],
      correctIndex: 1,
      explanation:
        "`type UserID int` defines a new named type. `type UserID = int` is only another name. `var UserID int` creates a variable, not a type.",
    },
    {
      question: "What is the main benefit of Rust's one-field wrapper?",
      options: [
        "It makes the wrapped value unable to change",
        "It adds a check, while the program runs, every time you read the value",
        "It gives an existing type its own identity, and it costs nothing extra when the program runs",
      ],
      correctIndex: 2,
      explanation:
        "A struct with one field, such as `struct UserId(u64)`, is its own type, matched by name. The wrapper disappears when Rust builds the program, so you get a safer type without an extra object when the program runs.",
    },
  ],
};
