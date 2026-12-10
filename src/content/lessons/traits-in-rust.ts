import type { Lesson } from "./types";

export const traitsInRust: Lesson = {
  slug: "traits-in-rust",
  number: 13,
  title: "Interfaces, traits and shared behavior",
  description:
    "Compare TypeScript and Go interfaces with Rust traits. See how each language defines shared methods.",
  difficulty: "Intermediate",
  minutes: 11,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language describes what something must be able to do",
    "Why a Go type matches an interface without saying so",
    "When Rust uses `dyn` to pick a method at runtime, and when it uses a generic",
  ],
  typescript: {
    intro:
      "You already know TypeScript interfaces. A `Notifier` is any type with a `send` method. A function can accept it without knowing the real class.",
    points: [
      "TypeScript checks the shape. A class matches `Notifier` if it has a matching `send` method. `implements Notifier` is optional.",
      "`implements` asks TypeScript to check the shape while you write. It has no runtime effect.",
      "TypeScript removes interfaces during the build. At runtime, the interface adds nothing to the object.",
      "A class can match several interfaces. An interface can also extend another interface.",
    ],
  },
  comparison: {
    problem:
      "Send a welcome message through email and SMS notifiers. One function should accept either type. It should return a string that starts with the channel name.",
    code: {
      typescript: {
        filename: "notify.ts",
        code: `interface Notifier {
  send(message: string): string;
}

class EmailNotifier implements Notifier {
  send(message: string): string {
    return \`Email: \${message}\`;
  }
}

class SmsNotifier implements Notifier {
  send(message: string): string {
    return \`SMS: \${message}\`;
  }
}

function notify(
  notifier: Notifier,
  name: string,
): string {
  const text = \`Welcome, \${name}!\`;
  return notifier.send(text);
}

const email = new EmailNotifier();
const sms = new SmsNotifier();

console.log(notify(email, "Ada"));
console.log(notify(sms, "Ada"));`,
        output: `Email: Welcome, Ada!
SMS: Welcome, Ada!`,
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
            note: "Import `fmt` to print the two messages.",
            typescript: "`console` is built in, so TypeScript needs no import.",
          },
          {
            from: 5,
            to: 7,
            note: "`Notifier` lists one required method. Any type with this exact `Send` method matches it. Go has no `implements` keyword.",
            typescript: "TypeScript also checks a shape. A class can write `implements`, but the matching shape is enough.",
          },
          {
            from: 9,
            to: 15,
            note: "`EmailNotifier` is an empty struct because it stores no data. Its value receiver adds `Send` to the type.",
            typescript: "TypeScript puts `send` inside the class. It does not use a separate receiver name.",
          },
          {
            from: 17,
            to: 23,
            note: "`SMSNotifier` has the same method, so it matches `Notifier` automatically. No registration is needed.",
            typescript: "A second TypeScript class can match the same interface. This check has no runtime effect.",
          },
          {
            from: 25,
            to: 31,
            note: "`notify` takes a `Notifier`, builds the message, and calls `Send`. The real method is chosen at runtime.",
            typescript: "A TypeScript function can also take `Notifier`. At runtime, it receives the real object.",
          },
          {
            from: 33,
            to: 39,
            note: "`main` starts the program. It creates both notifier values and passes them to `notify`.",
            typescript: "TypeScript creates both objects with `new` and passes them to `notify`.",
          },
        ],
        code: `package main

import "fmt"

type Notifier interface {
    Send(message string) string
}

type EmailNotifier struct{}

func (EmailNotifier) Send(
    message string,
) string {
    return "Email: " + message
}

type SMSNotifier struct{}

func (SMSNotifier) Send(
    message string,
) string {
    return "SMS: " + message
}

func notify(
    notifier Notifier,
    name string,
) string {
    message := "Welcome, " + name + "!"
    return notifier.Send(message)
}

func main() {
    email := EmailNotifier{}
    sms := SMSNotifier{}

    fmt.Println(notify(email, "Ada"))
    fmt.Println(notify(sms, "Ada"))
}`,
        output: `Email: Welcome, Ada!
SMS: Welcome, Ada!`,
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "`Notifier` lists required methods. `&self` borrows the value. `send` returns a new `String` for the caller.",
            typescript: "TypeScript lists the same method in an interface. It checks the shape while you write, with no separate `impl` block.",
          },
          {
            from: 5,
            to: 6,
            note: "These unit structs have no fields. They give the methods a type to attach to.",
            typescript: "A TypeScript class with no fields can serve the same purpose.",
          },
          {
            from: 8,
            to: 12,
            note: "This `impl` adds `Notifier` to `EmailNotifier`. You must write it before the compiler accepts the type as a `Notifier`.",
            typescript: "A TypeScript class can write `implements Notifier`. TypeScript still checks the shape while you write.",
          },
          {
            from: 14,
            to: 18,
            note: "A second `impl` gives `SmsNotifier` its own `send` method.",
            typescript: "Another TypeScript class can match the same interface.",
          },
          {
            from: 20,
            to: 27,
            note: "`&dyn Notifier` borrows a trait object. The function builds the message, then calls `send`. The real method is chosen at runtime.",
            typescript: "TypeScript also chooses the real method at runtime. It stores that choice differently.",
          },
          {
            from: 29,
            to: 35,
            note: "`main` starts the program. It creates both unit structs and passes borrowed references to `notify`.",
            typescript: "TypeScript creates two objects and passes them to `notify`.",
          },
        ],
        code: `trait Notifier {
    fn send(&self, text: &str) -> String;
}

struct EmailNotifier;
struct SmsNotifier;

impl Notifier for EmailNotifier {
    fn send(&self, text: &str) -> String {
        format!("Email: {text}")
    }
}

impl Notifier for SmsNotifier {
    fn send(&self, text: &str) -> String {
        format!("SMS: {text}")
    }
}

fn notify(
    notifier: &dyn Notifier,
    name: &str,
) -> String {
    let message =
        format!("Welcome, {name}!");
    notifier.send(&message)
}

fn main() {
    let email = EmailNotifier;
    let sms = SmsNotifier;

    println!("{}", notify(&email, "Ada"));
    println!("{}", notify(&sms, "Ada"));
}`,
        output: `Email: Welcome, Ada!
SMS: Welcome, Ada!`,
      },
    },
    note:
      "TypeScript and Go accept matching methods. Rust also needs an `impl`, so the compiler checks the named trait, not just the methods.",
  },
  differences: {
    go: {
      summary: "A Go interface lists required methods. A type matches it automatically.",
      points: [
        "A type matches when it has all required methods. Go has no `implements` keyword.",
        "Method names, input types, and return types must match exactly. A pointer receiver changes the type's method set.",
        "`notify` takes a `Notifier`. The struct is copied into the interface, which holds two addresses: the type and the data.",
        "`any` is the empty interface. It asks for no methods and accepts every value.",
        "Interfaces describe methods. They cannot declare data fields.",
      ],
    },
    rust: {
      summary: "A Rust trait needs an explicit `impl`. The method can be chosen before runtime or at runtime.",
      points: [
        "A trait lists required methods. You must write a block such as `impl Notifier for EmailNotifier`.",
        "`&dyn Notifier` uses a method table at runtime. A generic such as `T: Notifier` or `impl Notifier` gets a copy per real type.",
        "Use `&self` to borrow the value for reading. Using `self` would move it into `send`, so the caller could not use it again.",
        "A trait can define default methods, associated types, and constants. TypeScript and Go interfaces cannot express all of these.",
        "The orphan rule blocks an outside trait for an outside type. One must live in your crate, your Rust package.",
      ],
    },
    caveat:
      "TypeScript checks object shapes. Go checks method sets and keeps interfaces at runtime. Rust needs an `impl` before a type matches a trait.",
  },
  takeaways: [
    "TypeScript and Go interfaces describe what a value can do. Go needs no `implements` line.",
    "A Rust trait can include default methods and associated types. You add it with an `impl`.",
    "Use `&dyn Trait` for a mixed list. Use a generic or `impl Trait` when the compiler knows the real type.",
    "Go interfaces are usually small. A one-method interface such as `io.Reader` is easier to reuse than a large one.",
    "A trait shares methods, not fields. It is not a class.",
  ],
  exercise: {
    task: "Define a `Logger` with a `log` method. Create a `ConsoleLogger` and a `MemoryLogger`. Pass both to a function that logs a startup message.",
    requirements: [
      "Use an interface in TypeScript and Go. Use a trait in Rust.",
      "The function should accept the shared interface or trait, not one exact logger type.",
      "`ConsoleLogger` should return a line that starts with “console:”.",
      "`MemoryLogger` should return a line that starts with “memory:”.",
      "Print the output for both loggers.",
    ],
    hint: "Rust: use `fn run(logger: &dyn Logger)`, then `fn run<T: Logger>(logger: &T)`. Calls stay the same. Go needs no `implements`; both `Log` methods must match.",
  },
  quiz: [
    {
      question: "When does a Go type match an interface?",
      options: [
        "It stores the interface name in a field",
        "It has every required method",
        "It registers with the interface at startup",
      ],
      correctIndex: 1,
      explanation:
        "Go checks methods automatically. A struct can match an interface defined later, even in another package. It does not need to know the interface.",
    },
    {
      question: "What does `&dyn Notifier` do in Rust?",
      options: [
        "Builds a separate function copy for each type before runtime",
        "Chooses the real method at runtime through a trait object",
        "Expands text while the program is built",
      ],
      correctIndex: 1,
      explanation:
        "`dyn Notifier` is a trait object. A method table chooses the real method at runtime. Different types can share one argument or list.",
    },
    {
      question: "Why does Rust need a separate `impl Trait for Type` block?",
      options: [
        "Rust cannot check method names",
        "A matching method signature is not enough; the trait implementation must be explicit",
        "It is only needed for structs",
      ],
      correctIndex: 1,
      explanation:
        "The `impl` makes the trait implementation easy to find. It also prevents accidental matches. The orphan rule keeps implementations consistent across crates.",
    },
  ],
};
