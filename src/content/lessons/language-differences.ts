import type { Lesson } from "./types";

export const languageDifferences: Lesson = {
  slug: "language-differences",
  number: 2,
  title: "How Go and Rust differ from TypeScript",
  description:
    "Three languages, three ways to treat types, mistakes, and the step before the program runs.",
  difficulty: "Beginner",
  minutes: 7,
  moduleId: "getting-started",
  learn: [
    "Why Go and Rust catch different mistakes before the program starts",
    "How mistakes become values you return, instead of thrown errors",
    "Where TypeScript matches a value by its shape, and where Go and Rust care about the type's name",
  ],
  typescript: {
    intro:
      "Start with a function that turns text into a number. In TypeScript this is a small exercise in checks while the program runs. The type checker cannot know what a person typed into a box.",
    points: [
      "A value from JSON or a text box is typed as `string`, but you do not know what is inside until you check it.",
      "`Number(\"21\")` produces 21. `Number(\"nope\")` produces `NaN`, which you have to check yourself.",
      "Throwing an `Error` is normal in TypeScript, but the function's type does not say that it can fail.",
      "The checker looks at your code, then strips the types away. Those checks do not exist when the program runs.",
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
            note: "Every Go file starts by naming its package. `main` means this file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 6,
            note: "These lines bring in printing, and the tool that turns text into a whole number. If you bring something in and never use it, Go stops you.",
            typescript: "TypeScript can bring in other files too. Turning text into a number is already built in, so you do not need an extra import.",
          },
          {
            from: 8,
            to: 18,
            note: "This function gives back two things: a whole number, and an error if the text was not a number. You check the error before you trust the number.",
            typescript: "A TypeScript function usually gives back one value. If something goes wrong, it throws, and the caller uses try/catch.",
          },
          {
            from: 20,
            to: 30,
            note: "A slice is a list that can grow. `range` walks through each item. Every time you call the function, you still check the error it gives back.",
            typescript: "An array and a `for...of` loop do the same walk. The error only shows up if the function throws.",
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
            note: "The function looks at some text without taking it. It gives back a `Result`: either a whole number, or a short error message. The failure is part of the answer, not a surprise.",
            typescript: "The TypeScript version says it returns a number. It does not say in the type what happens when parsing fails, unless you add that yourself.",
          },
          {
            from: 4,
            to: 11,
            note: "`parse` turns the text into a whole number. `map_err` turns a messy error into a sentence you can read. `?` stops here and sends the error back if parsing failed. `Ok` means it worked.",
            typescript: "`Number(...)` gives you a number, or `NaN` if the text was not a number. This example throws an error by hand. Rust hands the error back as a value instead.",
          },
          {
            from: 13,
            to: 24,
            note: "`match` makes you write both the success path and the error path. Rust will not let you forget the error. Each path prints what happened.",
            typescript: "try/catch can catch a thrown error, but TypeScript does not force you to write it.",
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
      "The programs handle the same two inputs, but failure works differently. TypeScript throws, and that throw can leave the function. Go hands back an error value. Rust hands back a `Result`, which is either the number or the error. A later lesson goes further into passing errors along.",
  },
  differences: {
    go: {
      summary: "Go will not hide an expected failure inside the call.",
      points: [
        "Functions often return `(value, error)`. The code that called the function must look at the error before using the value.",
        "There are no thrown errors for normal failures. `panic` exists, but it is for bugs the program cannot recover from.",
        "Go refuses unused names and unused imports. That stops code that never runs, and forgotten errors, from piling up.",
        "Errors are ordinary values, so you can wrap them, compare them, and add extra detail.",
      ],
    },
    rust: {
      summary: "Rust puts failure in the type the function returns, then checks every path.",
      points: [
        "`Result<T, E>` is a type with exactly two shapes: `Ok(T)` or `Err(E)`.",
        "The `?` mark sends the error back early when a `Result` is `Err`. It is written in the code. Nothing is thrown in secret.",
        "`map_err` turns a `ParseIntError` into a `String` message, because this small program wants one kind of error.",
        "There is no `null` in Rust. When a value may be missing, the type says so with `Option<T>`.",
      ],
    },
    caveat:
      "Go and Rust are both turned into a program before it runs. TypeScript is turned into JavaScript, and then a JavaScript engine speeds it up while it runs. That difference matters when you put a service on a server, and for speed, but it is not a ranking of which language is better. TypeScript's way of running gives you a huge set of libraries and a fast loop of try, change, and try again.",
  },
  takeaways: [
    "In Go and Rust, failure shows up in what the function returns. It is not hidden behind a throw.",
    "TypeScript can check a type you wrote, but data from outside still needs a check when the program runs. The same is true in Go and Rust where data comes in from outside.",
    "A Go interface, a named list of methods, matches by shape, like a TypeScript type. A Go struct matches by name. A Rust trait, a named set of methods you add to a type, matches by name. Rust types match by name too.",
    "Go and Rust can refuse unused imports and unused names. Expect the checker to comment on your code more often.",
  ],
  exercise: {
    task: "Write a function that reads an age from text in all three languages. It should return an error when the value is not a positive whole number.",
    requirements: [
      "Accept values such as \"34\" and reject values such as \"old\" or \"-2\".",
      "Print the age when it is valid and a short message when it is not.",
      "Throw an error in TypeScript, return an error in Go, and use `Result` in Rust.",
      "Do not use `panic` in Go or `unwrap` in Rust for the bad input.",
    ],
    hint: "Turn the text into a number first, then check the range. In Go, a function can return `(int, error)`. In Rust, `?` sends the error back early from `parse`, and a second check can return your own `Err`. In TypeScript, the thrown error needs `try` and `catch` where you call the function.",
  },
  quiz: [
    {
      question: "What does Rust's `parse::<i32>()` give back when the text is not a number?",
      options: [
        "`null`",
        "A `Result` that holds an error",
        "It throws an error",
      ],
      correctIndex: 1,
      explanation:
        "`parse` returns `Result<i32, ParseIntError>`. Nothing is thrown. The code that called it must handle the error case, or call `unwrap` on purpose.",
    },
    {
      question:
        "How does everyday Go report a failure you expect, such as bad input?",
      options: [
        "By throwing an error",
        "By returning an error value next to the result",
        "By writing to the error output and continuing with junk data",
      ],
      correctIndex: 1,
      explanation:
        "Go uses error values for failures you expect. The code that called the function checks the error. `panic` is for programmer mistakes and for states the program cannot recover from. It is the wrong tool for an ordinary check of input.",
    },
    {
      question:
        "Which statement about TypeScript and checks before the program runs is right?",
      options: [
        "TypeScript keeps every type check active while the program runs",
        "TypeScript removes types, so data from outside still needs a check while the program runs",
        "TypeScript can only check JSON after Go has read it",
      ],
      correctIndex: 1,
      explanation:
        "Type labels disappear after TypeScript is turned into JavaScript. A typed name can still receive bad data when the program runs, so checks where data enters your program are still your job.",
    },
  ],
};
