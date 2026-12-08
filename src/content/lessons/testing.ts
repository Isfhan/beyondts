import type { Lesson } from "./types";

export const testingLesson: Lesson = {
  slug: "testing",
  number: 30,
  title: "Testing",
  description:
    "Write table-driven checks and make failures explain what went wrong.",
  difficulty: "Intermediate",
  minutes: 12,
  moduleId: "backend-development",
  learn: [
    "How to write a reusable assertion helper",
    "How table-driven tests reduce duplication",
    "Where real test runners differ from a tiny harness",
  ],
  typescript: {
    intro:
      "You already know a test runner from the JavaScript ecosystem. Strip it away and the core is simple: call a function, compare the result with the expected value, and make a failure easy to understand.",
    points: [
      "A test is just code that exercises behavior and checks an expectation.",
      "Table-driven tests keep the input and expected output together, which makes adding cases cheap.",
      "Good failure messages include the test name, the actual value and the expected value.",
      "Real projects use node:test, Vitest or Jest for discovery, watch mode, mocks and reporting. The assertion idea is the same.",
    ],
  },
  comparison: {
    problem:
      "Test a tiny add function with positive and negative inputs. Each test prints PASS with its name when it succeeds and fails loudly when it does not. The output is deterministic.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports formatting for PASS lines and failure messages.",
            typescript: "console.log is globally available.",
          },
          {
            from: 5,
            to: 7,
            note: "The function under test. Keeping it pure makes the cases simple.",
            typescript: "The same add function is tested in TypeScript.",
          },
          {
            from: 9,
            to: 23,
            note: "The assertion helper checks the actual value and panics with a readable message. A real Go test would receive *testing.T and call t.Errorf instead.",
            typescript: "The check helper throws on mismatch and logs PASS.",
          },
          {
            from: 25,
            to: 34,
            note: "A table of named cases stores the input and expected output together. Anonymous structs are common for Go test tables.",
            typescript: "An array of cases can hold the same data.",
          },
          {
            from: 36,
            to: 43,
            note: "Loop over the table and run each case. The name appears in every PASS or failure message.",
            typescript: "A for...of loop runs the same table of cases.",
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
            note: "The pure function under test returns a normal value.",
            typescript: "A plain add function is enough.",
          },
          {
            from: 5,
            to: 15,
            note: "The check helper uses assert_eq!, which prints both values on failure. The name is included in the panic message.",
            typescript: "The check helper throws a custom Error with the case name.",
          },
          {
            from: 17,
            to: 21,
            note: "The cases array groups the name, inputs and expected value. Real tests usually keep this table inside a #[test] function.",
            typescript: "An array of tuples works the same way.",
          },
          {
            from: 23,
            to: 26,
            note: "Loop, call the function and let a failed assertion stop the test run.",
            typescript: "Loop and call check; a throw stops the run.",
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
      "This is a deliberately tiny harness so the output and control flow are visible. Real TypeScript, Go and Rust projects use a test runner to discover tests and report failures. The concepts shown here — named cases, expectations and clear failure messages — carry over directly.",
  },
  differences: {
    go: {
      summary: "Go's test convention lives in _test.go files and go test.",
      points: [
        "A real Go test is a function like `func TestAdd(t *testing.T)` in a file ending in `_test.go`.",
        "Table tests are the standard pattern: a slice of cases and a loop with `t.Run` for subtests.",
        "`t.Errorf` marks a test failed and lets it continue. `t.Fatalf` stops the current test.",
        "The example uses panic and a main function so it can run as a standalone demo. Production tests should use the testing package.",
        "`go test ./...` discovers and runs packages. `go test -race` adds the race detector, which is especially valuable for concurrent code.",
      ],
    },
    rust: {
      summary: "Rust tests are annotated functions compiled by cargo test.",
      points: [
        "A real unit test uses `#[test]` and assertions such as `assert_eq!`. Test functions return ().",
        "Cargo compiles tests in a special harness. `cargo test` discovers them automatically.",
        "`assert_eq!` produces a detailed diff when values differ, which is usually better than a hand-written message.",
        "The `#[should_panic]` attribute tests expected panics. Integration tests live in the tests/ directory.",
        "The example keeps a main function so it runs as a demo; real tests do not need main.",
      ],
    },
    caveat:
      "A test runner is a tool, not a language feature. Node's node:test is built into the runtime, Go's testing package is in the standard library, and Rust ships a test harness through cargo. What makes a test useful is a meaningful case and a failure message that tells you what happened; framework features are secondary.",
  },
  takeaways: [
    "A test needs a behavior, an input, an expected result and a readable failure.",
    "Table-driven tests make it easy to cover normal, boundary and invalid cases.",
    "Use the real test runner for your project: node:test, go test or cargo test.",
    "Test the behavior, not the implementation detail. A refactor should not require rewriting every test.",
    "For concurrency code, run Go's race detector and design tests that avoid timing-dependent assumptions.",
  ],
  exercise: {
    task: "Write tests for a divide function that returns a Result-style success or error. Cover a normal division and division by zero.",
    requirements: [
      "Use a table of named cases.",
      "Make the zero-division failure message explicit.",
      "In Go, consider using t.Run-style subtests in a real file.",
      "In Rust, use a Result and match, or assert on an error type.",
      "Add one test that proves the function does not panic on valid input.",
    ],
    hint: "Do not test that an error exists; test what kind of error and what message it carries. For floating-point division, decide whether infinity is a valid result or whether division by zero must be rejected.",
  },
  quiz: [
    {
      question: "Where do Go tests normally live?",
      options: [
        "In a main function",
        "In _test.go files run by go test",
        "In JSON fixtures only",
      ],
      correctIndex: 1,
      explanation:
        "Go discovers tests in files ending in _test.go. Test functions accept *testing.T and are run by the go test command.",
    },
    {
      question: "What is the idiomatic Rust test annotation?",
      options: ["#[test]", "#[bench]", "#[async_test]"],
      correctIndex: 0,
      explanation:
        "The #[test] attribute marks a test function. cargo test compiles and runs the test harness.",
    },
    {
      question: "Why is a clear failure message important?",
      options: [
        "It makes the compiler run faster",
        "It tells you the input, actual result and expected result without rerunning the test",
        "It prevents all future bugs",
      ],
      correctIndex: 1,
      explanation:
        "A failure is a debugging handoff. Include the case, actual and expected values so the next person can diagnose it quickly.",
    },
  ],
};
