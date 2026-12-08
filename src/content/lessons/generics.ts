import type { Lesson } from "./types";

export const generics: Lesson = {
  slug: "generics",
  number: 14,
  title: "Generics in all three languages",
  description:
    "Reusable code with type parameters, constraints and the trade-offs of each implementation.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language expresses a type parameter",
    "What a constraint or bound actually permits",
    "Why TypeScript generics disappear while Rust specializes them",
  ],
  typescript: {
    intro:
      "A TypeScript generic is a type parameter that is checked at compile time and erased at runtime. Constraints narrow what the parameter can do: a parameter constrained to number supports arithmetic, while an unconstrained parameter can only be passed around and compared with strict equality.",
    points: [
      "`T extends number` means T must be assignable to number; it does not create a runtime number wrapper.",
      "Generics work on functions, classes, interfaces and type aliases.",
      "Inference usually fills in type arguments, so `total([1, 2])` does not need `total<number>`.",
      "There is no specialized machine code per type; the generic is erased.",
    ],
  },
  comparison: {
    problem:
      "Write one total function that adds a list of numbers. TypeScript constrains the element type, Go defines a type set, and Rust lists the trait bounds the addition needs.",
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
            note: "Declares an executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` for output.",
            typescript: "`console.log` is built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`Number` is a constraint, not a value type. The tilde includes named types whose underlying type is int or float64.",
            typescript: "The equivalent constraint is `T extends number`, but it is structural and erased.",
          },
          {
            from: 9,
            to: 15,
            note: "`total` declares a type parameter `T` constrained by Number. `sum` starts at the zero value, and the range loop adds each value.",
            typescript: "`total<T extends number>` uses reduce and returns a number; the type argument is erased.",
          },
          {
            from: 17,
            to: 20,
            note: "`main` creates a concrete int slice. The compiler infers `T` as int and calls the instantiated function. The closing brace ends `main`.",
            typescript: "The array literal infers T as number at the call site.",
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
            note: "Brings the `Add` trait into scope so the bound can require addition.",
            typescript: "The `+` operator is available on numbers without an import.",
          },
          {
            from: 3,
            to: 5,
            note: "`total` has a type parameter `T` and a where clause. The bounds require addition, copying and a default zero value.",
            typescript: "`T extends number` constrains the parameter; arithmetic on T is checked structurally.",
          },
          {
            from: 6,
            to: 7,
            note: "The function body starts with a zero value. `T::default()` is available because Default is a bound.",
            typescript: "The reduce call starts with the literal 0.",
          },
          {
            from: 8,
            to: 10,
            note: "The loop borrows each value, and `*value` copies the number before adding it. The closing brace ends the loop.",
            typescript: "The reduce callback adds each number directly.",
          },
          {
            from: 11,
            to: 12,
            note: "The final expression returns the sum. The closing brace ends `total`.",
            typescript: "The return value of reduce is returned from the function.",
          },
          {
            from: 14,
            to: 16,
            note: "`main` calls the generic function with i32 literals. Rust monomorphizes a specialized version for i32 at compile time.",
            typescript: "The call infers T as number and the generic is erased.",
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
      "All three print 60, but the generic machinery differs. TypeScript checks the type argument and erases the generic. Go uses a constraint interface and instantiates the function for the concrete type. Rust monomorphizes the generic at compile time, producing a specialized function for i32 with no runtime type argument.",
  },
  differences: {
    go: {
      summary: "Type parameters use interface constraints and type sets.",
      points: [
        "A constraint is an interface. A union such as `~int | ~float64` describes the allowed type set.",
        "The tilde matches named types with the same underlying type, so `type Celsius float64` can use numeric operations.",
        "Methods cannot declare their own additional type parameters, and operators must be valid for every type in the set.",
        "Instantiation is checked at compile time; the runtime does not carry a type argument like a Java generic.",
      ],
    },
    rust: {
      summary: "Generics are checked by trait bounds and specialized during compilation.",
      points: [
        "A bound such as `T: Add<Output = T> + Copy` states exactly which operations the body may use.",
        "Monomorphization generates a concrete version per type, so generic calls have no runtime dispatch cost.",
        "Where clauses keep long bounds readable; associated types express relationships such as `Output = T`.",
        "Const generics cover array lengths and other compile-time values; dynamic dispatch requires `dyn Trait` instead.",
      ],
    },
    caveat:
      "TypeScript and Go generics are not specialized in the same way. TypeScript erases the type argument and JavaScript has one number type. Go checks a type set and generates shared or specialized code as an implementation detail. Rust's monomorphization is observable in compile time and binary size. Do not assume a generic function is free in every language.",
  },
  takeaways: [
    "A generic parameter is a placeholder for a type, not a runtime value.",
    "Constraints describe what operations are legal inside the generic function.",
    "TypeScript erases generics; Rust specializes them; Go uses type sets.",
    "Infer type arguments when the call is clear, and spell them out when it is not.",
    "Start with a concrete function; add generics when the same logic genuinely repeats across types.",
  ],
  exercise: {
    task: "Write a generic `largest` function for numbers and compare the constraint styles in all three languages.",
    requirements: [
      "TypeScript: constrain the element type to number and return a number.",
      "Go: define a numeric constraint and return the element type.",
      "Rust: require the comparison and copy bounds needed by the loop.",
      "Return the largest value from `[4, 9, 2]` and print it.",
      "Explain what happens when the slice is empty.",
    ],
    hint: "For an empty slice, decide on a contract first: return an Option/zero value or require a non-empty input. TypeScript can return `T | undefined`; Go can return `(T, bool)`; Rust can return `Option<T>`.",
  },
  quiz: [
    {
      question: "What happens to a TypeScript generic type argument at runtime?",
      options: [
        "It is erased",
        "It is stored on every value",
        "It is checked dynamically before each call",
      ],
      correctIndex: 0,
      explanation:
        "TypeScript generics are compile-time only. The emitted JavaScript has no type argument or runtime check.",
    },
    {
      question: "What does the `~int` term in a Go constraint mean?",
      options: [
        "Only the exact built-in int type",
        "Any pointer to an int",
        "The int type and named types whose underlying type is int",
      ],
      correctIndex: 2,
      explanation:
        "The tilde includes types with the same underlying type, such as a named `type Count int`. Without it, only the exact type would match.",
    },
    {
      question: "What is monomorphization in Rust?",
      options: [
        "Checking a trait at runtime",
        "Generating a specialized version of a generic for each concrete type",
        "Converting a generic into a trait object",
      ],
      correctIndex: 1,
      explanation:
        "The compiler generates concrete code for each instantiated type. That is why generic calls are fast but can increase compile time and binary size.",
    },
  ],
};
