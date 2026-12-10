import type { Lesson } from "./types";

export const cliApplication: Lesson = {
  slug: "cli-application",
  number: 31,
  title: "Build a simple CLI application",
  description:
    "Build a command that reads your words and prints word and character counts.",
  difficulty: "Intermediate",
  minutes: 20,
  moduleId: "real-projects",
  learn: [
    "How each language reads command-line words",
    "How to use a default sentence when no words are given",
    "Why character counts differ from string length",
  ],
  typescript: {
    intro:
      "A Node command reads `process.argv`. Entry 0 is Node, and entry 1 is the script path. Your words start at index 2.",
    points: [
      "`process.argv.slice(2)` returns the words after the script name.",
      "`join(' ')` rebuilds the text from those words.",
      "`[...input].length` counts characters. Plain `.length` counts JavaScript storage units. Some characters, such as emoji, use two units.",
      "A real command should print help for `--help`. It should exit with a nonzero status for bad input.",
    ],
  },
  comparison: {
    problem:
      "Count words and characters in command-line text. Count characters even when they use several storage units. If no words are given, use `the quick brown fox`.",
    code: {
      typescript: {
        filename: "count.ts",
        code: `const args = process.argv.slice(2);
const input =
  args.length > 0
    ? args.join(" ")
    : "the quick brown fox";

const words = input.trim().split(/\\s+/);
const characters = [...input].length;

console.log(
  \`\${words.length} words, \` +
    \`\${characters} characters\`,
);`,
        output: "4 words, 19 characters",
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
            to: 8,
            note: "Imports printing, command-line arguments (`os`), text tools (`strings`), and `utf8` for character counts.",
            typescript: "TypeScript already has `process.argv` and string tools.",
          },
          {
            from: 10,
            to: 16,
            note: "`os.Args[1:]` removes the program path and keeps your words. `strings.Join` rebuilds them as one string.",
            typescript: "TypeScript uses `process.argv.slice(2)` to remove Node and script paths. `args.join(' ')` rebuilds the text.",
          },
          {
            from: 17,
            to: 20,
            note: "`strings.Fields` splits on whitespace. `RuneCountInString` counts characters. `len` counts bytes, and some characters use several bytes.",
            typescript: "TypeScript splits on whitespace to count words. `[...input].length` counts characters, while `.length` may count parts of a character.",
          },
          {
            from: 22,
            to: 27,
            note: "`Printf` prints both counts. Returning from `main` ends the program with success.",
            typescript: "TypeScript puts both counts in a template string and prints it with `console.log`.",
          },
        ],
        code: `package main

import (
    "fmt"
    "os"
    "strings"
    "unicode/utf8"
)

func main() {
    args := os.Args[1:]
    input := "the quick brown fox"
    if len(args) > 0 {
        input = strings.Join(args, " ")
    }

    words := strings.Fields(input)
    characters := utf8.RuneCountInString(
        input,
    )

    fmt.Printf(
        "%d words, %d characters\\n",
        len(words),
        characters,
    )
}`,
        output: "4 words, 19 characters",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Imports `std::env` to read command-line words.",
            typescript: "TypeScript already has `process.argv`.",
          },
          {
            from: 3,
            to: 12,
            note: "`skip(1)` removes the program path. `collect` keeps your words, and `join` rebuilds the text. With no words, the code uses `the quick brown fox`.",
            typescript: "TypeScript's `slice(2)` removes the program and script paths. `join` rebuilds the text, and the default sentence handles empty input.",
          },
          {
            from: 14,
            to: 17,
            note: "`split_whitespace` counts words. `chars().count()` counts characters. `len` would count bytes.",
            typescript: "TypeScript splits on whitespace to count words and uses `[...input].length` for characters.",
          },
          {
            from: 19,
            to: 27,
            note: "Prints both counts. `concat!` joins the message parts before runtime, while the numbers remain separate arguments.",
            typescript: "TypeScript puts the numbers directly into a template string.",
          },
        ],
        code: `use std::env;

fn main() {
    let args: Vec<String> =
        env::args().skip(1).collect();
    let input = if args.is_empty() {
        String::from(
            "the quick brown fox",
        )
    } else {
        args.join(" ")
    };

    let words =
        input.split_whitespace().count();
    let characters =
        input.chars().count();

    println!(
        concat!(
            "{} words, ",
            "{} characters"
        ),
        words,
        characters
    );
}`,
        output: "4 words, 19 characters",
      },
    },
    note:
      "The default sentence keeps the demo output stable. A real command should require input, print usage, and fail when words are missing or wrong.",
  },
  differences: {
    go: {
      summary: "Go gives you command-line words in the `os.Args` slice.",
      points: [
        "`os.Args[1:]` removes the program name and keeps your words.",
        "`strings.Fields` splits on whitespace and removes empty parts.",
        "`utf8.RuneCountInString` counts characters. `len(input)` counts bytes, and some characters use several bytes.",
        "`os.Exit(code)` sets the process exit status. This demo uses the normal success status.",
        "The standard `flag` package reads options such as `-count` and `-upper`.",
      ],
    },
    rust: {
      summary: "Rust reads each command-line word, then joins the ones you keep.",
      points: [
        "`env::args()` returns the program name first. `skip(1)` removes it.",
        "`collect()` stores the remaining words as owned `String` values.",
        "`split_whitespace()` counts words without building a word list.",
        "`chars().count()` counts characters. `.len()` counts bytes.",
        "Real commands often use a library such as clap. The standard tools are enough for this demo.",
      ],
    },
    caveat:
      "Character counts avoid JavaScript storage units and byte counts. One visible emoji can contain several characters. This demo is not a full text tool.",
  },
  takeaways: [
    "The first two Node entries are the Node program and script path. Your words start at index 2.",
    "Go's `os.Args` and Rust's `env::args` include the program name. Remove it on purpose.",
    "Use `utf8.RuneCountInString` in Go, `chars().count()` in Rust, and `[...input].length` in JavaScript.",
    "A good command handles empty input, offers help, and uses meaningful exit statuses.",
    "Separate argument reading from word counting so you can test the count alone.",
  ],
  exercise: {
    task: "Add `--upper` to uppercase the input before counting and printing it.",
    requirements: [
      "Accept `--upper` anywhere in the argument list.",
      "Print the changed input before the word count.",
      "For an unknown flag, print a short usage message and exit with status 2.",
      "Keep the current behavior when no arguments are given.",
      "Test the text change separately from argument reading.",
    ],
    hint: "Read flags first, then join the words. Go's `os.Exit` and Rust's `std::process::exit` stop at once. TypeScript's `process.exitCode` lets pending output finish.",
  },
  quiz: [
    {
      question: "Where do your words start in Node's `process.argv`?",
      options: ["Index 0", "Index 1", "Index 2"],
      correctIndex: 2,
      explanation:
        "`process.argv[0]` is Node, and `process.argv[1]` is the script path. Your words start at index 2.",
    },
    {
      question: "Why does the Go example use `utf8.RuneCountInString` instead of `len`?",
      options: [
        "`len` counts bytes, not characters",
        "`RuneCountInString` is faster for plain English letters",
        "`len` cannot work on strings",
      ],
      correctIndex: 0,
      explanation:
        "A Go string contains bytes. `len` counts those bytes. `RuneCountInString` counts characters, matching the other examples.",
    },
    {
      question: "What should a command do with an unknown flag?",
      options: [
        "Ignore it and continue",
        "Print usage and exit with a nonzero status",
        "Delete the user's file",
      ],
      correctIndex: 1,
      explanation:
        "Report the problem and exit with a nonzero status. Scripts and automated checks can then detect the failure.",
    },
  ],
};
