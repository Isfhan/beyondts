import type { Lesson } from "./types";

export const errorHandling: Lesson = {
  slug: "error-handling",
  number: 15,
  title: "Error handling: exceptions, errors and Result",
  description:
    "Throw, return, propagate: how failure changes the shape of a function signature.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "intermediate-concepts",
  learn: [
    "Why a thrown TypeScript error is invisible in the function type",
    "How Go returns and checks errors without exceptions",
    "How Rust uses Result and ? to propagate failure",
  ],
  typescript: {
    intro:
      "TypeScript has no error return type. A function either returns its declared value or throws, and the caller discovers failure through try/catch. That keeps the happy path short, but the signature does not tell you which failures are possible.",
    points: [
      "A thrown value unwinds the stack until a catch handles it.",
      "In strict mode a caught error is unknown; narrow it before reading message.",
      "A union return such as number | Error makes failure visible in the type but pushes checks to every caller.",
      "finally runs whether the try block succeeds or throws, which is useful for cleanup.",
    ],
  },
  comparison: {
    problem:
      "Parse a positive integer and divide 100 by it. Test a valid value and zero, and compare how each language reports the failure.",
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
            note: "Declares an executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 7,
            note: "Imports `errors` for the sentinel, `fmt` for output and `strconv` for parsing.",
            typescript: "Error and number handling are built into the runtime and globals.",
          },
          {
            from: 9,
            to: 11,
            note: "`ErrPositive` is a sentinel error value. Callers can compare it or use `errors.Is` after wrapping.",
            typescript: "An Error instance is created only when the throw runs; there is no package-level sentinel by default.",
          },
          {
            from: 13,
            to: 14,
            note: "`parse` returns both an int and an error. `Atoi` reports invalid text; the range check reports non-positive values.",
            typescript: "`parse` returns a number and throws instead of returning a second value.",
          },
          {
            from: 15,
            to: 17,
            note: "Both failure cases return the sentinel. Go callers must inspect the error before using the value.",
            typescript: "The throw exits immediately and the try/catch handles the failure.",
          },
          {
            from: 18,
            to: 19,
            note: "A successful parse returns the value and a nil error. The closing brace ends `parse`.",
            typescript: "A normal return exits the function; no error value exists.",
          },
          {
            from: 21,
            to: 24,
            note: "`main` iterates two inputs. Each call returns a value and an error.",
            typescript: "The two calls are made explicitly and each has its own try/catch.",
          },
          {
            from: 25,
            to: 28,
            note: "The error branch prints the error and continues to the next input. `continue` skips the division.",
            typescript: "The catch block logs the message and the function returns.",
          },
          {
            from: 29,
            to: 31,
            note: "The success branch divides and prints. The final brace ends `main`.",
            typescript: "The success branch runs only when the parse returns normally.",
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
            note: "`ParseResult` aliases `Result<i32, String>`. Success and failure are both part of the return type.",
            typescript: "The failure is outside the function type unless you model a union return.",
          },
          {
            from: 3,
            to: 5,
            note: "`parse` takes a borrowed string and returns ParseResult. The caller must handle both variants.",
            typescript: "The function throws, so the caller uses try/catch instead.",
          },
          {
            from: 4,
            to: 8,
            note: "The parser returns a Result. `map_err` converts its error to a message, and `?` returns early on failure.",
            typescript: "A failed Number conversion becomes NaN, and the explicit check throws.",
          },
          {
            from: 9,
            to: 13,
            note: "The range check returns a second error variant. The early return skips the final Ok.",
            typescript: "The `if (!valid)` branch throws before the return.",
          },
          {
            from: 14,
            to: 15,
            note: "A valid value is wrapped in Ok and returned. The closing brace ends `parse`.",
            typescript: "A valid value is returned directly.",
          },
          {
            from: 17,
            to: 19,
            note: "`main` iterates the inputs and matches on each Result. There is no exception to catch.",
            typescript: "Each call is wrapped in try/catch.",
          },
          {
            from: 20,
            to: 22,
            note: "The Ok arm divides and prints. The closing brace ends the arm.",
            typescript: "The try block prints the quotient.",
          },
          {
            from: 23,
            to: 25,
            note: "The Err arm prints the message. The closing brace ends the arm.",
            typescript: "The catch block prints the message.",
          },
          {
            from: 26,
            to: 28,
            note: "The closing braces end the match, the for loop and `main`.",
            typescript: "There is no enclosing match or loop.",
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
      "TypeScript throws only when the invalid branch runs; the function signature still says number. Go returns an error value on every call that can fail, and the caller checks it. Rust encodes success and failure in Result, and `?` propagates an Err without a catch block.",
  },
  differences: {
    go: {
      summary: "Errors are ordinary values returned alongside the result.",
      points: [
        "Check `err` immediately. The idiomatic pattern is `if err != nil { return ... }`.",
        "Wrap errors with `%w` to add context; `errors.Is` and `errors.As` inspect the chain.",
        "Sentinel errors work for stable conditions; custom error types carry structured data.",
        "Panic is for unrecoverable programmer errors, not expected input validation.",
      ],
    },
    rust: {
      summary: "Result makes failure part of the type, and ? makes propagation concise.",
      points: [
        "`Result<T, E>` is an enum with Ok and Err. The caller must handle both.",
        "`?` returns early with Err when the value is Err; the function's return type must be compatible.",
        "Use a custom error enum when callers need to distinguish failure kinds.",
        "Panic is for bugs and broken invariants; recoverable failures belong in Result.",
      ],
    },
    caveat:
      "TypeScript exceptions are not typed in the signature, and a catch variable is unknown under strict mode. Go errors can be ignored, though linters discourage it. Rust's Result is marked must_use, so ignoring it produces a warning unless you explicitly discard it. None of these systems prevents every failure: process crashes, out-of-memory errors and abandoned promises still need separate handling.",
  },
  takeaways: [
    "Go returns errors; Rust returns Result; TypeScript throws or models a union.",
    "Check errors at the call site instead of hoping an exception is caught somewhere above.",
    "Use `?` in Rust to keep propagation short without hiding the failure type.",
    "Wrap Go errors with context, then inspect them with `errors.Is` or `errors.As`.",
    "Reserve panic and thrown programmer errors for conditions that should never happen.",
  ],
  exercise: {
    task: "Write a `parsePort` function that accepts a string and returns a port from 1 to 65535, or a clear failure.",
    requirements: [
      "TypeScript: choose throwing or a union return, then make every call site handle it.",
      "Go: return `(int, error)` and wrap a sentinel error with the invalid input.",
      "Rust: return `Result<u16, String>` and use `?` in a second helper.",
      "Test a valid port, zero and non-numeric input.",
      "Print one success line and two failure lines.",
    ],
    hint: "Parse to an integer first, then range-check. In Go, `strconv.Atoi` returns both steps. In Rust, `parse::<u16>()` rejects negatives automatically; map the error to a message.",
  },
  quiz: [
    {
      question: "What does a Go function normally return when an operation can fail?",
      options: [
        "Only the result; the caller catches an exception",
        "The result and an error value",
        "A global error flag",
      ],
      correctIndex: 1,
      explanation:
        "Go uses multiple return values. The caller checks the error before trusting the result.",
    },
    {
      question: "What does the ? operator do in Rust?",
      options: [
        "Panics on every error",
        "Returns early with Err when the Result is Err",
        "Converts the error to a string automatically",
      ],
      correctIndex: 1,
      explanation:
        "`?` unwraps Ok and continues, or returns the Err to the caller. The function's return type must be compatible.",
    },
    {
      question: "In strict TypeScript, what is the type of a caught error?",
      options: ["Error", "unknown", "any"],
      correctIndex: 1,
      explanation:
        "With `useUnknownInCatchVariables`, the catch variable is unknown. Narrow it before reading properties such as message.",
    },
  ],
};
