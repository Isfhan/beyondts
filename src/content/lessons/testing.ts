import type { Lesson } from "./types";

export const testingLesson: Lesson = {
  slug: "testing",
  number: 30,
  title: "Testing",
  description:
    "Check a function with several named cases, and make a failure say what went wrong.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "backend-development",
  learn: [
    "How to write one helper that checks a result",
    "How a list of cases cuts down repeated checks",
    "Where a real test runner differs from this small demo",
  ],
  typescript: {
    intro:
      "You have seen a test runner in the JavaScript world. Take the runner away and the core stays small. Call a function. Compare the result with the value you expect. Make a failure easy to read.",
    points: [
      "A test is code that runs a behavior and checks what you expected.",
      "A table of cases keeps the input and the expected output together. Adding a case is then one more row.",
      "A useful failure message includes the test name, the value you got, and the value you wanted.",
      "Real projects use `node:test`, Vitest, or Jest to find tests, watch files, stand in for other code, and print a report. The check itself is the same idea.",
    ],
  },
  comparison: {
    problem:
      "Test a tiny add function with positive and negative inputs. Each test prints PASS with its name when it succeeds, and stops with a clear message when it does not. The output is the same every time.",
    code: {
      typescript: {
        filename: "test.ts",
        code: `function add(a: number, b: number) {
  return a + b;
}

function check(
  name: string,
  got: number,
  want: number,
) {
  if (got !== want) {
    throw new Error(
      \`\${name}: got \${got}, want \${want}\`,
    );
  }
  console.log(\`PASS \${name}\`);
}

check("adds positives", add(2, 3), 5);
check("adds negatives", add(-2, -3), -5);`,
        output: `PASS adds positives
PASS adds negatives`,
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
            to: 3,
            note: "This brings in printing for the PASS lines and the failure messages.",
            typescript: "In TypeScript, `console.log` is already available.",
          },
          {
            from: 5,
            to: 7,
            note: "`add` is the function these checks call. It only uses its inputs and returns their sum, so each case stays simple.",
            typescript: "In TypeScript, the same `add` function is what the checks call.",
          },
          {
            from: 9,
            to: 23,
            note: "`check` compares the answer with the expected number. If they differ, `panic` stops the program and prints the name, the answer, and the expected number. A real Go test would take `*testing.T`, the test helper, and call `t.Errorf` instead.",
            typescript: "In TypeScript, `check` throws an error when the numbers differ, and `console.log` prints PASS when they match.",
          },
          {
            from: 25,
            to: 34,
            note: "This list stores each case's name, inputs, and expected answer together. Each row is a small record with no type name of its own. Go tests often use that shape.",
            typescript: "In TypeScript, an array can hold the same name, inputs, and expected answer.",
          },
          {
            from: 36,
            to: 43,
            note: "The loop runs each case. The name shows up in every PASS line and in every failure message.",
            typescript: "In TypeScript, each `check` call runs one case, and the name shows up in the PASS line or the error.",
          },
        ],
        code: `package main

import "fmt"

func add(a, b int) int {
    return a + b
}

func check(
    name string,
    got int,
    want int,
) {
    if got != want {
        panic(fmt.Sprintf(
            "%s: got %d want %d",
            name,
            got,
            want,
        ))
    }
    fmt.Println("PASS", name)
}

func main() {
    cases := []struct {
        name string
        a    int
        b    int
        want int
    }{
        {"adds positives", 2, 3, 5},
        {"adds negatives", -2, -3, -5},
    }

    for _, tc := range cases {
        check(
            tc.name,
            add(tc.a, tc.b),
            tc.want,
        )
    }
}`,
        output: `PASS adds positives
PASS adds negatives`,
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`add` only adds its two inputs and returns a normal number.",
            typescript: "In TypeScript, a plain `add` function is enough to test.",
          },
          {
            from: 5,
            to: 15,
            note: "`assert_eq!` checks that the two numbers match. If they do not, it stops the program and prints both numbers, plus the case name.",
            typescript: "In TypeScript, `check` throws an `Error` that includes the case name.",
          },
          {
            from: 17,
            to: 21,
            note: "The `cases` list groups the name, the inputs, and the expected number. Each row is a fixed group of values. A real Rust test usually keeps this list inside a function marked `#[test]`, so the test runner can find it.",
            typescript: "In TypeScript, an array of small groups can hold the same name, inputs, and expected number.",
          },
          {
            from: 23,
            to: 26,
            note: "The loop calls `add`, then `check`. If a check fails, the program stops.",
            typescript: "In TypeScript, a thrown error stops the run when a check fails.",
          },
        ],
        code: `fn add(a: i32, b: i32) -> i32 {
    a + b
}

fn check(
    name: &str,
    got: i32,
    want: i32,
) {
    assert_eq!(
        got, want,
        "test failed: {name}"
    );
    println!("PASS {name}");
}

fn main() {
    let cases = [
        ("adds positives", 2, 3, 5),
        ("adds negatives", -2, -3, -5),
    ];

    for (name, a, b, want) in cases {
        check(name, add(a, b), want);
    }
}`,
        output: `PASS adds positives
PASS adds negatives`,
      },
    },
    note:
      "This is a tiny test on purpose, so you can see the checks and the output. Real TypeScript, Go, and Rust projects use a test runner to find tests and report failures. Named cases, expected answers, and clear failure messages still carry over.",
  },
  differences: {
    go: {
      summary: "Go's usual tests live in `_test.go` files and run with `go test`.",
      points: [
        "A real Go test is a function such as `func TestAdd(t *testing.T)` in a file whose name ends in `_test.go`.",
        "A list of cases is the usual pattern. You keep a slice of cases and loop with `t.Run` so each case is its own subtest.",
        "`t.Errorf` marks a test failed and lets it continue. `t.Fatalf` stops the current test.",
        "This example uses `panic` and a `main` function so it can run as a small demo. Real tests should use the `testing` package.",
        "`go test ./...` finds and runs packages. `go test -race` adds the race detector. That tool looks for two tasks changing the same data at the same time. It matters most when work overlaps.",
      ],
    },
    rust: {
      summary: "Rust tests are functions marked for `cargo test` to compile and run.",
      points: [
        "A real unit test uses `#[test]` and checks such as `assert_eq!`. Test functions return `()`.",
        "Cargo compiles tests in a special runner. `cargo test` finds them on its own.",
        "`assert_eq!` prints a detailed difference when values differ. That is usually clearer than a message you write by hand.",
        "The `#[should_panic]` label tests a panic you expect. Wider tests live in the `tests/` folder.",
        "This example keeps a `main` function so it runs as a demo. Real tests do not need `main`.",
      ],
    },
    caveat:
      "A test runner is a tool. It is not a feature of the language itself. Node's `node:test` is built into the runtime. Go's `testing` package is in the standard tools. Rust ships a test runner through Cargo. A useful test has a meaningful case and a failure message that says what happened. Extra runner features come after that.",
  },
  takeaways: [
    "A test needs a behavior, an input, a result you expect, and a failure you can read.",
    "A list of cases makes it easy to cover a normal input, an edge, and a bad input.",
    "Use the real test runner for your project: `node:test`, `go test`, or `cargo test`.",
    "Test what the function does for the caller. A cleanup of the inside of the function should not force you to rewrite every test.",
    "When work overlaps, run Go's race detector. Write tests that do not depend on a lucky pause.",
  ],
  exercise: {
    task: "Write tests for a divide function that returns success or an error, in the style of a `Result`. Cover a normal division and division by zero.",
    requirements: [
      "Use a table of named cases.",
      "Make the divide-by-zero failure message say what went wrong.",
      "In Go, consider `t.Run` subtests in a real test file.",
      "In Rust, use a `Result` and `match`, or check an error type.",
      "Add one test that shows the function does not panic on valid input.",
    ],
    hint: "Check what kind of error you got, and what message it carries. For division with decimals, decide whether infinity is an allowed result, or whether dividing by zero must be rejected.",
  },
  quiz: [
    {
      question: "Where do Go tests normally live?",
      options: [
        "In a `main` function",
        "In `_test.go` files run by `go test`",
        "Only in files of sample data",
      ],
      correctIndex: 1,
      explanation:
        "Go finds tests in files whose names end in `_test.go`. Test functions take `*testing.T`. The `go test` command runs them.",
    },
    {
      question: "Which label is the usual way to mark a Rust test?",
      options: ["`#[test]`", "`#[bench]`", "`#[async_test]`"],
      correctIndex: 0,
      explanation:
        "The `#[test]` label marks a test function. `cargo test` compiles the tests and runs the test runner.",
    },
    {
      question: "Why does a clear failure message matter?",
      options: [
        "It makes the compiler run faster",
        "It shows the input, the result you got, and the result you wanted, without running the test again",
        "It stops every future bug",
      ],
      correctIndex: 1,
      explanation:
        "A failure hands the problem to the next person. Include the case, the value you got, and the value you wanted, so they can see what happened quickly.",
    },
  ],
};
