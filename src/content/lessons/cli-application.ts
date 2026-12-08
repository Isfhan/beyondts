import type { Lesson } from "./types";

export const cliApplication: Lesson = {
  slug: "cli-application",
  number: 31,
  title: "Build a simple CLI application",
  description:
    "Build a small word-count command that reads arguments and prints a summary.",
  difficulty: "Intermediate",
  minutes: 20,
  moduleId: "real-projects",
  learn: [
    "How command-line arguments arrive in each language",
    "How to provide a useful default when no arguments are given",
    "Why Unicode character counting is not just string length",
  ],
  typescript: {
    intro:
      "A Node CLI reads `process.argv`. The first two entries are the Node executable and the script path, so the actual user arguments start at index 2.",
    points: [
      "`process.argv.slice(2)` gives the words after the script name.",
      "Joining the arguments reconstructs the input text that the user typed.",
      "`[...input].length` counts Unicode code points. Plain `.length` counts UTF-16 code units, which can differ for emoji.",
      "A real CLI should also set a non-zero exit code for invalid input and print help for --help.",
    ],
  },
  comparison: {
    problem:
      "Count the words and Unicode characters in the command-line input. If no arguments are passed, use “the quick brown fox” so the program still demonstrates its behavior.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 8,
            note: "Imports formatting, OS argument access, whitespace splitting and Unicode rune counting.",
            typescript: "process.argv and String methods are available without imports.",
          },
          {
            from: 10,
            to: 16,
            note: "os.Args[1:] removes the executable path. If arguments exist, they are joined back into one input string.",
            typescript: "`process.argv.slice(2)` and `args.join(' ')` do the same.",
          },
          {
            from: 17,
            to: 20,
            note: "strings.Fields splits on whitespace. RuneCountInString counts Unicode code points instead of bytes.",
            typescript: "A regex split counts words, and spread syntax counts code points.",
          },
          {
            from: 22,
            to: 27,
            note: "Print the counts with a formatted string. The process exits with success when main returns.",
            typescript: "A template literal prints the same summary.",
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
            note: "Imports the environment API used to read command-line arguments.",
            typescript: "process.argv is globally available.",
          },
          {
            from: 3,
            to: 12,
            note: "skip(1) removes the executable path, collect owns the arguments, and join reconstructs the input. The default string keeps the demo runnable with no arguments.",
            typescript: "slice(2), join and a default fallback mirror this logic.",
          },
          {
            from: 14,
            to: 17,
            note: "Count words with split_whitespace and characters with chars().count(). len would count bytes.",
            typescript: "The regex split and spread length provide Unicode-aware counts.",
          },
          {
            from: 19,
            to: 27,
            note: "Print the formatted summary. concat! builds the format string at compile time, so the arguments are passed explicitly.",
            typescript: "A template literal handles interpolation directly.",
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
      "The default text keeps this demo deterministic during validation. A real CLI would normally require input, print usage, and exit with status 2 when arguments are missing or invalid.",
  },
  differences: {
    go: {
      summary: "Go exposes arguments through the os.Args slice.",
      points: [
        "`os.Args[1:]` drops the executable name and leaves the user's arguments.",
        "`strings.Fields` splits on any whitespace and discards empty fields.",
        "`utf8.RuneCountInString` counts Unicode code points. `len(input)` would count bytes instead.",
        "`os.Exit(code)` can set a process exit status. This demo leaves the default success status.",
        "The standard `flag` package is available for structured options such as -count and -upper.",
      ],
    },
    rust: {
      summary: "Rust reads arguments through an iterator and joins them explicitly.",
      points: [
        "`env::args()` yields the executable first, so `skip(1)` removes it.",
        "`collect()` turns the remaining arguments into owned Strings.",
        "`split_whitespace()` counts words without allocating a vector of words.",
        "`chars().count()` counts Unicode scalar values, not bytes. `.len()` would count bytes.",
        "A production CLI often uses a crate such as clap, but std is enough for a tiny tool.",
      ],
    },
    caveat:
      "Unicode is subtle in every language. Counting code points is more consistent than counting UTF-16 code units or bytes, but grapheme clusters such as emoji with modifiers can still count as multiple code points. This example is intentionally a small tool, not a complete text-processing CLI.",
  },
  takeaways: [
    "The first two Node arguments are runtime and script paths; user input starts at index 2.",
    "Go's os.Args and Rust's env::args include the program name, so skip it deliberately.",
    "Use Unicode-aware counting: code points in Go/Rust and spread length in JavaScript.",
    "A good CLI has a default, a help path and a meaningful exit code.",
    "Keep argument parsing separate from the core word-count function so it can be tested.",
  ],
  exercise: {
    task: "Add a --upper flag that uppercases the input before counting and printing it.",
    requirements: [
      "Support --upper anywhere in the argument list.",
      "Print the transformed input before the word count.",
      "Exit with status 2 and a short usage message for an unknown flag.",
      "Keep the no-argument demo behavior.",
      "Add a test for the text transformation separate from argument parsing.",
    ],
    hint: "Parse flags first, then join the remaining words into the input. In Go, os.Exit stops the program immediately; in Rust, std::process::exit does the same. In TypeScript, process.exitCode lets pending output flush.",
  },
  quiz: [
    {
      question: "Where do user arguments start in Node's process.argv?",
      options: ["Index 0", "Index 1", "Index 2"],
      correctIndex: 2,
      explanation:
        "process.argv[0] is the Node executable and process.argv[1] is the script path. User arguments begin at index 2.",
    },
    {
      question: "Why does the Go example use utf8.RuneCountInString instead of len?",
      options: [
        "len counts bytes, not Unicode code points",
        "RuneCountInString is faster for ASCII",
        "len cannot be used on strings",
      ],
      correctIndex: 0,
      explanation:
        "Go strings are byte sequences. len returns bytes; RuneCountInString counts code points, matching the character count used by the other examples.",
    },
    {
      question: "What should a CLI do for an unknown flag?",
      options: [
        "Ignore it and continue",
        "Print usage and return a non-zero exit code",
        "Delete the user's file",
      ],
      correctIndex: 1,
      explanation:
        "A predictable CLI reports the problem and exits non-zero so scripts and CI can detect the failure.",
    },
  ],
};
