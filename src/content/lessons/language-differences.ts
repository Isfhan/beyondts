import type { Lesson } from "./types";

export const languageDifferences: Lesson = {
  slug: "language-differences",
  number: 2,
  title: "How Go and Rust differ from TypeScript",
  description:
    "Compare how these languages handle types, errors, and checks before runtime.",
  difficulty: "Beginner",
  minutes: 7,
  moduleId: "getting-started",
  learn: [
    "Why Go and Rust catch different mistakes before runtime",
    "How errors become return values instead of thrown errors",
    "How TypeScript matches by shape, and where Go and Rust use type names",
  ],
  typescript: {
    intro:
      "Start with a function that turns text into a number. TypeScript can check the code. It cannot know what a user typed.",
    points: [
      "Text from JSON or a text box is typed as `string`. You must check its contents at runtime.",
      "`Number(\"21\")` returns 21. `Number(\"nope\")` returns `NaN`. You must check for `NaN` yourself.",
      "Throwing an `Error` is common in TypeScript. The function type does not list this possible failure.",
      "TypeScript checks types, then removes them. The checks do not run with the JavaScript.",
    ],
  },
  comparison: {
    problem:
      "Double a number given as text. Valid input prints the result. Invalid input prints a clear error. None of the programs crash.",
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
            note: "Every Go file names its package. `main` marks a runnable program.",
            typescript: "TypeScript needs no package line.",
          },
          {
            from: 3,
            to: 6,
            note: "Import `fmt` for printing and `strconv` for number parsing. Go rejects unused imports.",
            typescript: "TypeScript can import files too. Number parsing is built in, so this example needs no import.",
          },
          {
            from: 8,
            to: 18,
            note: "`double` returns a whole number and an `error`. Check the error before using the number.",
            typescript: "A TypeScript function usually returns one value. It can throw an error. The caller uses `try` and `catch`.",
          },
          {
            from: 20,
            to: 30,
            note: "`inputs` is a growable slice. `range` visits each item. Each call to `double` still needs an error check.",
            typescript: "An array and a `for...of` loop do the same walk. An error appears only if the function throws.",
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
            note: "`double` reads the text without taking ownership. It returns a `Result`: a whole number or an error message. The error is part of the return value.",
            typescript: "The TypeScript type says this returns a number. It does not show the parse failure unless you add that information.",
          },
          {
            from: 4,
            to: 11,
            note: "`parse` turns text into a number. `map_err` makes a readable error. `?` returns that error early. `Ok` holds the successful value.",
            typescript: "`Number(...)` returns a number or `NaN`. The TypeScript example throws an error by hand. Rust returns the error as a value.",
          },
          {
            from: 13,
            to: 24,
            note: "`match` requires both success and error cases. Rust will not let you forget the error. Each case prints its result.",
            typescript: "`try` and `catch` can catch a thrown error. TypeScript does not force you to write them.",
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
      "All three handle the same inputs. TypeScript throws. Go returns an `error`. Rust returns a `Result` with the number or error. Later lessons cover errors.",
  },
  differences: {
    go: {
      summary: "Go returns expected failures as error values.",
      points: [
        "Functions often return `(value, error)`. The caller must check the error before using the value.",
        "Expected failures are not thrown. `panic` is for bugs the program cannot recover from.",
        "Go rejects unused names and imports. This also catches forgotten errors.",
        "Errors are normal values. You can wrap them, compare them, and add details.",
      ],
    },
    rust: {
      summary: "Rust puts failure in the return type. Then it checks every path.",
      points: [
        "`Result<T, E>` has two forms: `Ok(T)` and `Err(E)`.",
        "`?` returns an `Err` early. The code shows this return. Nothing is thrown.",
        "`map_err` turns a `ParseIntError` into a `String`. The program needs one error type.",
        "Rust has no `null`. `Option<T>` marks a value that may be missing.",
      ],
    },
    caveat:
      "Go and Rust compile before runtime. TypeScript becomes JavaScript and runs in an engine. This difference affects speed and deployment, not language quality.",
  },
  takeaways: [
    "Go and Rust return expected failures as values. They do not throw these failures.",
    "TypeScript checks your written types. Data from outside still needs a runtime check. Go and Rust also need checks for external data.",
    "Go interfaces match by shape, like TypeScript types. Go structs and Rust types match by name. Rust traits define shared behavior.",
    "Go and Rust can reject unused imports and names. Expect more comments from the checker.",
  ],
  exercise: {
    task: "Write a function that reads an age from text in all three languages. Report an error if it is not a positive whole number.",
    requirements: [
      "Accept \"34\". Reject \"old\" and \"-2\".",
      "Print the age if valid. Print a short message if not.",
      "Throw in TypeScript. Return an error in Go. Use `Result` in Rust.",
      "Do not use `panic` in Go or `unwrap` in Rust for bad input.",
    ],
    hint: "Parse first, then check the range. Go can return `(int, error)`. Rust `?` returns errors early; a later check can return `Err`. TypeScript needs `try`/`catch`.",
  },
  quiz: [
    {
      question: "What does Rust's `parse::<i32>()` return for text that is not a number?",
      options: [
        "`null`",
        "A `Result` holding an error",
        "It throws an error",
      ],
      correctIndex: 1,
      explanation:
        "`parse` returns `Result<i32, ParseIntError>`. It does not throw. The caller must handle the error or choose to call `unwrap`.",
    },
    {
      question:
        "How does Go report an expected failure, such as bad input?",
      options: [
        "By throwing an error",
        "By returning an error value with the result",
        "By printing an error and continuing with bad data",
      ],
      correctIndex: 1,
      explanation:
        "Go uses error values for expected failures. The caller checks them. `panic` is for bugs or problems the program cannot recover from.",
    },
    {
      question:
        "Which statement about TypeScript checks before runtime is right?",
      options: [
        "TypeScript keeps all type checks active at runtime",
        "TypeScript removes types. External data still needs a runtime check",
        "TypeScript can check JSON only after Go reads it",
      ],
      correctIndex: 1,
      explanation:
        "Types disappear when TypeScript becomes JavaScript. A typed name can still hold bad data at runtime. You must check data when it enters the program.",
    },
  ],
};
