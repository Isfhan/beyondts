import type { Lesson } from "./types";

export const generics: Lesson = {
  slug: "generics",
  number: 14,
  title: "Generics in all three languages",
  description:
    "Write code for more than one type. See how each language limits those types and builds the code.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language writes a placeholder for a type",
    "What a type limit allows inside the generic code",
    "Why a TypeScript generic disappears, while Rust builds a separate copy for each type",
  ],
  typescript: {
    intro:
      "TypeScript generics reuse code across types. Without a limit, you can only pass `T` around or compare it with `===`. The compiler removes it after checking.",
    points: [
      "`T extends number` allows addition. It does not create a `Number` object at runtime.",
      "A generic can be a function, class, interface, or type alias. A type alias is another name for a type.",
      "TypeScript usually infers `T` from the arguments. So `total([1, 2])` does not need `total<number>`.",
      "TypeScript builds no separate copy for each type. It removes the generic during the build.",
    ],
  },
  comparison: {
    problem:
      "Write one `total` function that adds numbers. TypeScript limits the item type. Go lists allowed number types. Rust requires traits that allow addition.",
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
            note: "The `package main` line marks this file as a runnable program.",
            typescript: "TypeScript files do not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` so the program can print.",
            typescript: "`console.log` is already built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`Number` limits allowed types; it is not a value. The `~` also allows named types based on `int` or `float64`.",
            typescript: "TypeScript uses `T extends number`. It checks this limit while you write, then removes it.",
          },
          {
            from: 9,
            to: 15,
            note: "`total` works for any `T` that fits `Number`. `sum` starts at `T`'s zero value. The loop adds each item.",
            typescript: "TypeScript uses `total<T extends number>` with `reduce`. It removes the type argument at build time.",
          },
          {
            from: 17,
            to: 20,
            note: "`main` starts the program with an `int` slice. Type inference sets `T` to `int`, so Go uses the `total` version for `int`.",
            typescript: "TypeScript infers `T` as `number` from the array. This check has no runtime effect.",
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
            note: "Import `Add` so the limit on `T` can require addition. A trait lists actions a type must support.",
            typescript: "TypeScript allows `+` on numbers without an import.",
          },
          {
            from: 3,
            to: 5,
            note: "`total` works for any `T` that supports addition, copying, and a default value. The `where` block lists these limits.",
            typescript: "TypeScript uses `T extends number`. It checks that `T` works with `+` while you write.",
          },
          {
            from: 6,
            to: 7,
            note: "`sum` starts at `T::default()`. For a number, this is 0. The `Default` limit allows this call.",
            typescript: "TypeScript's `reduce` starts with the number `0`.",
          },
          {
            from: 8,
            to: 10,
            note: "The loop borrows each value. `*value` copies the number before adding it. The closing `}` ends the loop.",
            typescript: "TypeScript's `reduce` callback adds each number directly.",
          },
          {
            from: 11,
            to: 12,
            note: "The last expression is the return value, here `sum`. The closing `}` ends `total`.",
            typescript: "TypeScript returns the value from `reduce`.",
          },
          {
            from: 14,
            to: 16,
            note: "`main` starts the program and calls `total` with `i32` values. Rust builds a separate `total` copy for `i32` before runtime.",
            typescript: "TypeScript infers `T` as `number`. The type check has no runtime effect.",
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
      "All three print 60. TypeScript checks types while you write. Go may share code or build a copy. Rust builds a separate copy for each type before runtime.",
  },
  differences: {
    go: {
      summary: "Go limits a type parameter with an interface. It can list allowed types and require methods.",
      points: [
        "A limit is an interface. A list such as `~int | ~float64` names the allowed types.",
        "The `~` includes named types based on an allowed type. So `type Celsius float64` can use these number operations.",
        "A method cannot add its own type parameter. An operator such as `+` must work for every allowed type.",
        "Go checks type arguments while you write. At runtime, it does not carry them like a Java generic.",
      ],
    },
    rust: {
      summary: "Rust checks generic types against trait limits. Then it builds a separate copy for each type.",
      points: [
        "`T: Add<Output = T> + Copy` states which actions the function body can use.",
        "Rust builds a real version for each type. A generic call does not look up the method at runtime.",
        "A `where` block makes long limits easier to read. An associated type can state a relationship such as `Output = T`.",
        "A const generic can stand for an array length or another compile-time value. Use `dyn Trait` for runtime method choice.",
      ],
    },
    caveat:
      "TypeScript removes generics; JavaScript has one number type. Go may share code or copy per type. Rust copies per type, which can slow builds and grow programs.",
  },
  takeaways: [
    "A generic parameter is a type placeholder. It is not a runtime value.",
    "A limit states which actions the generic code can use.",
    "TypeScript removes generics during the build. Rust builds a copy per type. Go uses a list of allowed types.",
    "Let the compiler infer the type when the call is clear. Write it yourself when inference is not enough.",
    "Start with one type. Add a generic only when the same logic must work for other types.",
  ],
  exercise: {
    task: "Write a `largest` function that works for several number types. Compare how each language limits the type.",
    requirements: [
      "TypeScript: limit the items to `number` and return a `number`.",
      "Go: define a limit that allows number types. Return the same type.",
      "Rust: require the comparison and copy traits used by the loop.",
      "Return the largest value from `[4, 9, 2]` and print it.",
      "Explain what happens when the list is empty.",
    ],
    hint: "Handle an empty list with `T | undefined` in TypeScript, `(T, bool)` in Go, or `Option<T>` in Rust. You can also return zero or require a non-empty list.",
  },
  quiz: [
    {
      question: "What happens to a TypeScript generic's type argument at runtime?",
      options: [
        "It is removed",
        "It is stored on every value",
        "It is checked again before each call",
      ],
      correctIndex: 0,
      explanation:
        "TypeScript checks generics while you write. The running JavaScript has no type argument and no extra runtime check.",
    },
    {
      question: "What does `~int` mean in a Go type limit?",
      options: [
        "Only the exact built-in `int` type",
        "Any pointer to an `int`",
        "`int` and named types based on `int`",
      ],
      correctIndex: 2,
      explanation:
        "The `~` includes types based on `int`, such as `type Count int`. Without it, only the exact `int` type matches.",
    },
    {
      question: "What does Rust do with a generic function before runtime?",
      options: [
        "Checks the trait limit at runtime",
        "Builds a separate version for each real type",
        "Turns the generic into a trait object",
      ],
      correctIndex: 1,
      explanation:
        "Rust builds real code for each type you use. This makes calls fast, but it can increase build time and program size.",
    },
  ],
};
