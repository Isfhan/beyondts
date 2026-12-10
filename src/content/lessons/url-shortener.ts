import type { Lesson } from "./types";

export const urlShortener: Lesson = {
  slug: "url-shortener",
  number: 33,
  title: "Build a small URL shortener",
  description:
    "Create short codes, store web addresses, and look them up consistently.",
  difficulty: "Advanced",
  minutes: 30,
  moduleId: "real-projects",
  learn: [
    "How short codes are created and stored",
    "Why lookup must distinguish a missing code from an empty address",
    "What a real shortener needs beyond this demo",
  ],
  typescript: {
    intro:
      "A shortener maps codes to URLs and creates codes from a counter. Lesson 24's redirect layer can call it. A redirect sends callers to another URL.",
    points: [
      "A `Map` keeps codes and addresses in memory. A real service stores them so they survive a restart.",
      "Codes must be unique. A counter is simple, but it reveals order and lets people guess the next code.",
      "Lookup returns `undefined` for a missing code. This matches status 404, meaning not found.",
      "A redirect returns 302 or 307 with `Location`, which holds the destination URL. A missing code returns 404.",
    ],
  },
  comparison: {
    problem:
      "Shorten two URLs, look up one code, and try a missing code. Print the code, destination, and missing result.",
    code: {
      typescript: {
        filename: "shortener.ts",
        code: `const urls = new Map<string, string>();
let nextId = 1;

function shorten(url: string): string {
  const code = nextId.toString(36);
  nextId += 1;
  urls.set(code, url);
  return code;
}

function resolve(
  code: string,
): string | undefined {
  return urls.get(code);
}

const docs = shorten(
  "https://example.com/docs",
);
const blog = shorten(
  "https://example.com/blog",
);

console.log(\`code: \${docs}\`);
console.log(\`url: \${resolve(docs)}\`);
const missing =
  resolve("zz") ?? "not found";
console.log(\`missing: \${missing}\`);
console.log(\`second: \${blog}\`);`,
        output: `code: 1
url: https://example.com/docs
missing: not found
second: 2`,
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
            to: 6,
            note: "Imports printing and `strconv`, which converts the numeric id into code text.",
            typescript: "TypeScript already has string and number tools.",
          },
          {
            from: 8,
            to: 9,
            note: "The map and counter last for the whole program. A real service needs shared storage and a lock so only one task changes it at once.",
            typescript: "TypeScript uses a `Map` and `nextId` for the same data. A `Map` stores each value under a key.",
          },
          {
            from: 11,
            to: 16,
            note: "`strconv.Itoa` converts the id to a decimal code. The code then increases the counter, stores the URL, and returns the code.",
            typescript: "TypeScript uses `nextId.toString(36)` for the code and `urls.set` to store the URL.",
          },
          {
            from: 18,
            to: 21,
            note: "`resolve` returns the URL and a `bool`. The bool shows whether the code exists. Go calls this comma-ok.",
            typescript: "TypeScript's `urls.get` returns the URL or `undefined` for a missing code.",
          },
          {
            from: 23,
            to: 42,
            note: "Shortens two URLs, looks up one, and prints `not found` for a missing code.",
            typescript: "TypeScript prints the code, URL, missing result, and second code with the same calls.",
          },
        ],
        code: `package main

import (
    "fmt"
    "strconv"
)

var urls = map[string]string{}
var nextID = 1

func shorten(url string) string {
    code := strconv.Itoa(nextID)
    nextID++
    urls[code] = url
    return code
}

func resolve(code string) (string, bool) {
    url, ok := urls[code]
    return url, ok
}

func main() {
    docs := shorten(
        "https://example.com/docs",
    )
    blog := shorten(
        "https://example.com/blog",
    )

    fmt.Printf("code: %s\\n", docs)
    url, _ := resolve(docs)
    fmt.Printf("url: %s\\n", url)

    missing, ok := resolve("zz")
    if !ok {
        fmt.Println("missing: not found")
    } else {
        fmt.Println("missing: " + missing)
    }
    fmt.Printf("second: %s\\n", blog)
}`,
        output: `code: 1
url: https://example.com/docs
missing: not found
second: 2`,
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Imports `HashMap` to store codes and URLs.",
            typescript: "TypeScript already has `Map`, which stores values under keys.",
          },
          {
            from: 3,
            to: 6,
            note: "`Shortener` owns the map and next id.",
            typescript: "TypeScript uses a `Map` and `nextId` for the same state.",
          },
          {
            from: 8,
            to: 14,
            note: "`new` creates an empty map and sets the next id to 1.",
            typescript: "TypeScript starts with `new Map()` and `let nextId = 1`.",
          },
          {
            from: 16,
            to: 28,
            note: "`&mut self` lets `shorten` change the shortener without taking ownership. It creates a code, stores the URL, and returns the code.",
            typescript: "TypeScript's `shorten` changes the `Map` and returns the code.",
          },
          {
            from: 30,
            to: 38,
            note: "`&self` lets `resolve` read without changing the shortener. It returns `Option<&str>` for borrowed stored text or a missing value.",
            typescript: "TypeScript's `urls.get` returns the text or `undefined`.",
          },
          {
            from: 40,
            to: 59,
            note: "Creates a shortener, stores two URLs, and looks up the docs code. `unwrap_or` returns the URL or `not found`.",
            typescript: "TypeScript's `??` returns `not found` when `resolve` gives no value.",
          },
        ],
        code: `use std::collections::HashMap;

struct Shortener {
    urls: HashMap<String, String>,
    next_id: u32,
}

impl Shortener {
    fn new() -> Self {
        Self {
            urls: HashMap::new(),
            next_id: 1,
        }
    }

    fn shorten(
        &mut self,
        url: &str,
    ) -> String {
        let code =
            self.next_id.to_string();
        self.next_id += 1;
        self.urls.insert(
            code.clone(),
            url.to_string(),
        );
        code
    }

    fn resolve(
        &self,
        code: &str,
    ) -> Option<&str> {
        self.urls
            .get(code)
            .map(|url| url.as_str())
    }
}

fn main() {
    let mut shortener = Shortener::new();
    let docs = shortener.shorten(
        "https://example.com/docs",
    );
    let blog = shortener.shorten(
        "https://example.com/blog",
    );

    println!("code: {docs}");
    println!(
        "url: {}",
        shortener.resolve(&docs).unwrap()
    );
    let missing = shortener
        .resolve("zz")
        .unwrap_or("not found");
    println!("missing: {missing}");
    println!("second: {blog}");
}`,
        output: `code: 1
url: https://example.com/docs
missing: not found
second: 2`,
      },
    },
    note:
      "The demo uses number codes for easy comparison. Real shorteners need harder-to-guess codes and collision checks. Memory data disappears when the program stops.",
  },
  differences: {
    go: {
      summary: "Go uses a map and a two-value lookup called comma-ok.",
      points: [
        "`map[string]string` stores data in memory. A missing key gives an empty string unless you use the two-value form.",
        "`strconv.Itoa` converts the increasing number to a decimal string.",
        "`resolve` returns `(string, bool)`, so an empty URL differs from a missing code.",
        "Top-level data keeps this demo small. Real services need shared storage with a mutex or database. A mutex lets one task change data.",
        "The REST lesson's redirect handler can call `resolve` and set `Location`.",
      ],
    },
    rust: {
      summary: "Rust keeps the store and its methods in an owned `Shortener` struct.",
      points: [
        "`HashMap<String, String>` owns both codes and addresses.",
        "`shorten` takes `&mut self` because it adds an entry and increases the counter.",
        "`resolve` takes `&self` and returns `Option<&str>`. It borrows stored text without removing it.",
        "`unwrap_or` turns `None` into printable text. It does not throw.",
        "Concurrent services need a lock or database. A plain `HashMap` cannot be shared across threads without synchronization.",
      ],
    },
    caveat:
      "This project only implements lookup. A full service also needs routes, redirects, storage, expiry, visit counts, abuse protection, and collision handling.",
  },
  takeaways: [
    "A shortener maps a code to a destination address.",
    "Use a two-value lookup or `Option` to show what is missing. An empty string is not a missing value.",
    "Increasing ids are simple. They reveal order and make the next code easy to guess.",
    "Separate code creation and storage from HTTP redirects. HTTP defines how web requests and responses work.",
    "Storage, collision handling, and abuse protection turn this demo into a service.",
  ],
  exercise: {
    task: "Add expiry times. Store a time with each URL and return not found after it passes.",
    requirements: [
      "Use a fixed expiry time so the demo output stays consistent.",
      "Return not found when a code has expired.",
      "Pass in the store and clock so you can test lookup.",
      "In Rust, choose `Option` or a `Result` with an `Expired` error.",
      "Explain how a real service would remove expired entries.",
    ],
    hint: "Pass a fixed timestamp or clock function into lookup instead of reading the real clock. In Rust, use error variants such as `Missing` and `Expired`.",
  },
  quiz: [
    {
      question: "Why return a `bool` or `Option` from lookup?",
      options: [
        "To make the address longer",
        "To distinguish a missing code from a real value",
        "Because maps cannot store strings",
      ],
      correctIndex: 1,
      explanation:
        "A missing key differs from an empty value. A `bool` or `Option` shows the difference and supports a 404 response.",
    },
    {
      question: "Which status and header does a successful redirect normally use?",
      options: [
        "200 with no headers",
        "302 or 307 with a `Location` header",
        "500 with a `Set-Cookie` header",
      ],
      correctIndex: 1,
      explanation:
        "A redirect tells the caller where to go. `Location` holds the destination URL. Status 302 and 307 are common redirects.",
    },
    {
      question: "Why are increasing codes a poor choice for a public shortener?",
      options: [
        "They cannot be stored in a database",
        "They reveal order and make the next code easy to guess",
        "They are always longer than random codes",
      ],
      correctIndex: 1,
      explanation:
        "Ordered ids are easy to guess. That is fine for a demo. Public services usually need random or encoded ids and collision checks.",
    },
  ],
};
