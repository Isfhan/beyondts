import type { Lesson } from "./types";

export const cliApplication: Lesson = {
  slug: "cli-application",
  number: 31,
  title: "Build a simple CLI application",
  description:
    "Build a small command that reads the words you type and prints how many words and characters there are.",
  difficulty: "Intermediate",
  minutes: 20,
  moduleId: "real-projects",
  learn: [
    "How the words you type on the command line arrive in each language",
    "How to use a stand-in sentence when no words are given",
    "Why counting characters is not the same as reading a string's length",
  ],
  typescript: {
    intro:
      "A Node command reads `process.argv`. The first entry is the Node program. The second is the script path. The words the user typed start at index 2.",
    points: [
      "`process.argv.slice(2)` gives the words after the script name.",
      "Joining those words rebuilds the text the user typed.",
      "`[...input].length` counts characters, including ones such as emoji. Plain `.length` counts the storage pieces JavaScript uses. Some characters use two pieces, so the two counts can differ.",
      "A real command should also exit with a number other than zero when the input is wrong, and it should print help for `--help`.",
    ],
  },
  comparison: {
    problem:
      "Count the words and the characters in the text from the command line. Characters here include ones that take more than one storage piece. If no words are passed, use “the quick brown fox” so the program still shows what it does.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 8,
            note: "This brings in printing, the command-line words (`os`), text tools (`strings`), and `utf8` for counting characters.",
            typescript: "In TypeScript, `process.argv` and the string tools are already available.",
          },
          {
            from: 10,
            to: 16,
            note: "`os.Args[1:]` drops the program's own path and keeps the words the user typed. If there are any, they are joined back into one string.",
            typescript: "In TypeScript, `process.argv.slice(2)` drops the Node program and the script path. `args.join(' ')` puts the remaining words back into one string.",
          },
          {
            from: 17,
            to: 20,
            note: "`strings.Fields` splits the text on whitespace. `RuneCountInString` counts characters. `len` would count bytes, and some characters use more than one byte.",
            typescript: "In TypeScript, splitting on whitespace counts the words. `[...input].length` counts characters. The string's `.length` can count pieces of a character.",
          },
          {
            from: 22,
            to: 27,
            note: "`Printf` prints the two counts in one sentence. When `main` returns, the program ends successfully.",
            typescript: "In TypeScript, a template string drops the two counts into the message, and `console.log` prints it.",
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
            note: "This brings in `std::env`, the tool that reads the words typed on the command line.",
            typescript: "In TypeScript, `process.argv` is already available.",
          },
          {
            from: 3,
            to: 12,
            note: "`skip(1)` drops the program's own path. `collect` keeps the remaining words, and `join` puts them back into one string. If there are no words, the program uses `\"the quick brown fox\"` so it can still run.",
            typescript: "In TypeScript, `slice(2)` drops the program and script paths, `join` rebuilds the text, and `\"the quick brown fox\"` is used when there are no words.",
          },
          {
            from: 14,
            to: 17,
            note: "`split_whitespace` counts the words. `chars().count()` counts characters. `len` would count bytes.",
            typescript: "In TypeScript, splitting on whitespace counts the words, and `[...input].length` counts characters.",
          },
          {
            from: 19,
            to: 27,
            note: "This prints the summary. `concat!` joins the two pieces of the message before the program runs, so the two numbers are passed in on their own.",
            typescript: "In TypeScript, a template string drops the numbers into the message directly.",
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
      "The default sentence keeps this demo's output the same every time it is checked. A real command-line tool would usually require input, print how to use it, and stop with an error code when the words are missing or wrong.",
  },
  differences: {
    go: {
      summary: "Go gives you the command words in the `os.Args` slice.",
      points: [
        "`os.Args[1:]` drops the program name and leaves the words the user typed.",
        "`strings.Fields` splits on any whitespace and drops empty pieces.",
        "`utf8.RuneCountInString` counts characters. Some characters use more than one byte. `len(input)` would count bytes instead.",
        "`os.Exit(code)` can set the number the process exits with. This demo leaves the usual success status.",
        "The standard `flag` package can read options such as `-count` and `-upper`.",
      ],
    },
    rust: {
      summary: "Rust reads the command words one by one, then joins the ones you keep.",
      points: [
        "`env::args()` gives the program name first, so `skip(1)` removes it.",
        "`collect()` turns the remaining words into `String` values this function owns.",
        "`split_whitespace()` counts words without building a list of the words.",
        "`chars().count()` counts characters, not bytes. `.len()` would count bytes.",
        "A real command often uses a library such as clap. The standard tools are enough for a tiny tool.",
      ],
    },
    caveat:
      "Text is tricky in every language. Counting characters is steadier than counting the storage pieces JavaScript uses, or counting bytes. What you see as one emoji, such as an emoji with a skin tone, can still be more than one of those characters. This example is a small tool on purpose. It is not a full text-processing command.",
  },
  takeaways: [
    "The first two Node entries are the Node program and the script path. The words the user typed start at index 2.",
    "Go's `os.Args` and Rust's `env::args` include the program name. Skip that name on purpose.",
    "Count characters in a way that matches what people see. Use `utf8.RuneCountInString` in Go, `chars().count()` in Rust, and `[...input].length` in JavaScript.",
    "A good command has a stand-in when nothing is typed, a help path, and an exit number that means something.",
    "Keep the reading of arguments separate from the word-count function, so you can test the count on its own.",
  ],
  exercise: {
    task: "Add a `--upper` flag that uppercases the input before counting it and printing it.",
    requirements: [
      "Accept `--upper` anywhere in the list of arguments.",
      "Print the changed input before the word count.",
      "Exit with status 2 and a short usage message for an unknown flag.",
      "Keep the demo behavior when no arguments are given.",
      "Add a test for the text change, separate from reading the arguments.",
    ],
    hint: "Read the flags first, then join the remaining words into the input. In Go, `os.Exit` stops the program right away. In Rust, `std::process::exit` does the same. In TypeScript, `process.exitCode` lets waiting output finish printing.",
  },
  quiz: [
    {
      question: "Where do the user's words start in Node's `process.argv`?",
      options: ["Index 0", "Index 1", "Index 2"],
      correctIndex: 2,
      explanation:
        "`process.argv[0]` is the Node program. `process.argv[1]` is the script path. The words the user typed begin at index 2.",
    },
    {
      question: "Why does the Go example use `utf8.RuneCountInString` instead of `len`?",
      options: [
        "`len` counts bytes, not characters",
        "`RuneCountInString` is faster for plain English letters",
        "`len` cannot be used on strings",
      ],
      correctIndex: 0,
      explanation:
        "A Go string is a sequence of bytes. `len` returns the number of bytes. `RuneCountInString` counts characters, which matches the count in the other examples.",
    },
    {
      question: "What should a command do when it sees a flag it does not know?",
      options: [
        "Ignore it and continue",
        "Print how to use it, and exit with a number other than zero",
        "Delete the user's file",
      ],
      correctIndex: 1,
      explanation:
        "A command people can rely on reports the problem and exits with a number other than zero. Scripts and automated checks can then see that it failed.",
    },
  ],
};
