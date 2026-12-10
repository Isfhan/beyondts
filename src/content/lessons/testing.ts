import type { Lesson } from "./types";

export const testingLesson: Lesson = {
  slug: "testing",
  number: 30,
  title: "Testing",
  description:
    "Test one function with named cases, and make failures easy to understand.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "backend-development",
  learn: [
    "How to write a helper that checks a result",
    "How a case list reduces repeated checks",
    "How a real test runner differs from this demo",
  ],
  typescript: {
    intro:
      "A test runner finds tests and reports results. The core check is simple: call a function, compare the result, and explain any failure.",
    points: [
      "A test runs some code and checks that you got the expected result.",
      "A case list keeps each input with its expected output. Add a row to add a case.",
      "A clear failure message shows the test name, actual value, and expected value.",
      "Real projects use `node:test`, Vitest, or Jest. These tools find tests, watch files, replace other code, and print reports.",
    ],
  },
  comparison: {
    problem:
      "Test `add` with positive and negative numbers. Print `PASS` and the case name after each success. Stop with a clear message on failure.",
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
            note: "Marks this file as a runnable Go program.",
            typescript: "TypeScript needs no `package` line.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` for PASS lines and failure messages.",
            typescript: "TypeScript already has `console.log`.",
          },
          {
            from: 5,
            to: 7,
            note: "`add` uses only its inputs and returns their sum, so each test case stays simple.",
            typescript: "TypeScript tests call the same `add` function.",
          },
          {
            from: 9,
            to: 23,
            note: "`check` compares both numbers. On failure, `panic` prints the case name and both values. Real Go tests use `*testing.T` and `t.Errorf`.",
            typescript: "TypeScript's `check` throws on failure and prints `PASS` on success.",
          },
          {
            from: 25,
            to: 34,
            note: "Each list row holds a name, two inputs, and the expected answer. Go tests often use this pattern.",
            typescript: "TypeScript can store the same case data in an array.",
          },
          {
            from: 36,
            to: 43,
            note: "The loop runs every case. Each PASS line and failure message includes the case name.",
            typescript: "Each TypeScript `check` call runs one case and includes its name.",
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
            note: "`add` returns the sum of its two inputs.",
            typescript: "TypeScript can test a plain `add` function.",
          },
          {
            from: 5,
            to: 15,
            note: "`assert_eq!` compares both numbers. On failure, it stops the program and prints both values plus the case name.",
            typescript: "TypeScript's `check` throws an `Error` with the case name.",
          },
          {
            from: 17,
            to: 21,
            note: "The `cases` list stores each name, both inputs, and the expected answer. A real Rust test usually puts this list in a `#[test]` function.",
            typescript: "TypeScript can store the same data in an array of small groups.",
          },
          {
            from: 23,
            to: 26,
            note: "The loop calls `add` and then `check`. A failed check stops the program.",
            typescript: "A thrown TypeScript error also stops the run.",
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
      "This small demo shows the checks and output. Real projects use a test runner to find tests and report failures. Named cases and clear messages still matter.",
  },
  differences: {
    go: {
      summary: "Go tests usually live in `_test.go` files and run with `go test`.",
      points: [
        "A Go test uses a function such as `func TestAdd(t *testing.T)` in a `_test.go` file.",
        "Keep cases in a slice and loop with `t.Run`. Each case then runs as its own subtest.",
        "`t.Errorf` marks failure and continues. `t.Fatalf` stops the current test.",
        "This demo uses `panic` and `main` so it can run directly. Real tests should use the `testing` package.",
        "`go test ./...` runs all packages. `go test -race` checks for two tasks changing the same data at once.",
      ],
    },
    rust: {
      summary: "Rust uses `#[test]` functions that `cargo test` compiles and runs.",
      points: [
        "A unit test uses `#[test]` and checks such as `assert_eq!`. Test functions return `()`.",
        "Cargo builds a special test runner. `cargo test` finds the tests for you.",
        "`assert_eq!` prints both values when they differ. This is often clearer than a custom message.",
        "`#[should_panic]` tests an expected panic. Wider tests live in the `tests/` folder.",
        "This demo keeps `main` so it can run directly. Real tests do not need `main`.",
      ],
    },
    caveat:
      "A test runner is a tool, not a language feature. Node has `node:test`, Go has `testing`, and Rust uses Cargo. Clear cases and failure messages matter most.",
  },
  takeaways: [
    "A test needs an input, an expected result, and a clear failure message.",
    "Use a case list to cover normal input, edge cases, and bad input.",
    "Use your project's real runner: `node:test`, `go test`, or `cargo test`.",
    "Test what callers see. Internal cleanup changes should not force every test to change.",
    "Run Go's race detector when work overlaps. Do not rely on lucky timing in tests.",
  ],
  exercise: {
    task: "Test a divide function that returns success or an error like a `Result`. Cover normal division and division by zero.",
    requirements: [
      "Use a table of named cases.",
      "Make the divide-by-zero message explain the failure.",
      "In Go, consider `t.Run` subtests in a real test file.",
      "In Rust, use a `Result` with `match`, or check an error type.",
      "Add a test that valid input does not cause `panic`.",
    ],
    hint: "Check the error type and message. For decimal division, decide whether infinity is valid or whether division by zero must fail.",
  },
  quiz: [
    {
      question: "Where do Go tests normally live?",
      options: [
        "In a `main` function",
        "In `_test.go` files run by `go test`",
        "Only in sample data files",
      ],
      correctIndex: 1,
      explanation:
        "Go finds tests in `_test.go` files. Test functions take `*testing.T`, and `go test` runs them.",
    },
    {
      question: "Which label marks a Rust test?",
      options: ["`#[test]`", "`#[bench]`", "`#[async_test]`"],
      correctIndex: 0,
      explanation:
        "`#[test]` marks a test function. `cargo test` builds the tests and runs them.",
    },
    {
      question: "Why does a clear failure message matter?",
      options: [
        "It makes the compiler faster",
        "It shows the input, actual result, and expected result without another run",
        "It prevents every future bug",
      ],
      correctIndex: 1,
      explanation:
        "A clear message helps the next person. Include the case name, actual value, and expected value.",
    },
  ],
};
