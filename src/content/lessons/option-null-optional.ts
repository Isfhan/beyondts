import type { Lesson } from "./types";

export const optionNullOptional: Lesson = {
  slug: "option-null-optional",
  number: 16,
  title: "Option, null and optional values",
  description:
    "Learn how Go and Rust show a value that might be missing. Compare them with TypeScript's `undefined`.",
  difficulty: "Intermediate",
  minutes: 9,
  moduleId: "intermediate-concepts",
  learn: [
    "How TypeScript, Go, and Rust show a value that might be missing",
    "Why Go sometimes needs a `bool` with a value",
    "How a Rust lifetime keeps `Option<&T>` references safe",
  ],
  typescript: {
    intro:
      "With `strictNullChecks`, TypeScript makes you check `undefined` in a type. It means a value is missing. `Array.find` and `Map.get` may return no value.",
    points: [
      "`string | undefined` means a string or a missing value. With strict null checks, you must check it before use.",
      "`user?.role ?? \"unknown\"` uses `?.` and `??` to handle a missing value.",
      "`undefined` can still come from untyped JSON, `any`, or a missing property at runtime. Always check external data.",
      "TypeScript also has `null`. Using both `null` and `undefined` can confuse callers. Many teams use only `undefined`.",
    ],
  },
  comparison: {
    problem:
      "Look up a user's role by name. Print the role if the user exists. If not, print a friendly message. Notice how each language reports a missing user.",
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
            note: "`package main` marks this file as a runnable Go program.",
            typescript: "TypeScript needs no package line.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` to print roles and missing-user messages.",
            typescript: "`console` is already available.",
          },
          {
            from: 5,
            to: 8,
            note: "`User` defines the fields used by the lookup.",
            typescript: "A TypeScript object type describes the same fields.",
          },
          {
            from: 10,
            to: 21,
            note: "`findRole` returns a role and a `bool`. An empty role is valid, so `\"\"` alone cannot mean missing. A missing user returns `\"\", false`.",
            typescript: "`Array.find` returns `User | undefined`. Then `found?.role` gives `string | undefined`. TypeScript needs no separate `bool`.",
          },
          {
            from: 23,
            to: 38,
            note: "`main` starts the program, builds the list, and loops over names. `role, ok := findRole(...)` uses comma-ok: `ok` says whether a role was found.",
            typescript: "TypeScript can use a loop too. It must check the returned value for `undefined` before using it.",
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
            note: "`User` stores two strings. Neither field can be missing, and Rust has no `null`.",
            typescript: "A TypeScript object can also store strings. A missing property would be `undefined`.",
          },
          {
            from: 6,
            to: 16,
            note: "The lifetime `'a` links the returned text to `users`. `Option<&str>` may be missing. `find` returns an `Option`, and `map` gets the role.",
            typescript: "The return type is `string | undefined`. TypeScript needs no lifetime label because its garbage collector tracks the string.",
          },
          {
            from: 18,
            to: 42,
            note: "`vec!` stores the users. `match` handles `Some` and `None`, so you cannot skip the missing case. It prints the borrowed role before `users` is freed.",
            typescript: "TypeScript uses an array and checks for `undefined`. Its garbage collector handles memory cleanup.",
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
      "Go returns the role and a `bool`. Rust returns an `Option` that holds a borrowed string or no value. Both make you handle a missing user before printing a role.",
  },
  differences: {
    go: {
      summary: "Go can show a missing value with `nil` or a zero value, the type's default. It can also return an extra value, such as a `bool`.",
      points: [
        "The `comma-ok` pattern returns `(value, true)` when found and `(zero, false)` when missing. The `bool` adds information that the zero value lacks.",
        "An empty string is a real value. It cannot mean missing by itself, so the `bool` is needed.",
        "Pointers, maps, slices, interfaces, and channels can be `nil`. A nil map lookup returns the zero value. Sending to a nil channel blocks forever.",
        "The compiler does not force you to check the `bool`. Safe code depends on the function design and careful review.",
        "The lookup needs no extra allocation for `(string, bool)`. It is also easy to read for small values.",
      ],
    },
    rust: {
      summary: "Rust uses the `Option<T>` enum for missing values. You must handle both `Some(T)` and `None`.",
      points: [
        "`Option<T>` is either `Some(T)` or `None`. A `T` cannot contain null.",
        "`match` must handle both cases. `unwrap()` also works, but it panics on `None`. That makes the risk easy to spot in code.",
        "`Option<&'a str>` borrows text from `users`. The lifetime `'a` stops the reference from outliving the list.",
        "Helpers like `map`, `and_then`, `unwrap_or`, and `ok_or` transform the value or return an error. They do not return early.",
        "Use `Option<String>` to own the text. Use `Option<&str>` to borrow it. The return type shows this choice.",
      ],
    },
    caveat:
      "TypeScript allows `undefined`, `null`, or both. Go allows `nil`, a `bool`, or a zero value. Rust usually uses `Option<T>`. `unsafe` code and panics need care.",
  },
  takeaways: [
    "Use `string | undefined` in TypeScript. Turn on `strictNullChecks` so the compiler requires a check.",
    "In Go, add a `bool` or error when zero is a valid answer. `nil` works for pointers, maps, slices, interfaces, and channels.",
    "In Rust, use `Option<T>` for a missing value. Prefer `match` or helpers like `map` over `unwrap`.",
    "The lifetime on `Option<&str>` links the reference to its source. It stops you from returning a reference to freed data.",
    "Use `Result<T, E>` in Rust or a Go error when missing means failure. `Option` means not found, not why it failed.",
  ],
  exercise: {
    task: "Find a user's email by id. Print the email if it exists. Otherwise, print a clear message instead of crashing.",
    requirements: [
      "Use `string | undefined` in TypeScript and `(string, bool)` in Go. In Rust, use `Option<&str>` or `Option<String>`.",
      "Include one user with an email and one without.",
      "Print the email if present. Otherwise, print “No email for user 2”.",
      "Do not use `unwrap` in Rust or `panic` in Go.",
    ],
    hint: "`Option<&str>` needs a lifetime when it borrows from `Vec<User>`. Or return `Option<String>` with `clone()`. This copies text but makes missing values clear.",
  },
  quiz: [
    {
      question: "What is `Option<T>` in Rust?",
      options: [
        "An address that points at a value and can be empty",
        "An enum with two cases: `Some(T)` for a value and `None` for a missing value",
        "A compiler note with no value at runtime",
      ],
      correctIndex: 1,
      explanation:
        "`Option<T>` is a standard library enum with two cases. It exists at runtime and can hold a value or no value.",
    },
    {
      question: "Why does Go's `findRole` return a `bool` as well as a string?",
      options: [
        "Because Go does not allow a function to return a string",
        "Because an empty string is a real value and cannot mean missing by itself",
        "Because a `bool` makes the function run faster",
      ],
      correctIndex: 1,
      explanation:
        "The `bool` separates a found empty string from no result. A zero value gives a default, but it cannot say whether a value was found.",
    },
    {
      question: "What does `'a` in `fn find_role<'a>(users: &'a [User], ...) -> Option<&'a str>` mean?",
      options: [
        "The returned reference lasts for exactly one second",
        "The returned reference is tied to how long the `users` list lives",
        "The function asks for new memory for a string",
      ],
      correctIndex: 1,
      explanation:
        "The lifetime links the returned reference to `users`. A borrow reads data without taking ownership. The compiler rejects uses after `users` is freed.",
    },
  ],
};
