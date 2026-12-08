import type { Lesson } from "./types";

export const languageDifferences: Lesson = {
  slug: "language-differences",
  number: 2,
  title: "How Go and Rust differ from TypeScript",
  description:
    "Three languages, three ways to treat types, errors and the compile step.",
  difficulty: "Beginner",
  minutes: 7,
  moduleId: "getting-started",
  learn: [
    "Why Go and Rust catch different mistakes before the program starts",
    "How errors become return values instead of exceptions",
    "Where TypeScript's structural typing differs from Go and Rust",
  ],
  typescript: {
    intro:
      "Start with a function that parses text into a number. In TypeScript this is a small exercise in runtime checks: the type system cannot know what a user typed into an input.",
    points: [
      "A value from JSON or a text field is typed as string, but its contents are unknown until you validate them.",
      "Number(\"21\") produces 21. Number(\"nope\") produces NaN, which you have to check yourself.",
      "Throwing an Error is normal in TypeScript, but the function's type signature does not mention that it can fail.",
      "The compiler checks your code, then strips the types away. The checks do not exist at runtime.",
    ],
  },
  comparison: {
    problem:
      "Double a number that arrives as text. Valid input prints the result. Invalid input prints a readable error. All three versions handle both cases without crashing.",
    code: {
      typescript: {
        filename: "double.ts",
        code: `function double(input: string): number {
  const value = Number(input);

  if (Number.isNaN(value)) {
    throw new Error(
      \`"\${input}" is not a number\`,
    );
  }

  return value * 2;
}

try {
  console.log(double("21"));
  console.log(double("nope"));
} catch (error) {
  console.log((error as Error).message);
}`,
        output: `42
"nope" is not a number`,
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Every Go file starts with a package. `main` means the result is an executable program.",
            typescript: "TypeScript files are modules by default; there is no package statement.",
          },
          {
            from: 3,
            to: 6,
            note: "Import the formatting package and the string-to-integer parser. Unused imports are compile errors.",
            typescript: "TypeScript can import modules, but `Number(...)` is built in; no `strconv` import is needed.",
          },
          {
            from: 8,
            to: 18,
            note: "The function returns two values: an int and an error. `strconv.Atoi` may fail, so the error is checked before returning a result.",
            typescript: "A function returns one value and throws on failure. The caller handles it with try/catch.",
          },
          {
            from: 20,
            to: 30,
            note: "A slice holds the inputs, and `range` loops over them. The second return value is still checked at every call site.",
            typescript: "An array and a for...of loop are the closest equivalent. Only the thrown error crosses the function boundary.",
          },
        ],
        code: `package main

import (
    "fmt"
    "strconv"
)

func double(input string) (int, error) {
    value, err := strconv.Atoi(input)
    if err != nil {
        return 0, fmt.Errorf(
            "%q is not a number",
            input,
        )
    }

    return value * 2, nil
}

func main() {
    inputs := []string{"21", "nope"}
    for _, input := range inputs {
        result, err := double(input)
        if err != nil {
            fmt.Println(err)
            continue
        }
        fmt.Println(result)
    }
}`,
        output: `42
"nope" is not a number`,
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "The function takes borrowed text and returns a `Result`: either an `i32` or a `String` error. Failure is part of the type.",
            typescript: "The signature returns a number only. Failure is not represented in the type unless you add a union.",
          },
          {
            from: 4,
            to: 11,
            note: "`parse` turns text into an `i32`. `map_err` converts its error into a readable string, `?` returns early on failure, and `Ok` wraps success. `format!` uses the `:?` debug format to quote the input.",
            typescript: "`Number(...)` returns a number or `NaN`; the example throws an Error manually. Rust makes the error branch a value.",
          },
          {
            from: 13,
            to: 24,
            note: "`match` requires both `Ok` and `Err` branches, so the compiler makes you handle failure. Each branch prints the value or message.",
            typescript: "A try/catch can catch the thrown error, but the compiler does not require it.",
          },
        ],
        code: `fn double(
    input: &str,
) -> Result<i32, String> {
    let value: i32 = input
        .parse()
        .map_err(|_| format!(
            "{input:?} is not a number"
        ))?;

    Ok(value * 2)
}

fn main() {
    for input in ["21", "nope"] {
        match double(input) {
            Ok(value) => {
                println!("{value}");
            }
            Err(message) => {
                println!("{message}");
            }
        }
    }
}`,
        output: `42
"nope" is not a number`,
      },
    },
    note:
      "The programs handle the same two inputs, but their failure types are not equivalent. TypeScript uses a thrown exception that can escape any call. Go returns an error object. Rust returns a typed Result. Lesson 15 goes deeper into propagation and custom error types.",
  },
  differences: {
    go: {
      summary: "Go refuses to hide expected failure inside the call.",
      points: [
        "Functions commonly return (value, error). The caller must look at the error before using the value.",
        "There are no exceptions for normal failures. panic exists, but it is reserved for unrecoverable bugs.",
        "The compiler rejects unused variables and imports. That strictness keeps dead code and forgotten error values from piling up.",
        "Errors are ordinary values, so you can wrap them, compare them and add context.",
      ],
    },
    rust: {
      summary: "Rust makes failure part of the return type, then checks every branch.",
      points: [
        "Result<T, E> is an enum with exactly two shapes: Ok(T) or Err(E).",
        "The ? operator returns early when a Result is Err. It is explicit in the source: no invisible exception is thrown.",
        "map_err converts a ParseIntError into a String message, because this small program wants one error type.",
        "There is no null in Rust. When a value may be absent, the type says so with Option<T>.",
      ],
    },
    caveat:
      "Go and Rust are both ahead-of-time compiled, while TypeScript is compiled to JavaScript and then optimized by a JIT at runtime. That difference matters for deployment and performance, but it is not a moral ranking. TypeScript's runtime model gives you an enormous ecosystem and fast iteration.",
  },
  takeaways: [
    "In Go and Rust, failure is visible in the function signature, not hidden behind a throw.",
    "TypeScript can check a type annotation, but runtime data still needs validation. The same is true in Go and Rust at I/O boundaries.",
    "Go's interfaces are structural like TypeScript's, but its structs are nominal. Rust's traits and types are nominal.",
    "Compiled languages can reject unused imports and variables. Expect the compiler to participate more actively in code review.",
  ],
  exercise: {
    task: "Write an age parser in all three languages. It should accept a string and return an error when the value is not a positive integer.",
    requirements: [
      "Accept values such as \"34\" and reject values such as \"old\" or \"-2\".",
      "Print the age when valid and a short message when invalid.",
      "Use a thrown error in TypeScript, an error return in Go and Result in Rust.",
      "Do not use panic in Go or unwrap in Rust for the invalid input.",
    ],
    hint: "Parse first, then validate the range. In Go, a function can return (int, error). In Rust, ? will return early from parse, and a second check can return your own Err. In TypeScript, the thrown error needs a try/catch at the call site.",
  },
  quiz: [
    {
      question: "What does Rust's parse::<i32>() return when the input is invalid?",
      options: [
        "null",
        "A Result containing an error",
        "It throws an exception",
      ],
      correctIndex: 1,
      explanation:
        "parse returns Result<i32, ParseIntError>. Nothing is thrown. The caller must handle the Err variant or unwrap it deliberately.",
    },
    {
      question: "How does idiomatic Go normally report an expected failure such as invalid input?",
      options: [
        "By throwing an exception",
        "By returning an error value alongside the result",
        "By writing to stderr and continuing with garbage data",
      ],
      correctIndex: 1,
      explanation:
        "Go uses error values for expected failures. The caller checks the error. panic is for programmer errors and unrecoverable states, not routine input validation.",
    },
    {
      question: "Which statement about TypeScript and compile-time checking is accurate?",
      options: [
        "TypeScript keeps all type checks active at runtime",
        "TypeScript erases types, so external input still needs runtime validation",
        "TypeScript can only check JSON after it has been parsed by Go",
      ],
      correctIndex: 1,
      explanation:
        "Type annotations disappear after compilation. A typed variable can still receive invalid runtime data, so boundary validation remains your responsibility.",
    },
  ],
};
