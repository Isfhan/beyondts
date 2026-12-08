import type { Lesson } from "./types";

export const mapsAndHashMaps: Lesson = {
  slug: "maps-and-hash-maps",
  number: 10,
  title: "Maps and hash maps",
  description:
    "Record lookups, comma-ok, owned keys and the set of operations each language gives you.",
  difficulty: "Intermediate",
  minutes: 9,
  moduleId: "intermediate-concepts",
  learn: [
    "How missing keys behave in TypeScript, Go and Rust",
    "When to use the Go comma-ok idiom",
    "Why Rust lookups return Option and when to use the entry API",
  ],
  typescript: {
    intro:
      "TypeScript gives you two common lookup structures. An object or Record is convenient for string keys, while a Map supports any key type, preserves insertion order and returns undefined when a key is missing. Neither one gives you Go's comma-ok or Rust's Option.",
    points: [
      "`Map.get` returns `V | undefined`, so a missing key is part of the type.",
      "`Map.has` checks for a key without reading its value.",
      "Object keys are strings or symbols; Map keys can be any value and are compared by identity or value semantics.",
      "A Map preserves insertion order, while Go maps and Rust HashMaps do not guarantee iteration order.",
    ],
  },
  comparison: {
    problem:
      "Count votes for three short keys, update one count, then check an existing key and a missing key. Look at what each language returns for the missing lookup.",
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
            note: "Declares an executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` for printing.",
            typescript: "`console.log` is built in.",
          },
          {
            from: 5,
            to: 9,
            note: "`main` is the entry point. The map literal is keyed by strings and stores ints. Trailing commas are required on each line.",
            typescript: "A `Map` starts empty and is filled with `set` calls.",
          },
          {
            from: 11,
            to: 11,
            note: "Map indexing returns a zero value when the key is missing, but here the key exists. Incrementing through the index expression updates the stored int.",
            typescript: "`get` can return undefined, so the code uses `?? 0` before adding.",
          },
          {
            from: 13,
            to: 14,
            note: "A plain lookup returns 3. The comma-ok form also reports whether the key exists; `ok` is false because `ts` is missing.",
            typescript: "`has` returns false, and `get` would return undefined.",
          },
          {
            from: 16,
            to: 19,
            note: "The value, the presence flag and the map size are printed. The final brace ends `main`.",
            typescript: "The same three facts are printed from the Map API.",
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
            note: "Brings `HashMap` into scope. It is in the standard library but not the prelude.",
            typescript: "`Map` is a global built-in.",
          },
          {
            from: 3,
            to: 6,
            note: "`main` is the entry point. The map is mutable and its key and value types are inferred from the inserts.",
            typescript: "The Map is created with explicit generic types and filled with `set` calls.",
          },
          {
            from: 8,
            to: 11,
            note: "`entry` finds or inserts the key. `or_insert(0)` supplies a default, and the returned `&mut i32` is dereferenced to increment it.",
            typescript: "`get` may return undefined; there is no entry API with a default in a Map.",
          },
          {
            from: 13,
            to: 15,
            note: "`get` returns `Option<&V>`. The existing key prints `Some(3)`, the missing key prints `None`, and `len` reports the number of entries.",
            typescript: "`get` returns the value or undefined, and `has` checks presence separately.",
          },
          {
            from: 16,
            to: 16,
            note: "The closing brace ends `main`.",
            typescript: "Top-level code needs no closing main brace.",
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
      "The missing-key results look different because each language exposes a different default. TypeScript returns undefined and asks you to check it. Go returns the value type's zero value, so the two-result comma-ok form is how you detect presence. Rust returns Option, and the compiler forces you to handle None before using the value.",
  },
  differences: {
    go: {
      summary: "Map reads return zero values; comma-ok is the presence check.",
      points: [
        "Reading a missing key does not panic. It returns the zero value for the value type.",
        "`value, ok := m[key]` reports presence. Use the one-value form only when the zero value is a valid answer.",
        "Writing to a nil map panics; reading from it returns zero values. Initialize with `make` or a literal before writing.",
        "Map iteration order is unspecified. Sort the keys when output must be stable.",
      ],
    },
    rust: {
      summary: "Lookups return Option, and the entry API combines lookup with insertion.",
      points: [
        "`get` returns `Option<&V>`; `get_mut` returns `Option<&mut V>`. Indexing with brackets panics on a missing key.",
        "`entry(key).or_insert(value)` returns a mutable reference to the existing or newly inserted value.",
        "Keys must implement Eq and Hash. Owned keys such as String avoid lifetime problems when the map outlives the source text.",
        "HashMap iteration order is unspecified. Collect and sort keys when order matters.",
      ],
    },
    caveat:
      "A TypeScript Map and an object are not interchangeable. Object keys are always strings or symbols, and inherited properties can complicate lookups; `Object.hasOwn` avoids that. Map keys keep their original type and insertion order. Go and Rust both use hash-based maps with unspecified iteration order, so never rely on the order they print in.",
  },
  takeaways: [
    "A missing key is not an error in Go; it is a zero value plus a false presence flag.",
    "Rust makes the missing case explicit with Option.",
    "TypeScript's Map.get returns undefined, so narrow it before doing arithmetic.",
    "Use Go's comma-ok and Rust's entry API to avoid double lookups.",
    "Sort keys before printing: Go and Rust map order is deliberately unspecified.",
  ],
  exercise: {
    task: "Count the words in the sentence \"go rust go ts go\" and print the count for each word plus a missing word.",
    requirements: [
      "In TypeScript, use a Map and handle a missing key without a non-null assertion.",
      "In Go, use a map and comma-ok for the missing lookup.",
      "In Rust, use a HashMap and the entry API to increment counts.",
      "Print the keys in sorted order so the output is deterministic.",
      "Print the size of the map.",
    ],
    hint: "Split on whitespace. In Go, collect the keys and use `sort.Strings`. In Rust, collect the keys into a Vec and call `sort`. In TypeScript, `[...counts.keys()].sort()` gives you a sorted key array.",
  },
  quiz: [
    {
      question: "What does a Go map return when you read a missing key?",
      options: [
        "An error value",
        "The zero value for the map's value type",
        "It always panics",
      ],
      correctIndex: 1,
      explanation:
        "A missing key returns the value type's zero value. Use the two-result comma-ok form to distinguish a real zero from a missing key.",
    },
    {
      question: "What does Rust's HashMap::get return?",
      options: [
        "A reference or a panic",
        "Option<&V>",
        "The zero value for V",
      ],
      correctIndex: 1,
      explanation:
        "`get` returns `Option<&V>`. You must handle None before using the value; indexing with brackets panics instead.",
    },
    {
      question: "Which statement about map iteration order is correct?",
      options: [
        "Go, Rust and TypeScript all preserve insertion order",
        "Go and Rust guarantee sorted order",
        "Go and Rust do not guarantee order; TypeScript Map preserves insertion order",
      ],
      correctIndex: 2,
      explanation:
        "Go and Rust deliberately randomize or leave map order unspecified. A TypeScript Map preserves insertion order, so it is not a safe mental model for the other two.",
    },
  ],
};
