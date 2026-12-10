import type { Lesson } from "./types";

export const interfacesInTypeScriptAndGo: Lesson = {
  slug: "interfaces-in-typescript-and-go",
  number: 12,
  title: "Interfaces in TypeScript and Go",
  description:
    "What an interface promises, how Go matches it automatically, and what it costs at runtime.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "intermediate-concepts",
  learn: [
    "Why TypeScript checks an interface's shape only while you write",
    "How Go matches an interface without the word `implements`",
    "What a Go interface value holds at runtime",
  ],
  typescript: {
    intro:
      "A TypeScript interface lists required fields and methods. Any matching value can use it. The build removes it and adds no method table or extra memory.",
    points: [
      "`implements` is optional. It records your intent. The compiler also accepts any value with a matching shape.",
      "Two classes can match one interface without sharing a parent. They only need the same shape.",
      "An interface can extend another interface. You can also combine it with a type alias, another name for a type.",
      "TypeScript removes the interface at build time. At runtime, the object's own methods do the work.",
    ],
  },
  comparison: {
    problem:
      "Send one message to a list of recipients. TypeScript and Go use interfaces. Rust uses a trait object for the mixed list.",
    code: {
      typescript: {
        filename: "notify.ts",
        code: `interface Notifier {
  send(message: string): string;
}

class Email {
  send(message: string): string {
    return \`email: \${message}\`;
  }
}

class Sms {
  send(message: string): string {
    return \`sms: \${message}\`;
  }
}

function sendAll(items: Notifier[]) {
  for (const item of items) {
    console.log(item.send("hello"));
  }
}

sendAll([new Email(), new Sms()]);`,
        output: "email: hello\nsms: hello",
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "The `package main` line marks this file as a runnable program.",
            typescript: "TypeScript files do not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "Import `fmt` so the program can print.",
            typescript: "`console.log` is already built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`Notifier` lists one required method. Any type with that exact `Send` method can be a `Notifier`.",
            typescript: "TypeScript checks the same shape while you write.",
          },
          {
            from: 9,
            to: 13,
            note: "`Email` is an empty struct, so it stores no data. Its value receiver adds `Send`. `Email` then matches `Notifier` without an `implements` line.",
            typescript: "The TypeScript class has a matching method. It does not need `implements`.",
          },
          {
            from: 15,
            to: 19,
            note: "`SMS` has the same `Send` method, so it also matches `Notifier`. The interface does not name the real type.",
            typescript: "The `Sms` class matches because it has the same shape.",
          },
          {
            from: 21,
            to: 25,
            note: "`sendAll` takes a slice of `Notifier` values. Each call finds the method for the real type at runtime.",
            typescript: "TypeScript calls each object's own method. The interface does not exist at runtime.",
          },
          {
            from: 27,
            to: 29,
            note: "The list converts both values to `Notifier`. The last `}` ends `main`.",
            typescript: "TypeScript accepts the array because both objects have the required shape.",
          },
        ],
        code: `package main

import "fmt"

type Notifier interface {
    Send(msg string) string
}

type Email struct{}

func (Email) Send(msg string) string {
    return "email: " + msg
}

type SMS struct{}

func (SMS) Send(msg string) string {
    return "sms: " + msg
}

func sendAll(items []Notifier) {
    for _, item := range items {
        fmt.Println(item.Send("hello"))
    }
}

func main() {
    sendAll([]Notifier{Email{}, SMS{}})
}`,
        output: "email: hello\nsms: hello",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`Notifier` lists required methods. Rust does not add them automatically. You must write an `impl Notifier for Type` block.",
            typescript: "TypeScript checks the shape while you write. A matching class needs no extra step.",
          },
          {
            from: 5,
            to: 6,
            note: "`Email` and `Sms` have no fields. Rust calls them zero-sized types. They exist to carry the methods.",
            typescript: "TypeScript creates these objects with `new Email()` and `new Sms()`.",
          },
          {
            from: 8,
            to: 12,
            note: "`impl Notifier for Email` adds `send` to `Email`. `&self` borrows the value. `format!` builds the message.",
            typescript: "The TypeScript `Email` class declares a `send` method with a matching shape.",
          },
          {
            from: 14,
            to: 18,
            note: "A second `impl` block gives `Sms` its own `send` method. The two types share no parent class.",
            typescript: "The TypeScript `Sms` class matches the same interface through its shape.",
          },
          {
            from: 20,
            to: 20,
            note: "`Notifiers` is a slice of boxed trait objects. A slice views a list. `Box` stores each value behind a pointer. `dyn` chooses the method at runtime.",
            typescript: "TypeScript uses `Notifier[]`. It does not need to box each item.",
          },
          {
            from: 22,
            to: 26,
            note: "`send_all` borrows the list and calls `send` on each value. Each trait object selects the real method at runtime.",
            typescript: "TypeScript's loop calls each object's `send` method directly.",
          },
          {
            from: 28,
            to: 35,
            note: "The boxes hold `Email` and `Sms` as trait objects. The vector stores the boxes. `send_all` borrows the vector. The last `}` ends `main`.",
            typescript: "TypeScript uses a `Notifier[]` array without boxing each item.",
          },
        ],
        code: `trait Notifier {
    fn send(&self, msg: &str) -> String;
}

struct Email;
struct Sms;

impl Notifier for Email {
    fn send(&self, msg: &str) -> String {
        format!("email: {}", msg)
    }
}

impl Notifier for Sms {
    fn send(&self, msg: &str) -> String {
        format!("sms: {}", msg)
    }
}

type Notifiers = [Box<dyn Notifier>];

fn send_all(items: &Notifiers) {
    for n in items {
        println!("{}", n.send("hello"));
    }
}

fn main() {
    let items: Vec<Box<dyn Notifier>> =
        vec![
            Box::new(Email),
            Box::new(Sms),
        ];
    send_all(&items);
}`,
        output: "email: hello\nsms: hello",
      },
    },
    note:
      "TypeScript removes interfaces at build time. Go keeps them to find the real type at runtime. Rust trait objects use a method table at runtime.",
  },
  differences: {
    go: {
      summary: "A type matches a Go interface automatically. The interface remains a real value at runtime.",
      points: [
        "Go has no `implements` keyword. A type matches when it has every required method.",
        "An interface holds a type and value. A nil interface holds neither. An interface holding a typed nil pointer is not nil.",
        "A call on an interface chooses the method at runtime. Storing a value may need extra memory if it must live longer than the function.",
        "`any` is the empty interface and accepts every value. The compiler does not know the real type until you check it.",
      ],
    },
    rust: {
      summary: "A Rust trait needs an explicit implementation. Generics choose methods before runtime; trait objects choose them at runtime.",
      points: [
        "A type must write `impl Trait for Type`. The orphan rule controls where you can write it.",
        "`fn send<T: Notifier>(item: &T)` is a generic. The compiler builds a separate version for each real type.",
        "`Box<dyn Notifier>` stores a pointer and a method table. Different real types can share one list.",
        "A trait object has no fixed size. Store it behind a sized pointer such as `Box`, `&`, or `Rc`.",
      ],
    },
    caveat:
      "TypeScript removes interfaces. Go keeps them as runtime values. Rust traits need an `impl`. Generics choose methods before runtime; `dyn` chooses at runtime.",
  },
  takeaways: [
    "A TypeScript interface describes a shape. It is removed during the build.",
    "A Go type matches an interface automatically. You do not write `implements`.",
    "A Go interface holds a type and value. An interface with a typed nil pointer is not nil.",
    "Rust traits need an `impl`. Use a generic for a version per type. Use `dyn` for a list of different types.",
    "Depend on what an object can do, not on its exact type.",
  ],
  exercise: {
    task: "Create a `Describable` interface with a `describe` method. Give it to a Book and a Movie. Print both through one shared list.",
    requirements: [
      "TypeScript: define an interface without `implements`. Show that both classes match by shape.",
      "Go: define an interface and two structs. Give each method a value receiver.",
      "Rust: define a trait and use `Box<dyn Describable>` for the mixed list.",
      "Print two lines through one loop.",
      "Explain why Go needs no `implements` keyword.",
    ],
    hint: "TypeScript can use `Describable[]`. Go can use `[]Describable{Book{}, Movie{}}`. Rust can use `Vec<Box<dyn Describable>>` and borrow it in the loop.",
  },
  quiz: [
    {
      question: "How does a Go type match an interface?",
      options: [
        "It writes `implements` after the type name",
        "It has every method the interface asks for",
        "It stores the interface as a field inside the type",
      ],
      correctIndex: 1,
      explanation:
        "Go checks the methods automatically. The type must have every required method with the same inputs and output.",
    },
    {
      question: "What happens to a TypeScript interface at runtime?",
      options: [
        "It is removed when the program is built",
        "It becomes a table of methods on the object",
        "It is stored in a shared list the whole program keeps",
      ],
      correctIndex: 0,
      explanation:
        "TypeScript removes the interface during the build. At runtime, the object's own methods run. No interface table is added.",
    },
    {
      question: "What does a Go interface value hold?",
      options: [
        "Only a pointer to a method table",
        "The real type and the value",
        "A copy of the interface declaration",
      ],
      correctIndex: 1,
      explanation:
        "It holds the real type and value. This is why an interface with a typed nil pointer is not nil. A typed nil pointer has a known type and no target.",
    },
  ],
};
