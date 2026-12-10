import type { Lesson } from "./types";

export const generics: Lesson = {
  slug: "generics",
  number: 14,
  title: "Generics in all three languages",
  description:
    "The same code working for more than one type, the limits on those types, and what each language gives up to do it.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language writes a placeholder for a type",
    "What a limit on that placeholder actually allows",
    "Why a TypeScript generic disappears, while Rust builds a separate copy for each type",
  ],
  typescript: {
    intro:
      "A TypeScript generic is the same code working for more than one type. The placeholder for the type is checked while you write, then removed when the program runs. A limit narrows what the placeholder can do. A placeholder limited to `number` can be added. A placeholder with no limit can only be passed around and compared with `===`.",
    points: [
      "`T extends number` means `T` must be a kind of number. It does not wrap the value in a number object when the program runs.",
      "A generic can be a function, a class, an interface, or a type alias, another name for a type.",
      "The compiler usually works out the type from the values, so `total([1, 2])` does not need `total<number>`.",
      "There is no separate copy of the code for each type. The generic is removed when the program is built.",
    ],
  },
  comparison: {
    problem:
      "Write one `total` function that adds a list of numbers. TypeScript limits the item type. Go lists the number types that are allowed. Rust lists the actions the type must support so addition is allowed.",
    code: {
      typescript: {
        filename: "total.ts",
        code: `function total<T extends number>(
  values: T[],
): number {
  return values.reduce(
    (sum, value) => sum + value,
    0,
  );
}

console.log(total([10, 20, 30]));`,
        output: "60",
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
            note: "This brings in `fmt` so the program can print.",
            typescript: "`console.log` is already built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`Number` is a limit on which types are allowed, not a value you can create. The `~` also allows a named type whose real type underneath is `int` or `float64`.",
            typescript: "In TypeScript, the matching limit is `T extends number`. TypeScript checks that while you write, then the check is gone when the program runs.",
          },
          {
            from: 9,
            to: 15,
            note: "`total` is the same function for more than one type. `T` must fit the `Number` limit. `sum` starts at that type's zero value, the default for the type, and the loop adds each value.",
            typescript: "In TypeScript, `total<T extends number>` uses `reduce` and returns a number. The type argument is gone when the program runs.",
          },
          {
            from: 17,
            to: 20,
            note: "`main` is where the program starts. It creates a list of `int` values. The compiler works out that `T` is `int` from that list, then calls the version of `total` made for `int`. The last `}` ends `main`.",
            typescript: "In TypeScript, the array tells the language that `T` is `number`. It works that out from the values.",
          },
        ],
        code: `package main

import "fmt"

type Number interface {
    ~int | ~float64
}

func total[T Number](values []T) T {
    var sum T
    for _, value := range values {
        sum += value
    }
    return sum
}

func main() {
    values := []int{10, 20, 30}
    fmt.Println(total(values))
}`,
        output: "60",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "This brings the `Add` trait into the file, so the limit on `T` can require addition. A trait is a list of actions a type must be able to do.",
            typescript: "In TypeScript, `+` works on numbers with no import.",
          },
          {
            from: 3,
            to: 5,
            note: "`total` works for more than one type. `T` is the placeholder, and the `where` block lists the rules: `T` must support addition, must be copyable, and must have a default zero value.",
            typescript: "In TypeScript, `T extends number` limits the placeholder to numbers. TypeScript checks that you can use `+` on `T` by looking at the shape while you write.",
          },
          {
            from: 6,
            to: 7,
            note: "The sum starts at the type's default value, zero for a number. `T::default()` is allowed because `Default` is one of the rules.",
            typescript: "In TypeScript, the `reduce` call starts from the number `0`.",
          },
          {
            from: 8,
            to: 10,
            note: "The loop looks at each value without taking it. `*value` follows that pointer and copies the number before adding it. The closing `}` ends the loop.",
            typescript: "In TypeScript, the `reduce` callback adds each number directly.",
          },
          {
            from: 11,
            to: 12,
            note: "In Rust, the last expression is the value the function gives back. Here that is the sum. The closing `}` ends `total`.",
            typescript: "In TypeScript, the value `reduce` gives back is what the function returns.",
          },
          {
            from: 14,
            to: 16,
            note: "`main` is where the program starts. It calls `total` with `i32` number literals. Rust makes a separate copy of the function for `i32` before the program runs.",
            typescript: "In TypeScript, the call works out that `T` is `number` from the values. That type check is gone when the program runs.",
          },
        ],
        code: `use std::ops::Add;

fn total<T>(values: &[T]) -> T
where
    T: Add<Output = T> + Copy + Default,
{
    let mut sum = T::default();
    for value in values {
        sum = sum + *value;
    }
    sum
}

fn main() {
    println!("{}", total(&[10, 20, 30]));
}`,
        output: "60",
      },
    },
    note:
      "All three print 60. The shared function works differently underneath. TypeScript checks the type while you write, then forgets it when the program runs. Go checks that the type is a kind of number, then builds the function for that type. Rust builds a separate copy of the function for whole numbers before the program runs.",
  },
  differences: {
    go: {
      summary: "The placeholder for a type is limited by an interface, a promise about what something can do, and by a list of allowed types.",
      points: [
        "A limit is an interface. A list such as `~int | ~float64` names the types that are allowed.",
        "The `~` also matches a named type whose real type underneath is the same, so `type Celsius float64` can use number operations.",
        "A method cannot add its own extra type placeholder. An operator such as `+` must work for every type in the allowed list.",
        "Filling in the type is checked while you write. When the program runs, it does not carry the type argument the way a Java generic does.",
      ],
    },
    rust: {
      summary: "A generic is checked against trait limits, lists of actions the type must be able to do. The compiler then builds a separate copy for each type.",
      points: [
        "A limit such as `T: Add<Output = T> + Copy` states exactly which actions the function body may use.",
        "The compiler builds a real version for each type. A generic call does not look up the method when the program runs.",
        "A `where` block keeps a long list of limits easy to read. A type that belongs to the trait can name a relationship such as `Output = T`.",
        "A const generic can stand for an array length, or another value known while you write. If the program must pick the method while it runs, use `dyn Trait` instead.",
      ],
    },
    caveat:
      "TypeScript and Go do not build a generic in the same way. A generic is the same code working for more than one type. TypeScript removes the type argument, and JavaScript has one number type. Go checks the list of allowed types. It may share code or build a copy, and that choice is hidden. Rust builds a separate copy for each type. You can see that in how long the build takes and how big the program gets. A generic function is not free in every language.",
  },
  takeaways: [
    "A generic parameter is a placeholder for a type. It is not a value when the program runs.",
    "A limit describes which actions are allowed inside the generic function. A generic is the same code working for more than one type.",
    "TypeScript removes generics when the program is built. Rust builds a separate copy for each type. Go uses a list of allowed types.",
    "Let the compiler work out the type when the call is clear. Write the type yourself when it is not.",
    "Start with a function for one type. Add a generic when that same logic really repeats for other types.",
  ],
  exercise: {
    task: "Write a `largest` function that works for more than one number type, and compare how each language limits that type.",
    requirements: [
      "TypeScript: limit the item type to `number` and return a number.",
      "Go: define a limit that allows number types, and return that same type.",
      "Rust: require the comparison and copy actions the loop needs.",
      "Return the largest value from `[4, 9, 2]` and print it.",
      "Explain what happens when the list is empty.",
    ],
    hint: "For an empty list, decide the promise first. Return a value that might be missing, return the type's zero value, or require a list that is not empty. TypeScript can return `T | undefined`. Go can return `(T, bool)`. Rust can return `Option<T>`, a value that might be missing.",
  },
  quiz: [
    {
      question: "What happens to a TypeScript generic's type argument when the program runs?",
      options: [
        "It is removed",
        "It is stored on every value",
        "It is checked again before each call",
      ],
      correctIndex: 0,
      explanation:
        "A TypeScript generic, the same code working for more than one type, exists only while you write. The JavaScript that runs has no type argument and no extra check.",
    },
    {
      question: "What does `~int` mean in a Go limit on a type?",
      options: [
        "Only the exact built-in `int` type",
        "Any address that points at an `int`",
        "The `int` type, and named types whose real type underneath is `int`",
      ],
      correctIndex: 2,
      explanation:
        "The `~` includes types with the same real type underneath, such as `type Count int`. Without it, only the exact type would match.",
    },
    {
      question: "What does Rust do with a generic function, the same code for more than one type, before the program runs?",
      options: [
        "Checking a trait, a list of required actions, when the program runs",
        "Building a separate version of a generic for each real type",
        "Turning a generic into a trait object, a value you call through that list of actions",
      ],
      correctIndex: 1,
      explanation:
        "The compiler builds real code for each type you use. A generic is the same code working for more than one type. That is why these calls are fast, and why they can make the build slower and the program bigger.",
    },
  ],
};
