import type { Lesson } from "./types";

export const mapsAndHashMaps: Lesson = {
  slug: "maps-and-hash-maps",
  number: 10,
  title: "Maps and hash maps",
  description:
    "Learn how each language handles missing keys. Compare TypeScript `Map`, Go maps, and Rust `HashMap`.",
  difficulty: "Intermediate",
  minutes: 9,
  moduleId: "intermediate-concepts",
  learn: [
    "What a missing key does in TypeScript, Go, and Rust",
    "When to use Go's two-result form: the value and `ok`",
    "Why Rust lookups return `Option`, and when to use `entry`",
  ],
  typescript: {
    intro:
      "TypeScript has objects, `Record`, and `Map`. `Map` accepts any key and keeps insertion order. Missing keys give `undefined`. Go uses `ok`; Rust uses `Option`.",
    points: [
      "`Map.get` returns `V | undefined`. The type shows that a key may be missing.",
      "`Map.has` checks for a key without reading its value.",
      "Object keys are strings or symbols. A `Map` accepts any key. `Map` uses identity or value comparison, depending on the key type.",
      "A `Map` keeps insertion order. Go maps and Rust `HashMap` loops do not promise an order.",
    ],
  },
  comparison: {
    problem:
      "Count votes for three keys. Update one count. Then look up an existing key and a missing key. Compare what each language returns for the missing key.",
    code: {
      typescript: {
        filename: "votes.ts",
        code: `const votes = new Map<string, number>();
votes.set("go", 2);
votes.set("rust", 1);

const go = votes.get("go") ?? 0;
votes.set("go", go + 1);

console.log(votes.get("go"));
console.log(votes.has("ts"));
console.log(votes.size);`,
        output: "3\nfalse\n2",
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
            to: 3,
            note: "The import provides printing through `fmt`.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 9,
            note: "The program starts at `main`. The map has string keys and integer values. Each entry ends with a comma.",
            typescript: "A `Map` starts empty. You add items with `set`.",
          },
          {
            from: 11,
            to: 11,
            note: "The `go` key exists, so the lookup returns `2`. Adding `1` updates the stored count.",
            typescript: "`get` can return `undefined`, so the code uses `?? 0` before adding.",
          },
          {
            from: 13,
            to: 14,
            note: "The first lookup returns `3`. The second also returns `ok`, which is `false` because `ts` is missing.",
            typescript: "`has` returns `false`, and `get` would return `undefined`.",
          },
          {
            from: 16,
            to: 19,
            note: "The code prints the value, the flag, and the map size. The final `}` closes `main`.",
            typescript: "The `Map` provides the same three facts.",
          },
        ],
        code: `package main

import "fmt"

func main() {
    votes := map[string]int{
        "go":   2,
        "rust": 1,
    }

    votes["go"]++

    goVotes := votes["go"]
    missing, ok := votes["ts"]

    fmt.Println(goVotes)
    fmt.Println(missing, ok)
    fmt.Println(len(votes))
}`,
        output: "3\n0 false\n2",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "The import makes `HashMap` available. It is part of Rust's standard library.",
            typescript: "`Map` is already available. You do not import it.",
          },
          {
            from: 3,
            to: 6,
            note: "The program starts at `main`. The map needs `mut` for changes. Rust infers its key and value types from the inserts.",
            typescript: "The code writes the `Map` types explicitly, then adds items with `set`.",
          },
          {
            from: 8,
            to: 11,
            note: "`entry` finds or creates the key. `or_insert(0)` supplies `0` if needed. The `*` allows the code to change that value.",
            typescript: "`get` may return `undefined`. A `Map` has no built-in step that inserts `0` and then adds to it.",
          },
          {
            from: 13,
            to: 15,
            note: "`get` returns a value or `None`. The existing key prints `Some(3)`, and the missing key prints `None`. `len` counts the items.",
            typescript: "`get` returns the value or `undefined`. `has` checks whether the key exists.",
          },
          {
            from: 16,
            to: 16,
            note: "The `}` closes `main`.",
            typescript: "Top-level TypeScript code needs no closing `main` brace.",
          },
        ],
        code: `use std::collections::HashMap;

fn main() {
    let mut votes = HashMap::new();
    votes.insert("go", 2);
    votes.insert("rust", 1);

    let go = votes
        .entry("go")
        .or_insert(0);
    *go += 1;

    println!("{:?}", votes.get("go"));
    println!("{:?}", votes.get("ts"));
    println!("{}", votes.len());
}`,
        output: "Some(3)\nNone\n2",
      },
    },
    note:
      "For missing keys, TypeScript gives `undefined`. Go gives the type's zero value and can also return `ok`. Rust gives `Option`, which you must handle before use.",
  },
  differences: {
    go: {
      summary:
        "A map read returns the value type's zero value. The two-result form adds `ok` to show whether the key exists.",
      points: [
        "A missing key does not stop the program. Go returns the zero value for that type, such as `0` for numbers.",
        "`value, ok := m[key]` also reports whether the key exists. Use one result only when the zero value is a valid answer.",
        "Writing to a `nil` map panics and stops the program. Reading it returns zero values. Create the map with `make` or a literal before writing.",
        "Map loops have no promised order. Sort the keys when the printed output must stay the same.",
      ],
    },
    rust: {
      summary: "A lookup returns `Option`. `entry` can find or insert a key in one step.",
      points: [
        "`get` returns `Option<&V>`. `get_mut` returns `Option<&mut V>` for changes. Bracket reads panic if the key is missing.",
        "`entry(key).or_insert(value)` returns a mutable reference to the existing value or the new value.",
        "Keys need `Eq` for comparison and `Hash` for lookup. Owned keys such as `String` avoid lifetime issues.",
        "`HashMap` loops have no promised order. Collect and sort the keys when order matters.",
      ],
    },
    caveat:
      "Inherited fields can affect object lookups. Use `Object.hasOwn` for own fields. `Map` keeps key types and insertion order. Go and Rust promise no loop order.",
  },
  takeaways: [
    "A missing Go key returns its type's zero value. The two-result form also returns `ok`, which is `false`.",
    "Rust uses `Option` to show a missing value.",
    "TypeScript `Map.get` returns `undefined`. Check it before doing math.",
    "Go's two-result form and Rust's `entry` avoid a second lookup.",
    "Sort keys before printing. Go and Rust map order is not guaranteed.",
  ],
  exercise: {
    task: "Count the words in \"go rust go ts go\". Print each word's count. Also print the count for a missing word.",
    requirements: [
      "In TypeScript, use a `Map`. Handle a missing key without `!`, which claims a value exists.",
      "In Go, use a map. Use the two-result form, the value and `ok`, for the missing lookup.",
      "In Rust, use a `HashMap`. Use `entry` to add `1` to each count.",
      "Print keys in sorted order so the output stays the same.",
      "Print the map's size.",
    ],
    hint: "Split on spaces. Go: collect keys and use `sort.Strings`. Rust: collect keys into a `Vec` and call `sort`. TypeScript: use `[...counts.keys()].sort()`.",
  },
  quiz: [
    {
      question: "What does a Go map give back when you read a missing key?",
      options: [
        "An error value",
        "The zero value for the map's value type",
        "It always panics and stops the program",
      ],
      correctIndex: 1,
      explanation:
        "A missing key returns the type's zero value. Use `value, ok := m[key]` to tell a stored `0` from a key that was never there.",
    },
    {
      question: "What does Rust's `HashMap::get` return?",
      options: [
        "A reference to the value or a panic",
        "`Option<&V>`",
        "The zero value for `V`",
      ],
      correctIndex: 1,
      explanation:
        "`get` returns `Option<&V>`. Handle `None` before using the value. Bracket reads panic and stop the program if the key is missing.",
    },
    {
      question: "Which statement about map loop order is correct?",
      options: [
        "Go, Rust, and a TypeScript `Map` all keep insertion order",
        "Go and Rust promise sorted order",
        "Go and Rust do not promise an order. A TypeScript `Map` keeps insertion order",
      ],
      correctIndex: 2,
      explanation:
        "Go randomizes map order, and Rust promises no order. A TypeScript `Map` keeps insertion order, so it does not show how the other two behave.",
    },
  ],
};
