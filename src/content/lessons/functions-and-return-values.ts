import type { Lesson } from "./types";

export const functionsAndReturnValues: Lesson = {
  slug: "functions-and-return-values",
  number: 6,
  title: "Functions and return values",
  description:
    "Go can return a value and an error. Rust can use its last line as the return value. Neither lets you reuse a function name for different inputs.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "How Go returns a value and an error without throwing",
    "Why Rust uses `Result` and `?` instead of throwing",
    "How TypeScript returns one value or throws an error",
  ],
  typescript: {
    intro:
      "A TypeScript function has one return type. It can throw, but the type does not show that. It can also return a type such as `number | null`.",
    points: [
      "A stated return type must be returned on every path that reaches the end.",
      "A throw leaves the function. The return type does not show this possible failure.",
      "`number | null` shows failure in the type. You must check for `null` at every call.",
      "Arrow functions and `function` declarations can have types. TypeScript can also infer input and return types from the code.",
    ],
  },
  comparison: {
    problem:
      "Read a score from text. Handle bad input. Print the number or a clear message. Each language reports failure in a different way.",
    code: {
      typescript: {
        filename: "score.ts",
        code: `function score(input: string): number {
  const value = Number(input);
  if (Number.isNaN(value)) {
    throw new Error("invalid");
  }
  return value;
}

console.log(score("42"));
try {
  score("nope");
} catch (err) {
  console.log((err as Error).message);
}`,
        output: "42\ninvalid",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "The `package` line marks this file as a runnable program.",
            typescript: "TypeScript does not need a `package` line.",
          },
          {
            from: 3,
            to: 7,
            note: "The imports provide error creation, printing, and text-to-number conversion. The code uses all three.",
            typescript: "`Number` and `console` are already available. You do not import them.",
          },
          {
            from: 8,
            to: 9,
            note: "`score` returns an integer and an error. `strconv.Atoi` parses the whole text or returns an error.",
            typescript: "This TypeScript function returns one number. It throws if parsing fails.",
          },
          {
            from: 10,
            to: 12,
            note: "The code checks `err` first. If it is not `nil`, `score` returns an error. Go uses `if`, not `try`.",
            typescript: "The `try` wraps the call. The `catch` handles a thrown error.",
          },
          {
            from: 13,
            to: 15,
            note: "On success, `score` returns the number and `nil` for no error. The `}` closes `score`.",
            typescript: "A normal `return` exits the function. There is no error return value.",
          },
          {
            from: 16,
            to: 18,
            note: "The input is known to be valid, so `_` discards the error. `fmt.Println` prints the number.",
            typescript: "The call returns the number directly, so it can go into `console.log`.",
          },
          {
            from: 19,
            to: 22,
            note: "This call keeps only the error from invalid text. The final `}` closes `main`.",
            typescript: "The invalid call throws. The surrounding `try` and `catch` handle it.",
          },
        ],
        code: `package main

import (
    "errors"
    "fmt"
    "strconv"
)

func score(input string) (int, error) {
    value, err := strconv.Atoi(input)
    if err != nil {
        return 0, errors.New("invalid")
    }
    return value, nil
}

func main() {
    value, _ := score("42")
    fmt.Println(value)
    _, err := score("nope")
    fmt.Println(err)
}`,
        output: "42\ninvalid",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`Score` names a result that holds either an integer or an error message.",
            typescript: "TypeScript might return `number | string` or throw. It has no built-in `Result` type.",
          },
          {
            from: 3,
            to: 5,
            note: "`score` borrows the text with `&str`. `trim` removes end spaces. `parse` tries to make an integer.",
            typescript: "`Number(input)` parses text. Invalid text gives `NaN`, not an error value.",
          },
          {
            from: 6,
            to: 8,
            note: "`map_err` turns a parse error into a simple message. The result still holds either success or failure.",
            typescript: "The `catch` block turns a thrown error into a message for printing.",
          },
          {
            from: 9,
            to: 11,
            note: "The final expression is the return value, so Rust needs no `return`. The `}` closes `score`.",
            typescript: "TypeScript usually needs `return`. A one-expression arrow function does not need it.",
          },
          {
            from: 12,
            to: 14,
            note: "The print shows the full result, including errors. The final `}` closes `main`.",
            typescript: "The call returns a number or throws before `console.log` runs.",
          },
        ],
        code: `type Score = Result<i32, String>;

fn score(text: &str) -> Score {
    text.trim()
        .parse::<i32>()
        .map_err(|_| {
            "invalid".to_string()
        })
}

fn main() {
    println!("{:?}", score("42"));
    println!("{:?}", score("nope"));
}`,
        output: "Ok(42)\nErr(\"invalid\")",
      },
    },
    note:
      "The outputs differ because errors take different paths. TypeScript throws. Go returns the error beside the value. Rust puts it inside `Result`.",
  },
  differences: {
    go: {
      summary:
        "Go functions often return a result and an error. The caller checks the error right away.",
      points: [
        "Go can return several values. `(int, error)` is a common shape for work that can fail.",
        "You can name return values. In short functions, explicit `return` statements are often clearer.",
        "Go cannot reuse a function name for different inputs. Use a different name, or a final parameter for any number of values.",
        "A bare `return` works only with named return values. Otherwise, return every value.",
      ],
    },
    rust: {
      summary:
        "A Rust function returns one value. Use `Result` or `Option` to show failure or no value.",
      points: [
        "A final expression becomes the return value. You can still use `return` to exit early.",
        "`Result<T, E>` holds a success value or an error. `?` returns an error to the caller.",
        "Rust has no overloading. A trait defines methods for a type. Generic types such as `T` let code work with several types.",
        "A closure is a small function written in place. Each closure has its own type. Accept one with `impl Fn` or a generic input.",
      ],
    },
    caveat:
      "TypeScript can return `number | null` rather than throw. Go lets you ignore errors. Rust marks `Result` as `must_use`; ignoring it warns unless you discard it.",
  },
  takeaways: [
    "Go shows failure with a second return value. Handle it, or discard it with `_`.",
    "Rust includes failure in the return type. `?` sends an error back to the caller.",
    "A thrown TypeScript error is not in the return type. A type such as `number | null` can show failure.",
    "Only Rust checks `Result` use before the program runs.",
    "When a function has several outcomes, include them in its return type.",
  ],
  exercise: {
    task: "Write `parsePort` in all three languages. It takes text and returns a port number. Report text that is not a number or is out of range.",
    requirements: [
      "Accept ports from 1 to 65535, including both limits.",
      "In TypeScript, return `number | null` or throw a typed error. Use one approach throughout.",
      "In Go, return `(int, error)`. Check the error at each call site.",
      "In Rust, return `Result<u16, String>`. Use `?` in a second helper function.",
      "Print each valid port and each error message.",
    ],
    hint: "Parse an integer, then check its range. Go's `strconv.Atoi` returns a value and error. Rust: use `u16` and `map_err`, or use `u32` and check the limit.",
  },
  quiz: [
    {
      question: "How does a typical Go function report a failure?",
      options: [
        "It throws an error for the caller to catch",
        "It returns a result and an error value",
        "It stores the error in a global variable",
      ],
      correctIndex: 1,
      explanation:
        "Go can return several values. The caller receives a result and an error, then checks the error before using the result.",
    },
    {
      question: "What does the `?` mark do in Rust?",
      options: [
        "It panics and stops the program if a value is missing",
        "It returns early with the error if the `Result` is `Err`",
        "It converts every error to a string",
      ],
      correctIndex: 1,
      explanation:
        "`?` takes the value from `Ok` and continues. For `Err`, it returns the error to the caller. The function must return a matching `Result` or `Option`.",
    },
    {
      question: "In strict TypeScript, what is the type of an error you catch?",
      options: ["`Error`", "`unknown`", "`any`"],
      correctIndex: 1,
      explanation:
        "Strict mode enables `useUnknownInCatchVariables`. The `catch` variable then has type `unknown`. Check its type before reading a field such as `message`.",
    },
  ],
};
