import type { Lesson } from "./types";

export const optionNullOptional: Lesson = {
  slug: "option-null-optional",
  number: 16,
  title: "Option, null and optional values",
  description:
    "A missing value: `undefined`, Go's extra true-or-false result, and Rust's `Option<T>`, a value that might be missing.",
  difficulty: "Intermediate",
  minutes: 9,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language shows a value that might be missing",
    "Why Go's zero value, the default for a type, is not always enough",
    "How a lifetime, a label that ties a look at a value to the data it came from, keeps Rust's `Option<&T>` safe",
  ],
  typescript: {
    intro:
      "With `strictNullChecks`, TypeScript asks you to handle `undefined` when it appears in a type. `undefined` means the value is missing. `Array.find` and `Map.get` are familiar cases: a result may not exist.",
    points: [
      "`string | undefined` means the value may be there or missing. Using it without a check is an error while you write, when strict mode is on.",
      "Optional chaining, `?.`, and nullish coalescing, `??`, make the missing case easy to read: `user?.role ?? \"unknown\"`.",
      "`undefined` can still arrive from JSON with no types, from `any`, or from a missing property when the program runs. Strict types help. You still need to check data that comes from outside.",
      "TypeScript also has `null`. Two ways to say missing can make the functions you call inconsistent. Some teams pick `undefined` and stick to it.",
    ],
  },
  comparison: {
    problem:
      "Look up a user's role by name. Print the role when the user exists, and a friendly message when the user is missing. Notice how each language puts the missing case into the function's type or into what the function returns.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in `fmt` to print the roles and the error lines.",
            typescript: "`console` is already available.",
          },
          {
            from: 5,
            to: 8,
            note: "The `User` struct lists the fields the lookup can read.",
            typescript: "In TypeScript, an object type describes the same data.",
          },
          {
            from: 10,
            to: 21,
            note: "The lookup returns a role and a `bool`. The `bool` matters because `\"\"` is a real empty role, so an empty string alone cannot mean missing. A missing user returns the zero value, `\"\"`, plus `false`.",
            typescript: "In TypeScript, `Array.find` returns `User | undefined`, a user or a missing value. `found?.role` then gives `string | undefined`. There is no separate `bool`.",
          },
          {
            from: 23,
            to: 38,
            note: "`main` is where the program starts. It builds a list and loops over names. `role, ok := findRole(...)` is the comma-ok pattern: the second value says whether the first one is real.",
            typescript: "In TypeScript, use a loop and check the returned value for `undefined` before you use it.",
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
            note: "The `User` struct keeps both strings. No field can be missing. There is no null.",
            typescript: "In TypeScript, an object type can hold strings. A missing value would be `undefined` on a property.",
          },
          {
            from: 6,
            to: 16,
            note: "The lifetime `'a` is a label that ties the returned text to the `users` list. `Option<&str>` is a value that might be missing, and it looks at text in that list without taking it. `find` returns an `Option`, and `map` turns a found user into its role. No null is possible.",
            typescript: "In TypeScript, the return type is `string | undefined`. There is no lifetime label, because the garbage collector keeps the string while anything can still reach it.",
          },
          {
            from: 18,
            to: 42,
            note: "`vec!` builds a list that keeps the users. `match` must handle `Some` (the value is there) and `None` (it is missing), so the missing case cannot be skipped. The role is only looked at, and it is printed before the list is freed.",
            typescript: "In TypeScript, an array and a loop that checks for `undefined` produce the same output. You do not have to say who keeps the value.",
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
      "Go gives back the role and a true-or-false value that says whether it was found. Rust gives back an `Option` that either holds a look at the text or says it is missing. They are stored differently, but all three make you deal with \"not found\" before you print a role.",
  },
  differences: {
    go: {
      summary: "Go shows a missing value with an extra return value, with `nil`, or with a zero value, the default for a type.",
      points: [
        "The comma-ok pattern returns `(value, true)` when the value is found and `(zero, false)` when it is missing. The `bool` carries a fact that the zero value cannot carry on its own.",
        "`\"\"` is a real empty string, so it cannot mean missing on its own. That is why the `bool` matters.",
        "A pointer, an address that points at a value, can be `nil`. Maps, slices, interfaces, and channels can be `nil` too. Looking up a key in a nil map is safe and returns the zero value. Sending to a nil channel waits forever.",
        "Nothing in the compiler forces you to check the `bool`. Go relies on how you design the function, and on people reading the code.",
        "Returning `(string, bool)` needs no extra memory for the lookup, and it stays easy to read for small values.",
      ],
    },
    rust: {
      summary: "Rust makes a missing value an enum, a type with a fixed set of cases, and you must handle each case.",
      points: [
        "`Option<T>` is a value that might be missing. It is either `Some(T)`, the value is there, or `None`, it is missing. No null can hide inside a `T`.",
        "`match` must handle both cases. Calling `unwrap()` is possible, but it stops the program on purpose when the value is `None`. That call stands out when someone reads the code.",
        "`Option<&'a str>` borrows the data. It looks at text that `users` keeps, without taking it. The lifetime `'a` tells the compiler that the returned look cannot last longer than the list it came from.",
        "Helpers such as `map`, `and_then`, `unwrap_or`, and `ok_or` turn a missing value into another value or an error, without returning early.",
        "A value you keep can be `Option<String>`. A value you only look at is `Option<&str>`. That difference shows up in what the function says it returns.",
      ],
    },
    caveat:
      "TypeScript can show a missing value as `undefined`, as `null`, or as both. Go can show it with `nil`, with a `bool`, or with a zero value, the default for a type. Rust's usual tool is `Option<T>`, a value that might be missing. Rust also has `unsafe` code, and libraries that can stop the program. The types guide you. They do not promise that every library handles every edge case gently.",
  },
  takeaways: [
    "Use `string | undefined` for a missing value in TypeScript. Turn on `strictNullChecks` so the compiler makes you handle it.",
    "In Go, pair a value with a `bool` or an error when zero, the default for the type, is a real answer. `nil` works for pointers, maps, slices, interfaces, and channels.",
    "In Rust, `Option<T>` is the normal way to say a value might be missing. In real programs, prefer `match` or helpers such as `map` over `unwrap`.",
    "The lifetime on `Option<&str>` describes a link between values, not a length of time. It stops you from returning a look at data that has already been freed.",
    "When missing means the operation failed, prefer `Result<T, E>` in Rust and an error return in Go. `Result` is an answer that is either success or an error. `Option` means not found. It does not say why something failed.",
  ],
  exercise: {
    task: "Find a user's email address by their id. If the user or the email is missing, print a clear message instead of crashing.",
    requirements: [
      "Use `string | undefined` in TypeScript, `(string, bool)` in Go, and `Option<&str>` or `Option<String>` in Rust. `Option` is a value that might be missing.",
      "Include one user with an email and one without.",
      "Print the email when it is there, and “No email for user 2” when it is missing.",
      "Do not use `unwrap` in Rust or `panic` in Go.",
    ],
    hint: "In Rust, returning `Option<&str>` from a function that looks at a `Vec<User>` without taking it will need a lifetime, a label that ties that look to the list. If that feels noisy, return `Option<String>` with a `clone` and note the cost of the copy. The point is to make a missing value visible.",
  },
  quiz: [
    {
      question: "What is `Option<T>` in Rust?",
      options: [
        "An address that points at a value, and that address can be empty",
        "An enum, a type with fixed cases: `Some(T)` when the value is there, and `None` when it is missing",
        "A note for the compiler, with no value when the program runs",
      ],
      correctIndex: 1,
      explanation:
        "`Option<T>` is an enum in the standard library. It has exactly two cases, and it exists when the program runs. It is a value that might be missing.",
    },
    {
      question: "Why does Go's `findRole` return a `bool` as well as a string?",
      options: [
        "Because Go does not allow a function to return a string",
        "Because an empty string is a real value, so it cannot mean missing on its own",
        "Because a `bool` makes the function run faster",
      ],
      correctIndex: 1,
      explanation:
        "The `bool` separates “found an empty string” from “nothing was found.” A zero value, the default for a type, is a useful default. It does not say whether a value was found.",
    },
    {
      question: "What does the lifetime `'a` in `fn find_role<'a>(users: &'a [User], ...) -> Option<&'a str>` tell you?",
      options: [
        "The returned look at the text lasts for exactly one second",
        "The returned look at the text is tied to how long the `users` list lives",
        "The function asks for new memory for a string",
      ],
      correctIndex: 1,
      explanation:
        "The label links the returned borrow to the list that was passed in. A borrow is a look at the value without taking it. The compiler uses that link to reject code that keeps the look after `users` is freed.",
    },
  ],
};
