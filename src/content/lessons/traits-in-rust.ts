import type { Lesson } from "./types";

export const traitsInRust: Lesson = {
  slug: "traits-in-rust",
  number: 13,
  title: "Interfaces, traits and shared behavior",
  description:
    "Compare a TypeScript interface, a Go interface a type matches on its own, and a Rust trait, a list of actions a type must be able to do.",
  difficulty: "Intermediate",
  minutes: 11,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language describes what something must be able to do",
    "Why a Go type matches an interface without saying so",
    "When Rust uses `dyn`, the program picks the method while it runs. A generic is the same code working for more than one type",
  ],
  typescript: {
    intro:
      "You already use an interface, a promise about what something can do. A `Notifier` is anything with a `send` method. A function can accept that interface without knowing which class is behind it.",
    points: [
      "TypeScript checks the shape. A class matches `Notifier` if it has a matching `send` method, whether or not it writes `implements Notifier`.",
      "The word `implements` asks the compiler to check the shape while you write. It means nothing when the program runs.",
      "Interfaces are removed when the program is built. When the program runs, the object is just its real class.",
      "A class can match several interfaces. An interface can build on another interface.",
    ],
  },
  comparison: {
    problem:
      "Send a welcome message through an email notifier and an SMS notifier. One function should accept either one and return a string that starts with the channel name.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in `fmt` so the two messages can be printed.",
            typescript: "`console` is already available. You do not import it.",
          },
          {
            from: 5,
            to: 7,
            note: "An interface is a promise about actions, not data. Any type with this exact `Send` method matches it. Go has no `implements` keyword.",
            typescript: "In TypeScript, an interface is a similar promise. Classes often write `implements`, but a matching shape is enough. TypeScript checks that shape while you write.",
          },
          {
            from: 9,
            to: 15,
            note: "An empty struct is enough when the type stores no data. The method's receiver is a copy, and that method attaches `Send` to `EmailNotifier`.",
            typescript: "In TypeScript, the method lives inside the class. You do not write a separate name in front of the method for the object it belongs to.",
          },
          {
            from: 17,
            to: 23,
            note: "`SMSNotifier` matches the same interface on its own, because it has the same methods. Nothing has to register it.",
            typescript: "In TypeScript, a second class can match the same interface. That check is gone when the program runs.",
          },
          {
            from: 25,
            to: 31,
            note: "`notify` accepts the interface, builds a message, and calls `Send`. The program picks the right version of `Send` when it runs. The real type does not matter here.",
            typescript: "In TypeScript, a function that takes `Notifier` does the same job. When the program runs, it receives the real object.",
          },
          {
            from: 33,
            to: 39,
            note: "`main` is where the program starts. It creates both real notifiers and passes them to the same function.",
            typescript: "In TypeScript, create two class objects with `new` and call the same function with them.",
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
            note: "A trait is a list of actions a type must be able to do. `&self` looks at the value without taking it. The method returns a new `String` that the caller keeps.",
            typescript: "In TypeScript, an interface lists the same method. TypeScript checks the shape while you write. It does not ask you to write a separate implementation block.",
          },
          {
            from: 5,
            to: 6,
            note: "These are unit structs: they have no fields. They exist so the methods have a type to attach to.",
            typescript: "In TypeScript, a class with no fields would do the same job.",
          },
          {
            from: 8,
            to: 12,
            note: "The trait is added to `EmailNotifier` in an `impl` you have to write. After that, the compiler knows this type has `send`.",
            typescript: "In TypeScript, a class can write `implements Notifier`. TypeScript still checks that the shape matches while you write.",
          },
          {
            from: 14,
            to: 18,
            note: "A separate `impl` block gives `SmsNotifier` its own version of the actions.",
            typescript: "In TypeScript, another class can match the same interface.",
          },
          {
            from: 20,
            to: 27,
            note: "`&dyn Notifier` is a trait object the function looks at without taking it. The function builds a message, then the program picks the right version of the method when it runs.",
            typescript: "In TypeScript, an argument typed as the interface also picks the right method when the program runs. How that choice is stored is different.",
          },
          {
            from: 29,
            to: 35,
            note: "`main` is where the program starts. It creates both unit structs and lets the function look at them without taking them.",
            typescript: "In TypeScript, you create two objects and pass them to the function.",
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
      "TypeScript and Go accept any value that has the right methods. Rust accepts a type only after you say it implements the trait. That extra step lets Rust check the promise from the type, not only from the methods it happens to have.",
  },
  differences: {
    go: {
      summary: "A Go interface is a promise about what something can do. A type matches it on its own when it has the right methods.",
      points: [
        "A type matches an interface on its own when it has the required methods. There is no `implements` keyword.",
        "Method names, input types, and return types must match exactly. A pointer receiver changes which methods the type is treated as having. A pointer is an address that points at the value.",
        "`notify` accepts a `Notifier` value. Passing a struct copies it into an interface. That interface holds two addresses: one for the real type, and one for the data.",
        "The empty interface, written `any` in modern Go, asks for no methods and accepts every value.",
        "Interfaces describe what something can do. They cannot declare data fields.",
      ],
    },
    rust: {
      summary: "A Rust trait must be written out. The type also shows whether the method is chosen before the program runs or while it runs.",
      points: [
        "A trait lists the actions a type must be able to do. `impl Notifier for EmailNotifier` is a separate block you must write.",
        "`&dyn Notifier` picks the method when the program runs, using a table of methods. A generic such as `T: Notifier` or `impl Notifier` is the same code working for more than one type. The compiler builds a separate copy of the function for each real type.",
        "Methods take `&self` when they only need to borrow the value, which means look at it without taking it. Taking `self` would move the value into `send`, so the caller would no longer have it.",
        "A trait can give a default method body, a type that belongs to the trait, and a constant that belongs to the trait. Interfaces in TypeScript and Go cannot express all of that.",
        "The orphan rule stops you from adding an outside trait to an outside type, unless one of them lives in your crate. A crate is your own package of Rust code.",
      ],
    },
    caveat:
      "TypeScript and Go both accept a value because of its shape, and they are not the same. TypeScript checks object shapes and lets a class match several interfaces. Go checks the set of methods and passes the interface as a real value when the program runs. In Rust, a matching method means nothing until you write the `impl`.",
  },
  takeaways: [
    "A TypeScript interface and a Go interface both describe what something can do. Go has no `implements` line.",
    "A Rust trait is a list of actions you opt into. It can include a default method, and a type that belongs to the trait.",
    "Use `&dyn Trait` when different types need to share one type. Use a generic, the same code working for more than one type, or `impl Trait`, when the real type can be chosen while you write.",
    "Go interfaces are usually small. A one-method interface such as `io.Reader` combines more easily than a large one.",
    "A trait is not a class. It shares actions, not fields, and not a way to build the value.",
  ],
  exercise: {
    task: "Define a `Logger` promise with a `log` method. Create a `ConsoleLogger` and a `MemoryLogger`, then pass both to a function that logs a startup message.",
    requirements: [
      "Use an interface, a promise about what something can do, in TypeScript and Go. Use a trait, a list of actions a type must be able to do, in Rust.",
      "The function should accept that shared promise, not one exact logger type.",
      "`ConsoleLogger` should return a line prefixed with “console:”.",
      "`MemoryLogger` should return a line prefixed with “memory:”.",
      "Print the output for both loggers.",
    ],
    hint: "For Rust, start with `fn run(logger: &dyn Logger)`. That looks at the logger without taking it, and the program picks the method while it runs. Later, change it to `fn run<T: Logger>(logger: &T)`, the same code working for more than one type, and notice that the places that call it do not change. In Go, no `implements` line is needed. Give each struct a `Log` method with the same inputs and the same output.",
  },
  quiz: [
    {
      question: "When does a Go type match an interface?",
      options: [
        "When it stores the interface name inside the type",
        "When it has every method the interface asks for",
        "When it signs up with the interface as the program starts",
      ],
      correctIndex: 1,
      explanation:
        "Matching is automatic and based on the methods the type has. A struct can match an interface defined later, even in another package, without knowing about it.",
    },
    {
      question: "What does `&dyn Notifier` choose in Rust?",
      options: [
        "A separate copy of the function for each type, chosen before the program runs",
        "The program picks the method while it runs, through a trait object",
        "Text that gets expanded while the program is built",
      ],
      correctIndex: 1,
      explanation:
        "`dyn Notifier` is a trait object, a value you call through a list of required actions. The call goes through a table of methods when the program runs. Different real types can share one function argument or one list.",
    },
    {
      question: "Why must Rust write `impl Trait for Type` in its own block?",
      options: [
        "Rust cannot look at method names",
        "A trait is a named promise. A matching method, with the same inputs and output, is not enough on its own",
        "You only write it when the type is a struct, a group of named fields",
      ],
      correctIndex: 1,
      explanation:
        "Rust requires you to write the implementation. That keeps the actions easy to find, and it stops a type from matching a trait by accident. The orphan rule also keeps implementations consistent across crates, which are packages of Rust code.",
    },
  ],
};
