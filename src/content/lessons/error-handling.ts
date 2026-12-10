import type { Lesson } from "./types";

export const errorHandling: Lesson = {
  slug: "error-handling",
  number: 15,
  title: "Error handling: exceptions, errors and Result",
  description:
    "Throw, return, or pass the failure along. How a failure shows up in what a function says it returns.",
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
      "TypeScript has no error return type. A function either returns the value it promised or throws. The caller finds the failure with `try` and `catch`. The success path stays short. The function's type does not say which failures are possible.",
    points: [
      "A thrown value leaves the function, and the functions that called it, until a `catch` handles it.",
      "In strict mode, a caught error has the type `unknown`. Check what it is before you read `message`.",
      "A union return such as `number | Error` can be a number or an error. The failure is in the type, so every caller has to check it.",
      "`finally` runs whether the `try` block succeeds or throws. That is useful for cleanup.",
    ],
  },
  comparison: {
    problem:
      "Read a positive whole number and divide 100 by it. Try a valid value and zero, and compare how each language reports the failure.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 7,
            note: "These lines bring in `errors` for a named error you can compare against, `fmt` to print, and `strconv` to turn text into a number.",
            typescript: "Errors and number handling are already built in. You do not import them.",
          },
          {
            from: 9,
            to: 11,
            note: "`ErrPositive` is a sentinel: a named error you can compare against. Callers can compare it directly, or use `errors.Is` if it was put inside another error.",
            typescript: "In TypeScript, an `Error` is created only when the `throw` runs. There is no package-level named error to compare against unless you make one.",
          },
          {
            from: 13,
            to: 14,
            note: "`parse` returns two things: a whole number and an error. `Atoi` reports text that is not a number. The later check reports numbers that are not positive.",
            typescript: "In TypeScript, `parse` returns a number. On failure it throws, instead of returning a second value.",
          },
          {
            from: 15,
            to: 17,
            note: "Both failures return the named error. The caller must look at the error before using the number.",
            typescript: "In TypeScript, `throw` leaves the function right away. `try` and `catch` handle the failure.",
          },
          {
            from: 18,
            to: 19,
            note: "If it worked, the function gives back the number and `nil`, which means no error. The `}` ends `parse`.",
            typescript: "In TypeScript, a normal return leaves the function. There is no error value next to the number.",
          },
          {
            from: 21,
            to: 24,
            note: "`main` is where the program starts. It loops over two inputs. Each call returns a number and an error.",
            typescript: "In TypeScript, the two calls are written out one by one. Each has its own `try` and `catch`.",
          },
          {
            from: 25,
            to: 28,
            note: "If there is an error, this prints it and moves to the next input. `continue` skips the division.",
            typescript: "In TypeScript, the `catch` block prints the message, and the function returns.",
          },
          {
            from: 29,
            to: 31,
            note: "If there is no error, this divides and prints. The last `}` ends `main`.",
            typescript: "In TypeScript, the success path runs only when `parse` returns normally, without throwing.",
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
            note: "`ParseResult` is another name for `Result<i32, String>`. `Result` is an answer that is either success or an error. Both are part of the return type.",
            typescript: "In TypeScript, failure sits outside the function's type unless you return a union, a type that can be the number or an error.",
          },
          {
            from: 3,
            to: 5,
            note: "`parse` looks at the text without taking it, and returns `ParseResult`. The caller must handle both success and error.",
            typescript: "In TypeScript, the function throws, so the caller uses `try` and `catch` instead.",
          },
          {
            from: 4,
            to: 8,
            note: "The parser returns a `Result`. `map_err` turns its error into a message, and `?` returns from the function right away if that answer is an error.",
            typescript: "In TypeScript, a failed `Number` conversion becomes `NaN`, not a number, and the explicit check throws.",
          },
          {
            from: 9,
            to: 13,
            note: "If the number is not positive, this returns a second error. That return happens before the final `Ok`, so success is skipped.",
            typescript: "In TypeScript, the `if (!valid)` branch throws before the normal return.",
          },
          {
            from: 14,
            to: 15,
            note: "A valid number is wrapped in `Ok`, which means success, and returned. The closing `}` ends `parse`.",
            typescript: "In TypeScript, a valid value is returned directly.",
          },
          {
            from: 17,
            to: 19,
            note: "`main` is where the program starts. It loops over the inputs and matches each `Result`, so success and error are separate branches. There is no exception to catch.",
            typescript: "In TypeScript, each call sits inside `try` and `catch`.",
          },
          {
            from: 20,
            to: 22,
            note: "The `Ok` branch divides and prints. The closing `}` ends that branch.",
            typescript: "In TypeScript, the `try` block prints the result of the division.",
          },
          {
            from: 23,
            to: 25,
            note: "The `Err` branch prints the message. The closing `}` ends that branch.",
            typescript: "In TypeScript, the `catch` block prints the message.",
          },
          {
            from: 26,
            to: 28,
            note: "The closing braces end the `match`, the `for` loop, and `main`.",
            typescript: "In TypeScript, there is no `match` or loop around the calls.",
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
      "TypeScript throws only on the bad input, and the function still says it returns a number. Go hands back an error on every call that can fail, and you check it. Rust puts success and failure in one `Result`. `?` sends the error back without a catch block.",
  },
  differences: {
    go: {
      summary: "An error is a normal value returned next to the result.",
      points: [
        "Check `err` right away. The usual pattern is `if err != nil { return ... }`.",
        "Wrap an error with `%w` to add context, extra detail about what was happening. `errors.Is` and `errors.As` look through that chain of wrapped errors.",
        "A sentinel error is a named error you can compare against. It fits a condition that stays the same. A custom error type can carry extra fields.",
        "`panic` is for a programmer mistake the program cannot recover from. It is the wrong tool for input you expected might be bad.",
      ],
    },
    rust: {
      summary: "`Result` puts failure in the type. `?` keeps passing that failure back short.",
      points: [
        "`Result<T, E>` is an enum, a type with a fixed set of cases. The cases are `Ok` and `Err`. `Result` is an answer that is either success or an error. The caller must handle both.",
        "`?` returns right away with `Err` when the value is `Err`. The function's return type must be able to hold that error.",
        "Use a custom error enum, with one case per failure, when callers need to tell the failures apart.",
        "`panic` is for bugs, and for a rule the program assumed would always hold. A failure you can recover from belongs in `Result`.",
      ],
    },
    caveat:
      "A TypeScript exception, a thrown error, is not named in the function's type. Under strict mode, the `catch` variable is `unknown`. A Go error can be ignored, though tools that check your code warn against that. Rust's `Result` is marked `must_use`, so ignoring it produces a warning unless you throw it away on purpose. None of these stop every failure. A crash, running out of memory, and a promise that nobody waits for still need their own handling.",
  },
  takeaways: [
    "Go returns an error value. Rust returns `Result`, an answer that is either success or an error. TypeScript throws, or returns a union, a type that can be the value or an error.",
    "Check the error where you call the function. Do not hope a thrown error is caught somewhere higher up.",
    "Use `?` in Rust to pass a failure back in a short line. The failure stays visible in the type.",
    "Wrap a Go error with extra detail, then look at it with `errors.Is` or `errors.As`.",
    "Save `panic`, and thrown errors that mean a programmer mistake, for conditions that should never happen.",
  ],
  exercise: {
    task: "Write a `parsePort` function that takes a string and returns a port from 1 to 65535, or a clear failure.",
    requirements: [
      "TypeScript: choose throwing, or a union return that can be the value or an error. Then make every place that calls it handle the failure.",
      "Go: return `(int, error)` and wrap a named error you can compare against, including the bad input.",
      "Rust: return `Result<u16, String>`, an answer that is either success or an error, and use `?` in a second helper.",
      "Test a valid port, zero, and input that is not a number.",
      "Print one success line and two failure lines.",
    ],
    hint: "Turn the text into a whole number first, then check that it is in range. In Go, `strconv.Atoi` does the number step and can return an error. In Rust, `parse::<u16>()` rejects negatives on its own. Turn that error into a message.",
  },
  quiz: [
    {
      question: "What does a Go function normally give back when an operation can fail?",
      options: [
        "Only the result, and the caller catches a thrown error",
        "The result and an error value",
        "One shared error flag for the whole program",
      ],
      correctIndex: 1,
      explanation:
        "Go uses more than one return value. The caller checks the error before trusting the result.",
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
        "`?` takes the value out of `Ok` and continues, or returns the `Err` to the caller. `Result` is an answer that is either success or an error. The function's return type must be able to hold that error.",
    },
    {
      question: "In strict TypeScript, what type does a caught error have?",
      options: ["The type `Error`", "The type `unknown`", "The type `any`"],
      correctIndex: 1,
      explanation:
        "With `useUnknownInCatchVariables`, the `catch` variable is `unknown`. Check what it is before you read properties such as `message`.",
    },
  ],
};
