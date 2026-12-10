import type { Lesson } from "./types";

export const jsonSerialization: Lesson = {
  slug: "json-serialization",
  number: 23,
  title: "JSON serialization",
  description:
    "Turn a value into JSON text and read it back. See why TypeScript still needs a runtime check.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "backend-development",
  learn: [
    "How each language maps field names to JSON names",
    "Why Go and Rust can fail while converting values",
    "Why TypeScript must check data from outside your program",
  ],
  typescript: {
    intro:
      "JSON is a text format for data. `JSON.stringify` writes it, and `JSON.parse` reads it. TypeScript's checks do not validate the text.",
    points: [
      "Property names become JSON names. Build a different object first if you need other names.",
      "`JSON.stringify` skips `undefined` properties. It converts a `Date` to text with its built-in JSON form.",
      "`JSON.parse` returns `any`. `as User` tells the compiler to trust you. It does not check the data at runtime.",
      "Check outside data before you use it. Use a validation library or your own checks.",
    ],
  },
  comparison: {
    problem:
      "Turn one user into JSON text, parse it back, and print the name in uppercase. All three examples print the same text.",
    code: {
      typescript: {
        filename: "json.ts",
        code: `type User = {
  id: number;
  name: string;
  active: boolean;
};

const user: User = {
  id: 1,
  name: "Ada",
  active: true,
};

const text = JSON.stringify(user);
console.log(text);

const parsed = JSON.parse(text) as User;
console.log(parsed.name.toUpperCase());`,
        output: `{"id":1,"name":"Ada","active":true}
ADA`,
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`package main` marks this file as a program you can run.",
            typescript: "TypeScript has no `package` line.",
          },
          {
            from: 3,
            to: 7,
            note: "The imports add JSON tools, printing, and text case conversion.",
            typescript: "TypeScript's `JSON` object is built in. You do not import it.",
          },
          {
            from: 9,
            to: 13,
            note: "`User` has named fields. The `json` tags set their JSON names. Only fields with capital letters appear, in struct order.",
            typescript: "A TypeScript `type` describes the same fields. `JSON.stringify` uses their names as written.",
          },
          {
            from: 15,
            to: 20,
            note: "This creates a `User` and fills each field by name.",
            typescript: "A TypeScript object written in place creates the same value.",
          },
          {
            from: 22,
            to: 27,
            note: "`json.Marshal` returns JSON bytes and an error. The code checks the error before printing the text.",
            typescript: "`JSON.stringify(user)` returns the text directly.",
          },
          {
            from: 28,
            to: 34,
            note: "`&parsed` points to an empty `User`. `json.Unmarshal` fills its fields. Bad JSON returns an error.",
            typescript: "`JSON.parse` returns a value. Use `as User` or a real check before treating it as a `User`. `as User` does not check the data.",
          },
          {
            from: 36,
            to: 38,
            note: "`strings.ToUpper` changes the parsed name to uppercase. `fmt.Println` prints it. The last `}` ends `main`.",
            typescript: "`toUpperCase()` changes the parsed name to uppercase.",
          },
        ],
        code: `package main

import (
    "encoding/json"
    "fmt"
    "strings"
)

type User struct {
    ID     int    \`json:"id"\`
    Name   string \`json:"name"\`
    Active bool   \`json:"active"\`
}

func main() {
    user := User{
        ID:     1,
        Name:   "Ada",
        Active: true,
    }

    data, err := json.Marshal(user)
    if err != nil {
        panic(err)
    }
    fmt.Println(string(data))

    var parsed User
    if err := json.Unmarshal(
        data,
        &parsed,
    ); err != nil {
        panic(err)
    }

    name := strings.ToUpper(parsed.Name)
    fmt.Println(name)
}`,
        output: `{"id":1,"name":"Ada","active":true}
ADA`,
      },
      rust: {
        filename: "main.rs",
        rustCrates: ["serde", "serde_json"],
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`Serialize` and `Deserialize` let `serde` generate the JSON conversion code.",
            typescript: "TypeScript has built-in JSON tools. You do not import a converter.",
          },
          {
            from: 3,
            to: 8,
            note: "`derive` generates code to turn `User` into JSON and back. Field names become JSON names.",
            typescript: "A TypeScript object type describes the fields. It does not generate JSON code.",
          },
          {
            from: 10,
            to: 15,
            note: "This creates a `User`. Its `name` is an owned `String`.",
            typescript: "A TypeScript object written in place holds the same data.",
          },
          {
            from: 17,
            to: 20,
            note: "`serde_json::to_string` borrows `user` and returns JSON text or an error. `unwrap` stops on an error. Then the code prints the text.",
            typescript: "`JSON.stringify` returns text. It does not return a success-or-error value.",
          },
          {
            from: 22,
            to: 28,
            note: "`from_str` parses the text into a `User`. Bad JSON returns an error. The code uppercases and prints the name. The last `}` ends `main`.",
            typescript: "`JSON.parse` does not check the value's type. Check it at runtime before you trust it.",
          },
        ],
        code: `use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct User {
    id: u32,
    name: String,
    active: bool,
}

fn main() {
    let user = User {
        id: 1,
        name: String::from("Ada"),
        active: true,
    };

    let text =
        serde_json::to_string(&user)
            .unwrap();
    println!("{text}");

    let parsed: User =
        serde_json::from_str(&text)
            .unwrap();
    let upper =
        parsed.name.to_uppercase();
    println!("{upper}");
}`,
        output: `{"id":1,"name":"Ada","active":true}
ADA`,
      },
    },
    note:
      "The JSON matches, but the checks differ. TypeScript trusts `as User`. Go checks parse errors and uses struct tags. Rust checks the parsed shape through `serde`.",
  },
  differences: {
    go: {
      summary: "Go uses field tags and returns errors as values.",
      points: [
        "A `json` tag sets the field's JSON name. Go skips fields whose names start with a lowercase letter.",
        "`json.Marshal` returns bytes and an error. `json.Unmarshal` needs a pointer to fill the target.",
        "A missing JSON name leaves the Go field at its zero value. This differs from requiring the field.",
        "`json.Encoder` and `json.Decoder` work with data streams. They often handle HTTP request and response bodies.",
        "JSON property order follows the field order in the struct.",
      ],
    },
    rust: {
      summary: "Rust uses `serde` traits. These traits define how to convert values to JSON and back.",
      points: [
        "`serde` generates `Serialize` and `Deserialize` code. Field names become JSON names unless you change them.",
        "`serde_json::to_string` borrows a value and returns a `Result`. `from_str` parses text into the requested type.",
        "A parse failure returns an error value. It does not hide the problem inside the object.",
        "`serde` tags can rename fields, skip empty values, or format enums. You do not write the JSON code by hand.",
        "`serde` is a library you add. It is not in Rust's standard library. List it in `Cargo.toml`.",
      ],
    },
    caveat:
      "`as User` does not check data at runtime. Network JSON can have wrong fields or types. Go and Rust check types, but not rules such as a positive id.",
  },
  takeaways: [
    "JSON is text for data. It does not carry your program's types. Each language must map fields to JSON names.",
    "Go uses field tags and errors. Rust uses `serde` and `Result`. TypeScript uses built-in JSON tools.",
    "`as User` does not check outside data. Parse into `unknown`, then validate the value.",
    "In Go, exported fields and `json` tags decide the JSON shape.",
    "In Rust, add serde on purpose. The `derive` line shows the field mapping in code.",
  ],
  exercise: {
    task: "Turn an order into JSON text. It has an id, a customer name, and a list of item names. Read it back and print the item count.",
    requirements: [
      "Use an object type in TypeScript. Use a Go struct with `json` tags and a `serde` struct in Rust.",
      "Use the JSON names `id`, `customer`, and `items`.",
      "Print the JSON text, then the item count.",
      "In TypeScript, validate the parsed value at runtime. Do not only write `as` and trust it.",
      "In Rust, return a `Result` from `main`, or use `unwrap` on purpose for this demo.",
    ],
    hint: "Start with the JSON text you want. Use the names `id`, `customer`, and `items`. Then test a missing name and an item that is not text.",
  },
  quiz: [
    {
      question: "What does `JSON.parse` return in TypeScript?",
      options: [
        "A value checked against your expected type",
        "`any`, unless you assert or validate it",
        "A `Result` with a parse error",
      ],
      correctIndex: 1,
      explanation:
        "`JSON.parse` returns `any`. A variable type does not add a runtime check. You must add your own check before you trust the value.",
    },
    {
      question: "How does Go map a JSON name to a struct field?",
      options: [
        "It always uses the field name as written",
        "A tag such as `json:\"id\"` sets the name",
        "Field order alone picks the name",
      ],
      correctIndex: 1,
      explanation:
        "The tag sets the JSON name. Without a tag, `encoding/json` uses the field name. The field must be exported, or Go skips it.",
    },
    {
      question: "Which Rust traits let `serde` convert a struct to JSON and back?",
      options: ["`Display` and `Debug`", "`Serialize` and `Deserialize`", "`Read` and `Write`"],
      correctIndex: 1,
      explanation:
        "`Serialize` and `Deserialize` define the conversion. A trait is a shared behavior added to a type. `serde_json` provides the JSON format.",
    },
  ],
};
