import type { Lesson } from "./types";

export const functionsAndReturnValues: Lesson = {
  slug: "functions-and-return-values",
  number: 6,
  title: "Functions and return values",
  description:
    "Multiple returns, named results, expressions and the absence of overloading.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "How Go returns a value and an error without exceptions",
    "Why Rust uses Result and the ? operator instead of throwing",
    "Where TypeScript functions return one value and where errors escape",
  ],
  typescript: {
    intro:
      "A TypeScript function has one return type. If parsing can fail, you either throw an exception or return a union such as number | null. Types describe those outcomes, but exceptions are not part of the signature and a caught error is unknown in strict mode.",
    points: [
      "A function with a declared return type must return that type on every reachable path.",
      "Throwing is an escape hatch: the caller cannot see the failure in the function type.",
      "A union return such as number | null makes failure explicit but requires a check at every call site.",
      "Arrow functions and function declarations can both be typed; parameters and the return value can be inferred.",
    ],
  },
  comparison: {
    problem:
      "Parse a score from text, handle invalid input, and print either the number or a clear message. The task is tiny; the interesting part is how each language reports failure.",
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
            note: "Declares an executable package.",
            typescript: "No package declaration is needed in a TypeScript file.",
          },
          {
            from: 3,
            to: 7,
            note: "Imports `errors` for the domain error, `fmt` for output and `strconv` for parsing. All three are used.",
            typescript: "`Number` and `console` are available without imports.",
          },
          {
            from: 8,
            to: 9,
            note: "The signature returns two values: an int and an error. `Atoi` parses the whole string or returns an error.",
            typescript: "The function returns one number; failure leaves through an exception.",
          },
          {
            from: 10,
            to: 12,
            note: "`err` is checked immediately. Go code returns early instead of wrapping the rest in a try block.",
            typescript: "The `try` block stays around the call, and the catch handles the failure.",
          },
          {
            from: 13,
            to: 15,
            note: "On success the function returns the value and a nil error. The closing brace ends `score`.",
            typescript: "A normal return exits the function; there is no error value.",
          },
          {
            from: 16,
            to: 18,
            note: "`_` discards the error for this known-valid call. The successful value is printed directly.",
            typescript: "The call returns the number, so it can be passed straight to `console.log`.",
          },
          {
            from: 19,
            to: 22,
            note: "The invalid call keeps only the error. The closing brace ends `main`.",
            typescript: "The invalid call throws and is caught by the surrounding try/catch.",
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
            note: "`Score` is an alias for `Result<i32, String>`. Success carries an int; failure carries a message.",
            typescript: "The equivalent is a return type such as `number | string` or a thrown error, but the failure is not part of a built-in Result type.",
          },
          {
            from: 3,
            to: 5,
            note: "The parameter is a borrowed string. `trim` removes surrounding whitespace and `parse` converts the text to i32.",
            typescript: "`Number(input)` parses the whole string and returns NaN on failure.",
          },
          {
            from: 6,
            to: 8,
            note: "`map_err` converts the parser error into a plain message. `Result` keeps success and failure in the return type.",
            typescript: "The catch block converts the thrown error into a message for printing.",
          },
          {
            from: 9,
            to: 11,
            note: "The function returns the final expression, so no `return` keyword is needed. The closing brace ends `score`.",
            typescript: "An explicit `return` is required unless the function body is a single expression.",
          },
          {
            from: 12,
            to: 14,
            note: "`Debug` prints the whole Result. The closing brace ends `main`.",
            typescript: "The called function either returns a number or throws before the log runs.",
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
      "These outputs are shaped differently on purpose. TypeScript prints a number or a message, Go prints a value or an error text, and Rust prints the whole Result with Debug. The important comparison is the signature: Go makes the error a second return value, Rust makes it part of the return type, and TypeScript leaves it outside the function type.",
  },
  differences: {
    go: {
      summary: "Functions commonly return the result and an error, and callers check the error immediately.",
      points: [
        "Go has multiple return values. `(int, error)` is the standard shape for an operation that can fail.",
        "Named results can be declared in the signature, but explicit returns are usually easier to follow in short functions.",
        "There is no function overloading. Use different names or a variadic parameter instead.",
        "A bare `return` is only valid with named results; otherwise list every return value.",
      ],
    },
    rust: {
      summary: "Functions return one value, and failure is represented with Result or Option.",
      points: [
        "The last expression is the return value; `return` is optional but still useful for early exits.",
        "`Result<T, E>` carries success or failure, and `?` propagates an error to the caller.",
        "There is no overloading; traits and generics provide shared behavior.",
        "Closures are separate types even when their signatures look identical; use `impl Fn` or a generic parameter to accept them.",
      ],
    },
    caveat:
      "TypeScript can model failure without exceptions using a union return type, and it can use never-returning functions for exhaustiveness. Throwing is a convention, not a requirement. Go's error is a normal value that can be ignored, while Rust's Result is marked must_use: ignoring it produces a warning unless the value is explicitly discarded.",
  },
  takeaways: [
    "Go makes failure visible as a second return value; handle it or explicitly discard it with `_`.",
    "Rust makes failure part of the return type and gives you `?` for propagation.",
    "TypeScript's thrown errors are invisible in the function signature unless you model them with a union.",
    "Only Rust enforces that a Result is used, and only at compile time.",
    "When a function has more than one outcome, make that outcome part of its type.",
  ],
  exercise: {
    task: "Write a `parsePort` function in all three languages. It accepts a string, returns a number, and reports invalid or out-of-range input.",
    requirements: [
      "Accept ports from 1 to 65535 inclusive.",
      "In TypeScript, return `number | null` or throw a typed error; choose one and use it consistently.",
      "In Go, return `(int, error)` and check the error at the call site.",
      "In Rust, return `Result<u16, String>` and use `?` inside a second helper function.",
      "Print the successful port and the failure message.",
    ],
    hint: "Parse as an integer first, then range-check. In Go, `strconv.Atoi` gives you both steps. In Rust, parse to `u16` and map the error to a message, or parse to `u32` and check the upper bound yourself.",
  },
  quiz: [
    {
      question: "How does a typical Go function report a failure?",
      options: [
        "It throws an exception that the caller catches",
        "It returns the result and an error value",
        "It stores the error in a global variable",
      ],
      correctIndex: 1,
      explanation:
        "Go uses multiple return values. The caller receives the result and an error, then checks the error before using the result.",
    },
    {
      question: "What does the `?` operator do in Rust?",
      options: [
        "It panics when the value is missing",
        "It returns early with the error when the Result is Err",
        "It converts any error into a string",
      ],
      correctIndex: 1,
      explanation:
        "`?` unwraps Ok and continues, or returns the Err to the caller. The function must return a compatible Result or Option.",
    },
    {
      question: "In strict TypeScript, what is the type of a caught error?",
      options: ["Error", "unknown", "any"],
      correctIndex: 1,
      explanation:
        "With `useUnknownInCatchVariables` enabled by strict mode, the catch variable is unknown. You must narrow it before reading properties such as message.",
    },
  ],
};
