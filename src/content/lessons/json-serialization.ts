import type { Lesson } from "./types";

export const jsonSerialization: Lesson = {
  slug: "json-serialization",
  number: 23,
  title: "JSON serialization",
  description:
    "Turn typed data into JSON and back, and see where TypeScript stops checking.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "backend-development",
  learn: [
    "How each language maps a struct or object to JSON keys",
    "Why serialization can fail in Go and Rust",
    "Why TypeScript needs runtime validation at the boundary",
  ],
  typescript: {
    intro:
      "JSON is native to JavaScript. `JSON.stringify` turns an object into text, and `JSON.parse` turns text back into values. The TypeScript type system helps inside your program, but it does not survive the trip.",
    points: [
      "Property names become JSON keys unless you build a different object first.",
      "`JSON.stringify` skips `undefined` properties and converts a `Date` to a string using its built-in JSON representation.",
      "`JSON.parse` returns `any`. A type assertion such as `as User` tells the compiler to trust you, but it does not validate the data.",
      "Real APIs validate payloads with a schema library or hand-written checks before using the result.",
    ],
  },
  comparison: {
    problem:
      "Serialize one user to JSON, parse the text back into a typed value, and print the user's name in uppercase. All three versions produce the same wire format.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 7,
            note: "Imports JSON encoding, formatting and string conversion.",
            typescript: "`JSON` is built into JavaScript, so no JSON import is needed.",
          },
          {
            from: 9,
            to: 13,
            note: "Struct tags map the exported fields to lowercase JSON keys. The field order sets the JSON property order.",
            typescript: "A type describes the same shape; `JSON.stringify` uses property names.",
          },
          {
            from: 15,
            to: 20,
            note: "Constructs the User with named fields.",
            typescript: "An object literal creates the same value.",
          },
          {
            from: 22,
            to: 27,
            note: "`json.Marshal` returns bytes plus an error, and the error is checked before printing the text.",
            typescript: "`JSON.stringify(user)` returns the text directly.",
          },
          {
            from: 28,
            to: 34,
            note: "Unmarshal takes a pointer to the destination and fills it. A parse failure is returned as an error.",
            typescript: "`JSON.parse` returns a value; TypeScript needs validation or an assertion.",
          },
          {
            from: 36,
            to: 38,
            note: "Uppercase the parsed name and print it. The typed struct is now in memory.",
            typescript: "Call `toUpperCase` on the parsed property.",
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
            note: "Imports the serde traits used by the derive macro.",
            typescript: "No serialization type import is needed; JSON is part of the runtime.",
          },
          {
            from: 3,
            to: 8,
            note: "`derive` generates Serialize and Deserialize implementations for the struct. Fields map to JSON keys by default.",
            typescript: "An object type describes the shape, but no generated runtime serializer is created.",
          },
          {
            from: 10,
            to: 15,
            note: "Create the User; the String is owned by the struct.",
            typescript: "An object literal creates the same data.",
          },
          {
            from: 17,
            to: 20,
            note: "`serde_json::to_string` borrows the value and returns a Result. `unwrap` panics if serialization fails.",
            typescript: "`JSON.stringify` returns text and does not produce a Result.",
          },
          {
            from: 22,
            to: 28,
            note: "Deserialize into the same User type, uppercase the name and print. A malformed payload would return an error from from_str.",
            typescript: "`JSON.parse` gives an untyped value; a runtime validator is needed before trusting it.",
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
      "The JSON strings match, but the guarantees do not. TypeScript trusts the assertion after parse. Go checks Unmarshal errors and respects struct tags. Rust derives the field mapping at compile time and returns a Result when the text does not match the schema.",
  },
  differences: {
    go: {
      summary: "Go uses struct tags and explicit error returns.",
      points: [
        "The json tags control the wire names. Exported fields are required; unexported fields are ignored.",
        "`json.Marshal` returns bytes and an error. `json.Unmarshal` needs a pointer so it can fill the destination.",
        "Missing JSON fields leave Go fields at their zero value. That may be useful, but it is not the same as a required-field check.",
        "`json.Encoder` and `json.Decoder` work with streams and are common around HTTP request and response bodies.",
        "The field order in the encoded object follows the struct declaration order.",
      ],
    },
    rust: {
      summary: "Rust makes JSON a trait-driven, typed conversion.",
      points: [
        "Serde derives `Serialize` and `Deserialize` implementations for the struct. Field names become JSON keys by default.",
        "`serde_json::to_string` borrows the value and returns a `Result<String, Error>`. `from_str` parses into the requested type.",
        "A parse failure is an error value, not a runtime surprise hidden inside the object.",
        "Serde attributes can rename fields, skip optional values and control enum representations without writing manual JSON code.",
        "Serde is an external crate, not part of Rust's standard library. Real services include it explicitly in Cargo.toml.",
      ],
    },
    caveat:
      "The TypeScript code uses `as User`, which is a promise to the compiler, not a runtime check. JSON from the network can still contain the wrong fields or types. Go and Rust validate the shape only when the target type requires it; they do not automatically validate business rules such as a positive id or a non-empty name.",
  },
  takeaways: [
    "JSON is a wire format with no type system of its own. Every language needs a mapping layer.",
    "Go uses struct tags and error values; Rust uses serde traits and Result; TypeScript uses built-in JSON functions plus its own type assertions.",
    "A TypeScript type assertion does not validate external data. Parse into `unknown` and check it before trusting it.",
    "In Go, exported fields and `json` tags determine the encoded shape.",
    "In Rust, serde is a dependency you add deliberately. Compile-time derives make the mapping explicit.",
  ],
  exercise: {
    task: "Serialize an order with an id, a customer name and a list of item names. Parse it back and print the item count.",
    requirements: [
      "Use an object type in TypeScript, a struct with JSON tags in Go, and a serde struct in Rust.",
      "Use the JSON keys id, customer and items.",
      "Print the JSON text and then the number of items.",
      "In TypeScript, parse into a type guard or validate the result instead of using a bare assertion.",
      "In Rust, return a Result from main or use unwrap deliberately for the demo.",
    ],
    hint: "Start with the wire format: what exact JSON text do you want? Work backward from those key names. Then check whether each language can deserialize a missing field and what happens if an item is not a string.",
  },
  quiz: [
    {
      question: "What does `JSON.parse` return in TypeScript?",
      options: [
        "A value validated against the expected type",
        "`any` unless you validate or assert the result",
        "A Result containing a parsing error",
      ],
      correctIndex: 1,
      explanation:
        "JSON.parse returns any, even when you annotate the destination. TypeScript does not validate runtime JSON without additional code.",
    },
    {
      question: "How does Go know which JSON key belongs to a struct field?",
      options: [
        "It always uses the field name exactly",
        "Struct tags such as `json:\"id\"` set the key",
        "The field order alone determines the key",
      ],
      correctIndex: 1,
      explanation:
        "Struct tags define the wire name. Without a tag, encoding/json uses the exported field name, with its own capitalization rules.",
    },
    {
      question: "Which Rust trait pair lets serde convert a struct to and from JSON?",
      options: ["Display and Debug", "Serialize and Deserialize", "Read and Write"],
      correctIndex: 1,
      explanation:
        "Serialize and Deserialize describe the conversion. serde_json supplies the JSON format implementation.",
    },
  ],
};
