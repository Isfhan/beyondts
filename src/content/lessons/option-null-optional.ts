import type { Lesson } from "./types";

export const optionNullOptional: Lesson = {
  slug: "option-null-optional",
  number: 16,
  title: "Option, null and optional values",
  description:
    "Missing values without null: undefined, comma-ok and Rust's Option<T>.",
  difficulty: "Intermediate",
  minutes: 9,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language represents a value that may be absent",
    "Why Go's zero value is not always enough",
    "How lifetimes make Rust's Option<&T> safe",
  ],
  typescript: {
    intro:
      "With strictNullChecks, TypeScript asks you to handle undefined when it appears in a type. Array.find and Map.get are familiar examples: a result may not exist.",
    points: [
      "string | undefined means the value may be present or absent. Accessing it without a check is a compile error under strict mode.",
      "Optional chaining and nullish coalescing make the absence branch readable: user?.role ?? \"unknown\".",
      "undefined can still enter from untyped JSON, any, or a missing property at runtime. Strict types help, but boundary validation still matters.",
      "There is also null in TypeScript. Two absence values can make APIs inconsistent, which is why some teams standardize on undefined.",
    ],
  },
  comparison: {
    problem:
      "Look up a user's role by name. Print the role when the user exists, and a friendly message when the user is missing. Notice how each language forces the missing case into the function's type or API.",
    code: {
      typescript: {
        filename: "lookup.ts",
        code: `type User = {
  name: string;
  role: string;
};

const users: User[] = [
  { name: "Ada", role: "admin" },
  { name: "Linus", role: "editor" },
];

function findRole(
  name: string,
): string | undefined {
  const found = users
    .find((user) => user.name === name);
  return found?.role;
}

for (const name of ["Ada", "Grace"]) {
  const role = findRole(name);
  console.log(
    role ?? \`\${name} not found\`,
  );
}`,
        output: `admin
Grace not found`,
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
            to: 3,
            note: "Imports formatting for the printed roles and errors.",
            typescript: "The console is globally available.",
          },
          {
            from: 5,
            to: 8,
            note: "The User struct defines the fields that can be looked up.",
            typescript: "An object type describes the same data.",
          },
          {
            from: 10,
            to: 21,
            note: "The lookup returns a role and a bool. The bool is essential because `\"\"` is a valid empty role. A missing user returns the zero value plus `false`.",
            typescript: "`Array.find` returns `User | undefined`. An optional chain then produces `string | undefined`; there is no separate bool.",
          },
          {
            from: 23,
            to: 38,
            note: "`main` builds a slice and loops over names. `role, ok := findRole(...)` is the comma-ok pattern: the second value says whether the first is meaningful.",
            typescript: "Use a loop and check the returned value for `undefined` before using it.",
          },
        ],
        code: `package main

import "fmt"

type User struct {
    Name string
    Role string
}

func findRole(
    users []User,
    name string,
) (string, bool) {
    for _, user := range users {
        if user.Name == name {
            return user.Role, true
        }
    }

    return "", false
}

func main() {
    users := []User{
        {Name: "Ada", Role: "admin"},
        {Name: "Linus", Role: "editor"},
    }
    names := []string{"Ada", "Grace"}

    for _, name := range names {
        role, ok := findRole(users, name)
        if !ok {
            fmt.Println(name, "not found")
            continue
        }
        fmt.Println(role)
    }
}`,
        output: `admin
Grace not found`,
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "The User struct owns both strings. There is no nullable field.",
            typescript: "An object type can hold strings; absence would be represented with `undefined` on a property.",
          },
          {
            from: 6,
            to: 16,
            note: "The lifetime `'a` says the returned `Option<&str>` borrows from the users slice. `find` returns an Option, and `map` converts a found user into its role. No null value is possible.",
            typescript: "The return type is `string | undefined`. There is no lifetime annotation because the JavaScript GC owns the string.",
          },
          {
            from: 18,
            to: 42,
            note: "`vec!` owns the users. `match` must handle `Some` and `None`, so the missing case cannot be forgotten. The borrowed role is printed before the vector is dropped.",
            typescript: "An array and a loop with an `undefined` check produce the same output with less explicit ownership.",
          },
        ],
        code: `struct User {
    name: String,
    role: String,
}

fn find_role<'a>(
    users: &'a [User],
    name: &str,
) -> Option<&'a str> {
    users
        .iter()
        .find(|user| {
            user.name.as_str() == name
        })
        .map(|user| user.role.as_str())
}

fn main() {
    let users = vec![
        User {
            name: String::from("Ada"),
            role: String::from("admin"),
        },
        User {
            name: String::from("Linus"),
            role: String::from("editor"),
        },
    ];

    for name in ["Ada", "Grace"] {
        match find_role(&users, name) {
            Some(role) => {
                println!("{role}");
            }
            None => {
                println!(
                    "{name} not found"
                );
            }
        }
    }
}`,
        output: `admin
Grace not found`,
      },
    },
    note:
      "The Go version returns a string and a bool. The Rust version returns a borrowed string inside Option, which is why the lifetime annotation is needed. These are not the same runtime representation, but all three force the caller to consider absence before printing a role.",
  },
  differences: {
    go: {
      summary: "Go uses multiple return values, nil and zero values instead of an Option type.",
      points: [
        "The comma-ok idiom returns (value, true) when found and (zero, false) when missing. The boolean carries the information that a zero value alone cannot.",
        "\"\" is a valid empty string, so it cannot represent absence by itself. This is why the bool is essential.",
        "Pointers, maps, slices, interfaces and channels can be nil. A nil map lookup is safe and returns the zero value; sending to a nil channel blocks forever.",
        "There is no compiler feature that forces you to check the bool. Go relies on API design and code review.",
        "Returning (string, bool) keeps the lookup allocation-free and easy to read for small values.",
      ],
    },
    rust: {
      summary: "Rust makes absence an enum and forces you to unwrap the branch.",
      points: [
        "Option<T> is either Some(T) or None. There is no null value that can hide in a T.",
        "match must handle both variants. Calling unwrap() is possible, but it deliberately panics on None and stands out in review.",
        "Option<&'a str> borrows data owned by users. The lifetime 'a tells the compiler that the returned reference cannot outlive the slice it came from.",
        "Combinators such as map, and_then, unwrap_or and ok_or convert absence into another value or error without early returns.",
        "An optional owned value can be Option<String>. An optional borrowed value is Option<&str>; the difference shows up in the function signature.",
      ],
    },
    caveat:
      "TypeScript can represent absence as undefined, null, or both. Go can represent it with nil, a bool, or a zero value. Rust has exactly Option<T> in its standard vocabulary, but Rust also has unsafe code and libraries that can panic. The type system guides you; it is not a guarantee that every library handles every edge case gracefully.",
  },
  takeaways: [
    "Use string | undefined for absence in TypeScript, and enable strictNullChecks so the compiler makes you handle it.",
    "In Go, pair a value with a bool or an error when zero is a legal value. nil is useful, but it is not a universal absence marker.",
    "In Rust, Option<T> is the normal way to say a value may be missing. Prefer match or combinators over unwrap in production code.",
    "The lifetime on Option<&str> describes a relationship, not a duration. It prevents returning a reference to data that has already been dropped.",
    "When an absence means “this operation failed,” prefer Result<T, E> in Rust and an error return in Go. Option is for “not found,” not for explaining why something failed.",
  ],
  exercise: {
    task: "Find a user's email address by their id. If the user or the email is missing, print a clear message instead of crashing.",
    requirements: [
      "Use string | undefined in TypeScript, (string, bool) in Go and Option<&str> or Option<String> in Rust.",
      "Include one user with an email and one without.",
      "Print the email when present and “No email for user 2” when absent.",
      "Do not use unwrap in Rust or panic in Go.",
    ],
    hint: "In Rust, returning Option<&str> from a function that borrows a Vec<User> will require a lifetime. If that feels noisy, return Option<String> with a clone and note the cost. The point is to make absence visible, not to memorize syntax.",
  },
  quiz: [
    {
      question: "What is Option<T> in Rust?",
      options: [
        "A nullable pointer",
        "An enum with Some(T) and None variants",
        "A compiler-only annotation with no runtime value",
      ],
      correctIndex: 1,
      explanation:
        "Option<T> is an enum defined in the standard library. It has exactly two variants and exists at runtime.",
    },
    {
      question: "Why does Go's findRole return a bool as well as a string?",
      options: [
        "Because Go does not allow string returns",
        "Because an empty string is a valid value and cannot signal absence by itself",
        "Because bool makes the function run faster",
      ],
      correctIndex: 1,
      explanation:
        "The bool distinguishes “found an empty string” from “nothing was found.” Go's zero values are useful defaults, but they do not carry presence information.",
    },
    {
      question: "What does the lifetime in fn find_role<'a>(users: &'a [User], ...) -> Option<&'a str> communicate?",
      options: [
        "The returned reference is valid for exactly one second",
        "The returned reference is tied to the lifetime of the users slice",
        "The function allocates a new string on the heap",
      ],
      correctIndex: 1,
      explanation:
        "The annotation links the output borrow to the input borrow. The compiler uses that relationship to reject code that keeps the reference after users is dropped.",
    },
  ],
};
