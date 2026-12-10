import type { Lesson } from "./types";

export const mapsAndHashMaps: Lesson = {
  slug: "maps-and-hash-maps",
  number: 10,
  title: "Maps and hash maps",
  description:
    "Looking up keys, Go's two-result check, keys a map keeps, and the tools each language gives you.",
  difficulty: "Intermediate",
  minutes: 9,
  moduleId: "intermediate-concepts",
  learn: [
    "What a missing key does in TypeScript, Go, and Rust",
    "When to use Go's two-result form, the value and `ok`",
    "Why a Rust lookup returns `Option`, and when to use `entry`",
  ],
  typescript: {
    intro:
      "TypeScript gives you two common ways to look things up. An object, or a `Record`, is handy for string keys. A `Map` can use any kind of key, keeps the order you inserted, and returns `undefined` when a key is missing. Neither one gives you Go's two-result check, or Rust's `Option`.",
    points: [
      "`Map.get` returns `V | undefined`, so a missing key is part of the type.",
      "`Map.has` checks for a key without reading its value.",
      "Object keys are strings or symbols. A `Map` key can be any value. Keys are compared by whether they are the same object, or by the value itself, depending on the kind of key.",
      "A `Map` keeps the order you inserted. A Go map and a Rust `HashMap` do not promise an order when you loop.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the printing tool.",
            typescript: "`console.log` is already available.",
          },
          {
            from: 5,
            to: 9,
            note: "The program starts at `main`. This map uses text as the key and stores whole numbers. Each line needs a comma at the end.",
            typescript: "A `Map` starts empty. You add items with `set`.",
          },
          {
            from: 11,
            to: 11,
            note: "Looking up a missing key gives the empty default, which is 0 for a number. This key exists, so adding 1 updates the stored number.",
            typescript: "`get` can return `undefined`, so the code uses `?? 0` before adding.",
          },
          {
            from: 13,
            to: 14,
            note: "A plain lookup returns 3. The second form also says whether the key exists. `ok` is false because `ts` is not in the map.",
            typescript: "`has` returns false, and `get` would return `undefined`.",
          },
          {
            from: 16,
            to: 19,
            note: "The value, the yes-or-no flag, and the map size are printed. The last `}` ends `main`.",
            typescript: "The same three facts are printed from the Map.",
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
            note: "This brings `HashMap` into the file. It comes with Rust, but it is not available until you ask for it.",
            typescript: "`Map` is already available. You do not import it.",
          },
          {
            from: 3,
            to: 6,
            note: "The program starts at `main`. The map can change. Rust works out the key and value types from the items you insert.",
            typescript: "The Map is created with its types written out, then filled with `set`.",
          },
          {
            from: 8,
            to: 11,
            note: "`entry` finds the key or creates it. `or_insert(0)` puts 0 there if it was missing. The `*` follows that spot so you can add 1.",
            typescript: "`get` may return `undefined`. A Map has no built-in \"insert 0 if missing, then add\" step.",
          },
          {
            from: 13,
            to: 15,
            note: "`get` gives back either the value or nothing. The key that exists prints `Some(3)`. The missing key prints `None`. `len` says how many items are stored.",
            typescript: "`get` returns the value or `undefined`, and `has` checks whether the key exists.",
          },
          {
            from: 16,
            to: 16,
            note: "The closing `}` ends `main`.",
            typescript: "TypeScript code at the top of the file does not need a closing `main` brace.",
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
      "A missing key looks different in each language. TypeScript gives you `undefined`, and you check it. Go gives you the empty default for that type, so a second true-or-false value tells you whether the key was really there. Rust gives you `Option`, and you have to handle the missing case before you use the value.",
  },
  differences: {
    go: {
      summary:
        "Reading a map gives the starting value for that type. The two-result form, the value and `ok`, tells you if the key was there.",
      points: [
        "Reading a missing key does not stop the program. It returns the starting value for the value's type. For a number, that starting value is 0.",
        "`value, ok := m[key]` also says whether the key is there. Use the one-value form only when that starting value is a real answer.",
        "Writing to a `nil` map panics and stops the program. Reading from a `nil` map returns starting values. Create the map with `make`, or write the map out, before you store anything in it.",
        "A loop over a map does not promise an order. Sort the keys when the printed output must stay the same.",
      ],
    },
    rust: {
      summary: "A lookup returns `Option`. `entry` looks up a key and can insert one in the same step.",
      points: [
        "`get` returns `Option<&V>`, a look at the value or nothing. `get_mut` returns `Option<&mut V>`, a look you can change. Reading with brackets panics, and stops the program, when the key is missing.",
        "`entry(key).or_insert(value)` gives you a changeable look at the value that was already there, or at the one just inserted.",
        "A key must support `Eq`, so two keys can be compared, and `Hash`, so the map can turn a key into a lookup number. A key the map keeps, such as `String`, avoids trouble about how long the original text lives when the map outlasts that text.",
        "A loop over a `HashMap` does not promise an order. Collect the keys and sort them when order matters.",
      ],
    },
    caveat:
      "A TypeScript `Map` and a plain object are different tools. Object keys are always strings or symbols, and a field inherited from a parent object can confuse a lookup. `Object.hasOwn` checks only the object's own fields. `Map` keys keep their original type, and the map keeps insertion order. Go and Rust find keys with a hash, a number made from the key, and they do not promise loop order. Do not trust the order they print.",
  },
  takeaways: [
    "In Go, a missing key gives you the starting value for that type. If you also ask with `ok`, a missing key gives you `false`.",
    "Rust makes the missing case visible with `Option`.",
    "`Map.get` in TypeScript returns `undefined`. Check that before you do math.",
    "Go's two-result form and Rust's `entry` let you handle a key without looking it up twice.",
    "Sort the keys before you print. Go and Rust leave map order unset on purpose.",
  ],
  exercise: {
    task: "Count the words in the sentence \"go rust go ts go\" and print the count for each word, plus a word that is missing.",
    requirements: [
      "In TypeScript, use a `Map`. Handle a missing key without `!`, the mark that claims a value is there.",
      "In Go, use a map. For the missing lookup, use the two-result form, the value and `ok`.",
      "In Rust, use a `HashMap` and `entry` to add 1 to each count.",
      "Print the keys in sorted order so the output is the same every time.",
      "Print the size of the map.",
    ],
    hint: "Split on spaces. In Go, collect the keys and use `sort.Strings`. In Rust, collect the keys into a `Vec` and call `sort`. In TypeScript, `[...counts.keys()].sort()` gives you the keys in sorted order.",
  },
  quiz: [
    {
      question: "What does a Go map give back when you read a missing key?",
      options: [
        "An error value",
        "The starting value for the map's value type",
        "It always panics and stops the program",
      ],
      correctIndex: 1,
      explanation:
        "A missing key returns the starting value for that type. Use the two-result form, the value and `ok`, to tell a stored 0 apart from a key that was never there.",
    },
    {
      question: "What does Rust's `HashMap::get` return?",
      options: [
        "A look at the value, or a panic that stops the program",
        "`Option<&V>`",
        "The starting value for `V`",
      ],
      correctIndex: 1,
      explanation:
        "`get` returns `Option<&V>`. You must handle `None` before you use the value. Reading with brackets panics, which stops the program.",
    },
    {
      question: "Which statement about the order of a map loop is right?",
      options: [
        "Go, Rust, and a TypeScript `Map` all keep insertion order",
        "Go and Rust promise sorted order",
        "Go and Rust do not promise an order. A TypeScript `Map` keeps insertion order",
      ],
      correctIndex: 2,
      explanation:
        "Go mixes map order on purpose, and Rust does not promise an order. A TypeScript `Map` keeps the order you inserted, so it is a poor picture of the other two.",
    },
  ],
};
