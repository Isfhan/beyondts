import type { Lesson } from "./types";

export const functionsAndReturnValues: Lesson = {
  slug: "functions-and-return-values",
  number: 6,
  title: "Functions and return values",
  description:
    "More than one return value, names on those results, a last line that is the answer, and no second version of the same function name.",
  difficulty: "Beginner",
  minutes: 8,
  moduleId: "core-fundamentals",
  learn: [
    "How Go returns a value and an error without throwing",
    "Why Rust uses `Result` and the `?` mark instead of throwing",
    "Where a TypeScript function returns one value, and where an error leaves the function",
  ],
  typescript: {
    intro:
      "A TypeScript function has one return type. If turning text into a number can fail, you either throw an error or return a mix such as `number | null`. Types describe those outcomes. A throw is not part of the function's type. In strict mode, an error you catch has type `unknown`.",
    points: [
      "A function with a return type written on it must return that type on every path that can finish.",
      "Throwing is a way out. The code that calls the function cannot see that failure in the function's type.",
      "A mixed return such as `number | null` makes the failure visible, but you must check it every time you call the function.",
      "Arrow functions and `function` declarations can both have types. The language can work out the input types and the return type from the code.",
    ],
  },
  comparison: {
    problem:
      "Read a score from text, handle bad input, and print either the number or a clear message. The task is tiny. The interesting part is how each language reports failure.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 7,
            note: "These lines bring in three tools: one for errors, one for printing, and one for turning text into a number. All three get used.",
            typescript: "`Number` and `console` are already available. You do not import them.",
          },
          {
            from: 8,
            to: 9,
            note: "This function gives back two things: a whole number, and an error. `Atoi` reads the whole text as a number, or reports that it could not.",
            typescript: "The function gives back one number. If it fails, it throws instead of handing back an error.",
          },
          {
            from: 10,
            to: 12,
            note: "The error is checked right away. If something went wrong, the function stops and sends the error back. Go does this with an if, not a try block.",
            typescript: "The `try` stays around the call, and `catch` handles the failure.",
          },
          {
            from: 13,
            to: 15,
            note: "If it worked, the function gives back the number and `nil`, which means no error. The `}` ends `score`.",
            typescript: "A normal return leaves the function. There is no second error value.",
          },
          {
            from: 16,
            to: 18,
            note: "`_` throws the error away, because this text is known to be a real number. The number is printed.",
            typescript: "The call gives back the number, so it can go straight into `console.log`.",
          },
          {
            from: 19,
            to: 22,
            note: "This call keeps only the error, because the text is not a number. The closing `}` ends `main`.",
            typescript: "The bad call throws, and the surrounding try/catch catches it.",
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
            note: "`Score` is a short name for an answer that is either a whole number or an error message.",
            typescript: "TypeScript might return `number | string`, or throw. It does not have a built-in Result type.",
          },
          {
            from: 3,
            to: 5,
            note: "The function looks at the text without taking it. `trim` removes spaces at the ends, and `parse` tries to turn what is left into a whole number.",
            typescript: "`Number(input)` reads the text. If it is not a number, you get `NaN` instead of an error value.",
          },
          {
            from: 6,
            to: 8,
            note: "`map_err` turns the parser's error into a plain sentence. Success and failure both stay in the value the function gives back.",
            typescript: "The catch block turns a thrown error into a message you can print.",
          },
          {
            from: 9,
            to: 11,
            note: "The last line is the answer, so Rust does not need the word `return`. The `}` ends `score`.",
            typescript: "TypeScript usually needs the word `return`, unless the function is a single short expression.",
          },
          {
            from: 12,
            to: 14,
            note: "This print shows the whole answer, success or error. The closing `}` ends `main`.",
            typescript: "The function either gives back a number or throws before the log runs.",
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
      "The printed lines look different on purpose. TypeScript prints a number or a message. Go prints a value or an error. Rust prints the whole answer, success or error. The useful difference is where the error lives: Go gives it back beside the value, Rust puts it inside the answer, and TypeScript throws it instead.",
  },
  differences: {
    go: {
      summary:
        "Functions often return the result and an error. The code that calls them checks the error right away.",
      points: [
        "Go can return more than one value. `(int, error)` is the usual shape for work that can fail.",
        "You can name the results on the function. In a short function, writing each `return` out is usually easier to follow.",
        "Go will not let you write a second function with the same name and different inputs. Use a different name, or a last input that accepts any number of values.",
        "A bare `return`, with nothing after it, is only allowed when the results are named. Otherwise list every value you return.",
      ],
    },
    rust: {
      summary:
        "A function returns one value. Failure is shown with `Result` or `Option`.",
      points: [
        "If the last line of a function produces a value, that value is what the function returns. You can still write `return` when you want to leave early.",
        "`Result<T, E>` carries success or failure. `?` sends an error back to the code that called the function.",
        "You cannot write a second function with the same name and different inputs. Shared behavior comes from a trait, a named set of methods you add to a type, and from types that use a placeholder such as `T`.",
        "A closure, a small function written in place, is its own type even when the inputs and return look the same. Use `impl Fn`, or an input with a placeholder type, to accept one.",
      ],
    },
    caveat:
      "TypeScript can show failure without throwing, by returning a mix of types such as `number | null`. It can also use a function that never returns, so the checker can tell that every case was handled. Throwing is a habit, not a rule. Go's error is a normal value, and you can ignore it. Rust's `Result` is marked `must_use`. Ignoring it produces a warning unless you throw the value away on purpose.",
  },
  takeaways: [
    "Go makes failure visible as a second return value. Handle it, or throw it away on purpose with `_`.",
    "Rust makes failure part of the return type, and `?` sends that error back to the code that called the function.",
    "A thrown TypeScript error does not show up in the function's type unless you return a mix such as `number | null`.",
    "Only Rust checks that a `Result` is used, and it does that check before the program runs.",
    "When a function has more than one outcome, put that outcome in its type.",
  ],
  exercise: {
    task: "Write a `parsePort` function in all three languages. It accepts text, returns a number, and reports input that is not a number or is out of range.",
    requirements: [
      "Accept ports from 1 to 65535, including both ends.",
      "In TypeScript, return `number | null` or throw a typed error. Pick one and stick to it.",
      "In Go, return `(int, error)` and check the error where you call the function.",
      "In Rust, return `Result<u16, String>` and use `?` inside a second helper function.",
      "Print the port that worked and the failure message.",
    ],
    hint: "Turn the text into a whole number first, then check the range. In Go, `strconv.Atoi` gives you the number and the error together. In Rust, parse to `u16` and turn the error into a message, or parse to `u32` and check the upper limit yourself.",
  },
  quiz: [
    {
      question: "How does a typical Go function report a failure?",
      options: [
        "It throws an error that the calling code catches",
        "It returns the result and an error value",
        "It stores the error in a variable the whole program can see",
      ],
      correctIndex: 1,
      explanation:
        "Go can return more than one value. The code that called the function gets the result and an error, then checks the error before using the result.",
    },
    {
      question: "What does the `?` mark do in Rust?",
      options: [
        "It panics, and stops the program, when the value is missing",
        "It returns early with the error when the `Result` is `Err`",
        "It turns any error into a string",
      ],
      correctIndex: 1,
      explanation:
        "`?` takes the value out of `Ok` and continues, or sends the `Err` back to the code that called the function. The function must return a matching `Result` or `Option`.",
    },
    {
      question: "In strict TypeScript, what is the type of an error you catch?",
      options: ["`Error`", "`unknown`", "`any`"],
      correctIndex: 1,
      explanation:
        "With `useUnknownInCatchVariables` turned on by strict mode, the name in `catch` is `unknown`. You must check what it is before reading a field such as `message`.",
    },
  ],
};
