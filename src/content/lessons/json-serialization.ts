import type { Lesson } from "./types";

export const jsonSerialization: Lesson = {
  slug: "json-serialization",
  number: 23,
  title: "JSON serialization",
  description:
    "Turn a value into JSON, a text format for data, then read that text back. See where TypeScript stops checking.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "backend-development",
  learn: [
    "How each language turns an object's field names into names in JSON text",
    "Why turning a value into text can fail in Go and Rust",
    "Why TypeScript still needs a check when data comes in from outside",
  ],
  typescript: {
    intro:
      "JSON is a text format for data, and JavaScript speaks it directly. `JSON.stringify` turns an object into that text. `JSON.parse` turns the text back into values. TypeScript checks types inside your program. Those checks do not travel with the text.",
    points: [
      "Property names become the names in the JSON text, unless you build a different object first.",
      "`JSON.stringify` skips properties whose value is `undefined`. It turns a `Date` into text using the date's built-in JSON form.",
      "`JSON.parse` returns `any`. Writing `as User` tells the compiler to trust you. It does not check the data while the program runs.",
      "A real web API checks the incoming data with a library that checks the shape, or with checks you write, before it uses the result.",
    ],
  },
  comparison: {
    problem:
      "Turn one user into JSON text, read that text back into a user value, and print the name in uppercase. JSON is a text format for data. All three versions produce the same text.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 7,
            note: "These lines bring in tools for JSON text, printing, and changing the case of text.",
            typescript: "In TypeScript, `JSON` is already built in, so you do not import it.",
          },
          {
            from: 9,
            to: 13,
            note: "`User` is a group of named fields. The tag after each field, such as `json:\"id\"`, sets the JSON name. Only fields that start with a capital letter are included. The field order becomes the order of the JSON properties.",
            typescript: "In TypeScript, a `type` describes the same shape. `JSON.stringify` uses the property names as they are written.",
          },
          {
            from: 15,
            to: 20,
            note: "This builds a `User` by filling in each field by name.",
            typescript: "In TypeScript, an object written in place creates the same value.",
          },
          {
            from: 22,
            to: 27,
            note: "`json.Marshal` turns the value into JSON bytes and also returns an error. The error is checked before the text is printed.",
            typescript: "In TypeScript, `JSON.stringify(user)` returns the text directly.",
          },
          {
            from: 28,
            to: 34,
            note: "`&parsed` points at an empty `User`. `json.Unmarshal` follows that pointer and fills the fields. If the text cannot be read as JSON, it returns an error.",
            typescript: "In TypeScript, `JSON.parse` returns a value. You need a real check, or `as User`, before treating it as a `User`. `as User` does not check the data.",
          },
          {
            from: 36,
            to: 38,
            note: "The parsed name is made uppercase and printed. The filled-in `User` is now in memory. The closing `}` ends `main`.",
            typescript: "In TypeScript, `toUpperCase` is called on the parsed name.",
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
            note: "This brings in `Serialize` and `Deserialize`. The `derive` line below uses them to write the JSON code.",
            typescript: "In TypeScript, JSON is already built in. You do not import a tool that turns values into text.",
          },
          {
            from: 3,
            to: 8,
            note: "`derive` writes the code that turns this group of fields into JSON and back. Each field name becomes a JSON name.",
            typescript: "In TypeScript, an object type describes the shape. No extra JSON code is generated for you.",
          },
          {
            from: 10,
            to: 15,
            note: "This creates the `User`. The name is a `String` that the `User` keeps.",
            typescript: "In TypeScript, an object written in place holds the same data.",
          },
          {
            from: 17,
            to: 20,
            note: "`serde_json::to_string` looks at the value without taking it, and turns it into JSON text. The answer is a success or an error. `unwrap` stops the program if that step fails. Then the text is printed.",
            typescript: "In TypeScript, `JSON.stringify` returns text. It does not hand back a success-or-error value.",
          },
          {
            from: 22,
            to: 28,
            note: "The text is turned back into a `User`, the name is made uppercase, and it is printed. Bad JSON would come back as an error from `from_str`. The closing `}` ends `main`.",
            typescript: "In TypeScript, `JSON.parse` gives a value whose type is not checked. You need a check while the program is running before you trust it.",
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
      "The JSON text matches. The checks do not. TypeScript trusts you after it parses. Go checks the error from reading JSON, and uses the field labels on the struct. Rust builds the field mapping before the program runs, and gives back a `Result` when the text does not match the expected shape.",
  },
  differences: {
    go: {
      summary: "Go uses field labels and hands back an error value.",
      points: [
        "The `json` label after a field sets the name in the text. A field must start with a capital letter or Go skips it. A field that starts with a small letter is left out.",
        "`json.Marshal` returns bytes and an error. That step turns the value into text. `json.Unmarshal` needs a pointer so it can fill the destination.",
        "A missing name in the JSON text leaves the Go field at its empty starting value. That can be useful. It is a different check from requiring the field.",
        "`json.Encoder` and `json.Decoder` work with a stream of data. They are common around web request and response bodies.",
        "The order of names in the JSON text follows the order of fields in the struct.",
      ],
    },
    rust: {
      summary: "Rust turns a value into JSON text through traits, which are shared behaviors you add to a type.",
      points: [
        "Serde writes the `Serialize` and `Deserialize` code for the struct. Those traits say how to turn the value into text and back. Field names become JSON names unless you change them.",
        "`serde_json::to_string` looks at the value without taking it, and returns a `Result`. That is success with a `String`, or an error. `from_str` reads the text into the type you asked for.",
        "A bad parse is an error value. It does not hide inside the object and surprise you later.",
        "Serde labels can rename a field, skip an empty value, or choose how a choice type is written. You do not write the JSON code by hand.",
        "Serde is a library you add. It is not part of Rust's standard tools. A real service lists it in `Cargo.toml`.",
      ],
    },
    caveat:
      "The TypeScript code uses `as User`. That is a promise to the compiler. It is not a check while the program runs. JSON from the network can still have the wrong fields or the wrong kinds of values. Go and Rust check the shape when the target type requires it. They do not, on their own, check rules such as a positive id or a name that is not empty.",
  },
  takeaways: [
    "JSON is a text format for data. It has no types of its own. Every language needs a way to map fields to names in that text.",
    "Go uses field labels and error values. Rust uses serde traits and `Result`. TypeScript uses the built-in JSON functions, plus `as` when you tell the compiler to trust you.",
    "Writing `as User` in TypeScript does not check outside data. Read the text into `unknown`, then check it before you trust it.",
    "In Go, fields that start with a capital letter, plus the `json` labels, decide the shape of the text.",
    "In Rust, serde is a library you add on purpose. The `derive` line makes the mapping visible in the code.",
  ],
  exercise: {
    task: "Turn an order into JSON text. The order has an id, a customer name, and a list of item names. Read the text back and print how many items there are.",
    requirements: [
      "Use an object type in TypeScript, a struct with `json` labels in Go, and a serde struct in Rust.",
      "Use the JSON names id, customer, and items.",
      "Print the JSON text, then the number of items.",
      "In TypeScript, check the parsed value while the program runs. A small function that checks the shape is one way. Do not only write `as` and trust it.",
      "In Rust, return a `Result` from `main`, or call `unwrap` on purpose for the demo.",
    ],
    hint: "Start with the text you want. Work backward from the names id, customer, and items. Then see what each language does when a name is missing, and what happens if an item is not text.",
  },
  quiz: [
    {
      question: "What does `JSON.parse` give you in TypeScript?",
      options: [
        "A value already checked against the type you expect",
        "`any`, unless you check the result or assert it",
        "A `Result` that holds a reading error",
      ],
      correctIndex: 1,
      explanation:
        "`JSON.parse` returns `any`, even if you write a type on the variable. TypeScript does not check JSON while the program runs unless you add that check.",
    },
    {
      question: "How does Go know which JSON name belongs to a struct field?",
      options: [
        "It always uses the field name exactly as written",
        "A label such as `json:\"id\"` sets the name",
        "The field order alone picks the name",
      ],
      correctIndex: 1,
      explanation:
        "The label sets the name in the text. With no label, `encoding/json` uses the field name, and the field must start with a capital letter or it is left out.",
    },
    {
      question: "Which pair of Rust traits lets serde turn a struct into JSON and back?",
      options: ["`Display` and `Debug`", "`Serialize` and `Deserialize`", "`Read` and `Write`"],
      correctIndex: 1,
      explanation:
        "`Serialize` and `Deserialize` describe the conversion. A trait is a shared behavior you add to a type. `serde_json` supplies the JSON text format.",
    },
  ],
};
