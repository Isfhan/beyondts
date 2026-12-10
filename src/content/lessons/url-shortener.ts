import type { Lesson } from "./types";

export const urlShortener: Lesson = {
  slug: "url-shortener",
  number: 33,
  title: "Build a small URL shortener",
  description:
    "Make short codes, store web addresses, and look them up the same way every time.",
  difficulty: "Advanced",
  minutes: 30,
  moduleId: "real-projects",
  learn: [
    "How short codes are made and stored",
    "Why a lookup should tell a missing code apart from an empty address",
    "What changes when a shortener becomes a real service",
  ],
  typescript: {
    intro:
      "A shortener is a small lookup. The core is a map from a code to a destination address, plus a way to make codes that stay the same for a given count. The redirect layer from Lesson 24 can wrap this module. A redirect is an HTTP answer that sends the caller somewhere else. HTTP is the set of rules for web requests.",
    points: [
      "A `Map` stores each code and its address in memory. A real service saves them somewhere that survives a restart.",
      "Codes must be unique. A counter is easy, but it shows the order, and someone can guess the next code.",
      "Lookup returns `undefined` when a code is missing. That lines up with status 404, which means not found.",
      "The redirect layer would answer with status 302 or 307 and a `Location` header, or with 404 if the code is missing. `Location` is the header that carries the destination address.",
    ],
  },
  comparison: {
    problem:
      "Shorten two web addresses, look up one code, and look up a code that does not exist. Print the code, the destination, and a clear missing result.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 6,
            note: "This brings in printing and `strconv`, which turns the number id into text for the code.",
            typescript: "In TypeScript, string and number tools are already available.",
          },
          {
            from: 8,
            to: 9,
            note: "The map and the counter live for the whole program, which keeps this demo small. A real service would keep them in a store with a lock, so only one task changes the data at a time.",
            typescript: "In TypeScript, a `Map` and a `nextId` number hold the same data. A `Map` stores a value under a key.",
          },
          {
            from: 11,
            to: 16,
            note: "`strconv.Itoa` turns the id into a decimal code. The counter then goes up, the URL is stored, and the code is returned.",
            typescript: "In TypeScript, `nextId.toString(36)` makes the code, and `urls.set` stores the URL.",
          },
          {
            from: 18,
            to: 21,
            note: "`resolve` returns the URL and a second value that is true or false. That second value makes a missing code obvious. Go calls this the comma-ok form.",
            typescript: "In TypeScript, `urls.get` returns the URL, or `undefined` when the code is missing.",
          },
          {
            from: 23,
            to: 42,
            note: "This shortens two URLs, looks one up, and prints `not found` when a code is missing.",
            typescript: "In TypeScript, the same calls print the code, the URL, the missing result, and the second code.",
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
            note: "This brings in `HashMap`, the store of codes and URLs.",
            typescript: "In TypeScript, `Map` is already available. A `Map` stores a value under a key.",
          },
          {
            from: 3,
            to: 6,
            note: "`Shortener` keeps the map and the next id. This value is the one that holds them.",
            typescript: "In TypeScript, a `Map` plus a `nextId` number hold the same data.",
          },
          {
            from: 8,
            to: 14,
            note: "`new` creates an empty map and starts the next id at 1.",
            typescript: "In TypeScript, `new Map()` and `let nextId = 1` start the same way.",
          },
          {
            from: 16,
            to: 28,
            note: "`&mut self` means this method looks at the shortener and can change it, without taking it away. It makes the code, stores the URL, and returns the code.",
            typescript: "In TypeScript, `shorten` changes the `Map` and returns the code text.",
          },
          {
            from: 30,
            to: 38,
            note: "`&self` means this method only looks at the shortener and cannot change it. It returns `Option<&str>`: the stored text, looked at without taking it, or a missing value.",
            typescript: "In TypeScript, `urls.get` returns the text, or `undefined` when the code is missing.",
          },
          {
            from: 40,
            to: 59,
            note: "This creates the shortener, shortens two URLs, and looks up the docs code. `unwrap_or` uses the stored URL when it is there, and `\"not found\"` when the value is missing.",
            typescript: "In TypeScript, `??` uses `\"not found\"` when `resolve` comes back with nothing.",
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
      "The codes are plain numbers so the three versions stay easy to compare. A real shortener usually uses a wider set of characters and ids that are hard to guess or clash. The data lives only in memory, so it disappears when the program stops.",
  },
  differences: {
    go: {
      summary: "Go uses a map, and the two-value lookup people call comma-ok.",
      points: [
        "`map[string]string` is the store in memory. A missing key returns the empty starting value unless you use the two-value form.",
        "`strconv.Itoa` turns the rising number into a decimal string.",
        "`resolve` returns `(string, bool)`, so an empty address is different from a missing code.",
        "Data at the top of the file keeps this demo small. A real service would wrap the store in a struct, or in a small module, with a mutex or a database. A mutex is a lock so only one task changes the data at a time.",
        "The redirect handler from the REST lesson could call `resolve` and set `Location`.",
      ],
    },
    rust: {
      summary: "Rust keeps the store and its actions in a struct the shortener owns.",
      points: [
        "`HashMap<String, String>` owns both the codes and the addresses.",
        "`shorten` takes `&mut self` because it inserts a row and raises the counter.",
        "`resolve` takes `&self` and returns `Option<&str>`. It looks at the stored text without taking it out of the map.",
        "`unwrap_or` turns a missing `Option` into text you can print. There is no throw.",
        "If a web service runs tasks at the same time, the store needs a lock or a database. A plain `HashMap` is not safe to share across threads without a lock. A thread is a separate path of work.",
      ],
    },
    caveat:
      "This project is the lookup itself. A complete service also needs web path matching, redirects, saving, expiry, counts of visits, protection from abuse, and a plan when two codes clash. The HTTP lessons show how to wrap this logic in a real server.",
  },
  takeaways: [
    "A shortener looks up a short code and returns a destination address.",
    "Use a two-value lookup, or `Option`, so missing is obvious. An empty string is not the same as a missing address.",
    "A rising id is easy. It also shows the order, and someone can guess the next code.",
    "Keep code making and storage separate from the HTTP redirect layer. HTTP is the set of rules for web requests.",
    "Saving, clashes, and protection from abuse are what turn this demo into a service.",
  ],
  exercise: {
    task: "Add expiry to the shortener. Store a time with each address, and return not found after that time has passed.",
    requirements: [
      "Use a fixed expiry for the demo so the output is the same every time.",
      "Lookup should return not found when the code has expired.",
      "Pass the store and the clock in, so the behavior can be tested.",
      "In Rust, decide whether lookup should return `Option`, or a `Result` with an Expired error.",
      "Explain how a real service would clean up expired rows.",
    ],
    hint: "In the test, pass a timestamp, or a small clock function, into the lookup. Do not read the real clock there. In Rust, an error type with `Missing` and `Expired` makes the failure obvious.",
  },
  quiz: [
    {
      question: "Why return a bool or an `Option` from a shortener lookup?",
      options: [
        "To make the address longer",
        "To tell a missing code apart from a real value",
        "Because maps cannot store strings",
      ],
      correctIndex: 1,
      explanation:
        "A missing key and an empty value are different. The bool or `Option` makes that difference obvious, and it lines up with status 404, which means not found.",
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
        "A redirect tells the caller where to go. The `Location` header carries the destination address. Status 302 and 307 are common redirect numbers.",
    },
    {
      question: "Why is a short code that counts upward a weak fit for a public service?",
      options: [
        "It cannot be stored in a database",
        "It shows the order, and someone can guess the next code",
        "It is always longer than a random code",
      ],
      correctIndex: 1,
      explanation:
        "Ids in order are easy to guess. That is fine for a demo. A public shortener usually prefers random or encoded ids, and a check when two codes would clash.",
    },
  ],
};
