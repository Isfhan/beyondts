import type { Lesson } from "./types";

export const errorHandling: Lesson = {
  slug: "error-handling",
  number: 15,
  title: "Error handling: exceptions, errors and Result",
  description:
    "How TypeScript throws errors, Go returns them, and Rust passes them back with `?`.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "intermediate-concepts",
  learn: [
    "Why a thrown TypeScript error does not show up in the function's type",
    "How Go returns and checks errors without throwing",
    "How Rust uses `Result`, an answer that is either success or an error, and `?` to pass a failure back",
  ],
  typescript: {
    intro:
      "TypeScript has no error return type. A function returns its value or throws. The caller uses `try` and `catch`. The type does not list possible failures.",
    points: [
      "A thrown value leaves the function and its callers until a `catch` handles it.",
      "In strict mode, a caught error has type `unknown`. Check its type before reading `message`.",
      "A return type such as `number | Error` can hold either value. Every caller must check which one it got.",
      "`finally` runs after success or a throw. Use it for cleanup.",
    ],
  },
  comparison: {
    problem:
      "Read a positive whole number and divide 100 by it. Try a valid value and zero. Compare how each language reports the failure.",
    code: {
      typescript: {
        filename: "divide.ts",
        code: `function parse(input: string): number {
  const value = Number(input);
  const isInt = Number.isInteger(value);
  const valid = isInt && value > 0;
  if (!valid) {
    throw new Error("must be positive");
  }
  return value;
}

function run(input: string): void {
  try {
    const value = parse(input);
    console.log(100 / value);
  } catch (error) {
    console.log((error as Error).message);
  }
}

run("4");
run("0");`,
        output: "25\nmust be positive",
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
            to: 7,
            note: "Import `errors` to create a named error, `fmt` to print, and `strconv` to parse text as a number.",
            typescript: "TypeScript provides errors and number handling without imports.",
          },
          {
            from: 9,
            to: 11,
            note: "`ErrPositive` is a sentinel error that callers can compare. Use `errors.Is` to find it inside a wrapped error.",
            typescript: "TypeScript creates an `Error` when `throw` runs. It has no package-level sentinel unless you create one.",
          },
          {
            from: 13,
            to: 14,
            note: "`parse` returns an `int` and an `error`. `Atoi` reports text that is not a number. The next check rejects non-positive values.",
            typescript: "TypeScript's `parse` returns a number. It throws on failure instead of returning an error value.",
          },
          {
            from: 15,
            to: 17,
            note: "Both failures return `ErrPositive`. The caller must check the error before using the number.",
            typescript: "TypeScript's `throw` exits at once. `try` and `catch` handle the failure.",
          },
          {
            from: 18,
            to: 19,
            note: "Success returns the number and `nil`, meaning no error. The closing `}` ends `parse`.",
            typescript: "TypeScript returns the number directly. It has no second error value.",
          },
          {
            from: 21,
            to: 24,
            note: "`main` starts the program and loops over two inputs. Each `parse` call returns a number and an error.",
            typescript: "TypeScript writes two calls. Each call has its own `try` and `catch`.",
          },
          {
            from: 25,
            to: 28,
            note: "An error is printed, and `continue` skips division. The loop then tries the next input.",
            typescript: "TypeScript's `catch` prints the message. The function then returns.",
          },
          {
            from: 29,
            to: 31,
            note: "Without an error, the program divides and prints. The last `}` ends `main`.",
            typescript: "TypeScript reaches this step only when `parse` returns without throwing.",
          },
        ],
        code: `package main

import (
    "errors"
    "fmt"
    "strconv"
)

var ErrPositive = errors.New(
    "must be positive",
)

func parse(input string) (int, error) {
    value, err := strconv.Atoi(input)
    if err != nil || value <= 0 {
        return 0, ErrPositive
    }
    return value, nil
}

func main() {
    inputs := []string{"4", "0"}
    for _, input := range inputs {
        value, err := parse(input)
        if err != nil {
            fmt.Println(err)
            continue
        }
        fmt.Println(100 / value)
    }
}`,
        output: "25\nmust be positive",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`ParseResult` names `Result<i32, String>`. `Result` holds either a success value or an error. Both appear in the return type.",
            typescript: "TypeScript keeps failure outside the return type unless you use a union such as `number | Error`.",
          },
          {
            from: 3,
            to: 5,
            note: "`parse` borrows the text and returns `ParseResult`. The caller must handle both success and error.",
            typescript: "TypeScript's `parse` throws on failure. The caller uses `try` and `catch`.",
          },
          {
            from: 4,
            to: 8,
            note: "The parser returns a `Result`. `map_err` converts its error to a message. `?` returns early if the result is an error.",
            typescript: "If TypeScript's `Number` returns `NaN`, the explicit check throws.",
          },
          {
            from: 9,
            to: 13,
            note: "A non-positive number returns `Err` before the final `Ok`. This skips the success return.",
            typescript: "TypeScript throws in the `if (!valid)` branch before the normal return.",
          },
          {
            from: 14,
            to: 15,
            note: "A valid number is wrapped in `Ok` and returned. The closing `}` ends `parse`.",
            typescript: "TypeScript returns a valid number directly.",
          },
          {
            from: 17,
            to: 19,
            note: "`main` starts the program and loops over the inputs. Each `match` handles `Ok` and `Err` separately.",
            typescript: "TypeScript puts each call inside `try` and `catch`.",
          },
          {
            from: 20,
            to: 22,
            note: "The `Ok` branch divides and prints. The closing `}` ends the branch.",
            typescript: "TypeScript's `try` block prints the division result.",
          },
          {
            from: 23,
            to: 25,
            note: "The `Err` branch prints the message. The closing `}` ends the branch.",
            typescript: "TypeScript's `catch` block prints the message.",
          },
          {
            from: 26,
            to: 28,
            note: "The closing braces end the `match`, the `for` loop, and `main`.",
            typescript: "TypeScript has no `match` or surrounding loop for these calls.",
          },
        ],
        code: `type ParseResult = Result<i32, String>;

fn parse(input: &str) -> ParseResult {
    let value = input
        .parse::<i32>()
        .map_err(|_| {
            "not a number".to_string()
        })?;
    if value <= 0 {
        return Err(
            "must be positive".into(),
        );
    }
    Ok(value)
}

fn main() {
    for input in ["4", "0"] {
        match parse(input) {
            Ok(v) => {
                println!("{}", 100 / v);
            }
            Err(error) => {
                println!("{}", error);
            }
        }
    }
}`,
        output: "25\nmust be positive",
      },
    },
    note:
      "TypeScript throws for bad input but types the result as `number`. Go returns an error to check. Rust uses `Result`; `?` returns an error without `catch`.",
  },
  differences: {
    go: {
      summary: "An error is a normal value returned next to the result.",
      points: [
        "Check `err` right away. The usual pattern is `if err != nil { return ... }`.",
        "Wrap an error with `%w` to add context. Use `errors.Is` or `errors.As` to inspect the wrapped chain.",
        "A sentinel error is a named error you can compare. Use it when the condition stays the same. A custom error type can carry more fields.",
        "`panic` is for programmer mistakes. Do not use it for expected bad input.",
      ],
    },
    rust: {
      summary: "`Result` puts failure in the return type. `?` returns an error early.",
      points: [
        "`Result<T, E>` is an enum with `Ok` and `Err` cases. It holds success or failure. The caller must handle both.",
        "`?` returns early with `Err` when the value is `Err`. The function's return type must support that error.",
        "Use a custom error enum when callers must tell different failures apart. Give each failure its own case.",
        "Use `panic` for bugs or broken assumptions. Put failures you can recover from in `Result`.",
      ],
    },
    caveat:
      "TypeScript types omit exceptions. Go lets you ignore errors. Rust's `must_use` warns on ignored `Result`. Crashes, low memory, and unawaited promises remain.",
  },
  takeaways: [
    "Go returns an error value. Rust returns `Result`. TypeScript throws or returns a union that holds a value or error.",
    "Check errors where you call the function. Do not assume someone higher up will catch a thrown error.",
    "Use Rust's `?` to return an error early. The error stays visible in the return type.",
    "Wrap a Go error with context. Then inspect it with `errors.Is` or `errors.As`.",
    "Use `panic` or a thrown error for bugs and impossible conditions, not expected input failures.",
  ],
  exercise: {
    task: "Write a `parsePort` function. It should take a string and return a port from 1 to 65535, or a clear error.",
    requirements: [
      "TypeScript: throw or return a union of the value and error. Make every caller handle failure.",
      "Go: return `(int, error)`. Wrap a named error with the bad input so callers can compare it.",
      "Rust: return `Result<u16, String>` and use `?` in a second helper.",
      "Test a valid port, zero, and text that is not a number.",
      "Print one success line and two failure lines.",
    ],
    hint: "Parse a whole number, then check the range. Go's `strconv.Atoi` can return an error. Rust's `parse::<u16>()` rejects negatives. Convert its error to a message.",
  },
  quiz: [
    {
      question: "What does a Go function usually return when an operation can fail?",
      options: [
        "Only the result, with a thrown error to catch",
        "The result and an error value",
        "One shared error flag for the whole program",
      ],
      correctIndex: 1,
      explanation:
        "Go functions can return several values. The caller checks the error before trusting the result.",
    },
    {
      question: "What does the `?` operator do in Rust?",
      options: [
        "It stops the program on every error",
        "It returns right away with `Err` when the `Result` is `Err`",
        "It turns the error into a string on its own",
      ],
      correctIndex: 1,
      explanation:
        "`?` unwraps `Ok` from `Result` and continues. If the value is `Err`, it returns that error early. The return type must support the error.",
    },
    {
      question: "In strict TypeScript, what type does a caught error have?",
      options: ["The type `Error`", "The type `unknown`", "The type `any`"],
      correctIndex: 1,
      explanation:
        "With `useUnknownInCatchVariables`, the `catch` variable has type `unknown`. Check its type before reading properties such as `message`.",
    },
  ],
};
