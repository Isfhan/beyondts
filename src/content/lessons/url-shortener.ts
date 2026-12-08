import type { Lesson } from "./types";

export const urlShortener: Lesson = {
  slug: "url-shortener",
  number: 33,
  title: "Build a small URL shortener",
  description:
    "Generate short codes, store URLs and resolve them with a predictable API.",
  difficulty: "Advanced",
  minutes: 30,
  moduleId: "real-projects",
  learn: [
    "How short codes are generated and stored",
    "Why lookup should distinguish missing from empty",
    "What changes when a shortener becomes a real service",
  ],
  typescript: {
    intro:
      "A shortener is a small lookup service. The core is a map from code to destination URL, plus an ID strategy that produces stable codes. The HTTP redirect layer from Lesson 24 can wrap this module.",
    points: [
      "A Map stores the code-to-URL relationship in memory. A production service uses durable storage.",
      "Codes must be unique. An incrementing ID is simple but reveals ordering and makes enumeration easy.",
      "Lookup returns `undefined` when a code is absent, which maps naturally to a 404 response.",
      "The redirect layer would respond with 302 or 307 and a Location header, or 404 if the code is missing.",
    ],
  },
  comparison: {
    problem:
      "Shorten two URLs, resolve one code, and look up a code that does not exist. Print the code, destination and a friendly missing result.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 6,
            note: "Imports formatting and integer-to-string conversion for codes.",
            typescript: "String and Number methods are built in.",
          },
          {
            from: 8,
            to: 9,
            note: "Global map and counter keep the demo small. A real service would put these in a store with concurrency protection.",
            typescript: "A Map and a counter variable play the same role.",
          },
          {
            from: 11,
            to: 16,
            note: "Generate a decimal code, increment the counter, store the URL and return the code.",
            typescript: "`nextId.toString(36)` generates the code and Map.set stores it.",
          },
          {
            from: 18,
            to: 21,
            note: "Return the URL and a bool using comma-ok, so missing is explicit.",
            typescript: "Map.get returns string or undefined.",
          },
          {
            from: 23,
            to: 42,
            note: "Shorten two URLs, resolve one, and print a friendly message for a missing code.",
            typescript: "The same operations print code, URL, missing and second code.",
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
            note: "Imports HashMap for the code-to-URL store.",
            typescript: "Map is built into the JavaScript runtime.",
          },
          {
            from: 3,
            to: 6,
            note: "The Shortener owns the map and the next numeric id.",
            typescript: "A Map plus a counter model the same state.",
          },
          {
            from: 8,
            to: 14,
            note: "The constructor creates an empty map and starts ids at one.",
            typescript: "A new Map and nextId variable do the same.",
          },
          {
            from: 16,
            to: 28,
            note: "shorten borrows self mutably, generates the code, stores the URL and returns the code.",
            typescript: "shorten mutates the Map and returns the code string.",
          },
          {
            from: 30,
            to: 38,
            note: "resolve borrows self immutably and returns Option<&str>. Missing stays explicit.",
            typescript: "Map.get returns string or undefined.",
          },
          {
            from: 40,
            to: 59,
            note: "Create the shortener, shorten two URLs, resolve the docs code and handle the missing lookup with unwrap_or.",
            typescript: "The same calls and nullish fallback print the expected lines.",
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
      "The codes are decimal here so the three implementations stay simple. Real shorteners usually use a larger alphabet and a collision-resistant ID strategy. Storage is in memory, so the data disappears when the process exits.",
  },
  differences: {
    go: {
      summary: "Go uses a map and the comma-ok idiom for lookup.",
      points: [
        "`map[string]string` is the in-memory store. A missing key returns the zero value unless you use the two-value form.",
        "`strconv.Itoa` converts the incrementing integer to a decimal string.",
        "`resolve` returns (string, bool), so an empty URL is distinguishable from a missing code.",
        "Global state makes this a small demo. A real service would wrap the store in a struct or repository with a mutex or database.",
        "The HTTP redirect handler from the REST lesson could call resolve and set Location.",
      ],
    },
    rust: {
      summary: "Rust puts the store and its operations in an owned struct.",
      points: [
        "`HashMap<String, String>` owns both the codes and URLs.",
        "`shorten` takes `&mut self` because it inserts and increments the counter.",
        "`resolve` takes `&self` and returns `Option<&str>`, borrowing directly from the map.",
        "`unwrap_or` turns a missing Option into a display value without an exception.",
        "For a concurrent web service, the store needs synchronization or a database; a plain HashMap is not shared safely across threads without a lock.",
      ],
    },
    caveat:
      "This is a library-level project. A complete service also needs HTTP routing, redirects, persistence, expiry, analytics, abuse protection and collision handling. The HTTP lessons show how to wrap this logic in a real server.",
  },
  takeaways: [
    "A shortener is a lookup from a short code to a destination URL.",
    "Use a two-value lookup or Option so missing is explicit; an empty string is not a missing URL.",
    "Incrementing IDs are easy but leak ordering and are easy to enumerate.",
    "Separate code generation and storage from the HTTP redirect layer.",
    "Persistence, collisions and abuse protection are the difference between a demo and a service.",
  ],
  exercise: {
    task: "Add expiration to the shortener. Store an expiry timestamp with each URL and return not found after it passes.",
    requirements: [
      "Use a fixed expiry for the demo so the output is deterministic.",
      "Resolve should return not found when the code is expired.",
      "Keep the store and the clock injectable so the behavior can be tested.",
      "In Rust, decide whether resolve should return Option or a Result with an Expired error.",
      "Explain how a real service would clean up expired rows.",
    ],
    hint: "Do not compare against the real clock in the test. Pass a timestamp or a small clock function into the resolver. In Rust, a custom error enum with Missing and Expired makes the failure explicit.",
  },
  quiz: [
    {
      question: "Why return a bool or Option from a shortener lookup?",
      options: [
        "To make the URL longer",
        "To distinguish a missing code from a valid value",
        "Because maps cannot store strings",
      ],
      correctIndex: 1,
      explanation:
        "A missing key and an empty value are different states. The bool or Option makes that distinction explicit and maps cleanly to a 404.",
    },
    {
      question: "What HTTP status and header does a successful redirect normally use?",
      options: [
        "200 with no headers",
        "302 or 307 with a Location header",
        "500 with a Set-Cookie header",
      ],
      correctIndex: 1,
      explanation:
        "A redirect tells the client where to go. The Location header carries the destination URL; 302/307 are common redirect statuses.",
    },
    {
      question: "Why is an incrementing short code not ideal for production?",
      options: [
        "It cannot be stored in a database",
        "It reveals order and makes enumeration easy",
        "It is always longer than a random code",
      ],
      correctIndex: 1,
      explanation:
        "Sequential IDs are predictable. That is fine for a demo, but a public shortener usually prefers random or encoded identifiers with collision checks.",
    },
  ],
};
