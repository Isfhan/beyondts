import type { Lesson } from "./types";

export const traitsInRust: Lesson = {
  slug: "traits-in-rust",
  number: 13,
  title: "Interfaces, traits and shared behavior",
  description:
    "Compare TypeScript interfaces, implicit Go interfaces and Rust traits in one program.",
  difficulty: "Intermediate",
  minutes: 11,
  moduleId: "intermediate-concepts",
  learn: [
    "How each language defines a behavior boundary",
    "Why Go interfaces are satisfied implicitly",
    "When Rust uses dyn dispatch instead of a generic",
  ],
  typescript: {
    intro:
      "You already use interfaces to describe behavior. A Notifier is anything with a send method. Functions can accept that interface without knowing which concrete class is behind it.",
    points: [
      "TypeScript is structurally typed. A class satisfies Notifier if it has a compatible send method, whether or not it writes implements Notifier.",
      "The implements keyword gives you an explicit compile-time check, but it has no runtime meaning.",
      "Interfaces are erased. At runtime the object is just its concrete class.",
      "A class can implement several interfaces, and an interface can extend another interface.",
    ],
  },
  comparison: {
    problem:
      "Send a welcome message through an email notifier and an SMS notifier. One function should accept either implementation and return a channel-prefixed string.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is needed.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports formatting for the two printed messages.",
            typescript: "The console is globally available.",
          },
          {
            from: 5,
            to: 7,
            note: "An interface lists behavior, not data. Any type with this exact `Send` method satisfies it; there is no `implements` keyword.",
            typescript: "An interface looks similar, but classes often declare `implements`. TypeScript satisfaction is also structural.",
          },
          {
            from: 9,
            to: 15,
            note: "An empty struct is enough for stateless behavior. A value-receiver method attaches `Send` to EmailNotifier.",
            typescript: "A class holds the method. Methods live in the class body rather than in a separate receiver declaration.",
          },
          {
            from: 17,
            to: 23,
            note: "SMSNotifier independently gains the same interface by having the same method set. No registration is involved.",
            typescript: "A second class can implement the same interface; the interface is erased at runtime.",
          },
          {
            from: 25,
            to: 31,
            note: "`notify` accepts the interface, builds a message and calls `Send` dynamically. The concrete type does not matter here.",
            typescript: "A function taking `Notifier` has the same role. At runtime it receives the concrete object.",
          },
          {
            from: 33,
            to: 39,
            note: "`main` creates both concrete notifiers and passes them to the same function.",
            typescript: "Construct two class instances and call the same function with them.",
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
            note: "A trait declares shared behavior. `&self` borrows the receiver, and the method returns an owned String.",
            typescript: "An interface declares the same method signature. Rust traits are explicit contracts, not structural object shapes.",
          },
          {
            from: 5,
            to: 6,
            note: "Unit structs have no fields; they exist to attach behavior.",
            typescript: "A class with no fields would serve the same purpose.",
          },
          {
            from: 8,
            to: 12,
            note: "The trait is implemented explicitly for EmailNotifier. The compiler now knows this type has `send`.",
            typescript: "A class writes `implements Notifier`; TypeScript still checks compatibility structurally.",
          },
          {
            from: 14,
            to: 18,
            note: "A separate impl block gives SmsNotifier its own behavior.",
            typescript: "Another class implements the same interface.",
          },
          {
            from: 20,
            to: 27,
            note: "`&dyn Notifier` uses a trait object and dynamic dispatch. The function builds a message and calls the method through the vtable.",
            typescript: "An interface-typed argument is dynamically dispatched too, though the runtime representation differs.",
          },
          {
            from: 29,
            to: 35,
            note: "`main` creates both unit structs and borrows them into the common function.",
            typescript: "Create two instances and pass them to the function.",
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
      "The TypeScript and Go versions accept any value with the right methods. The Rust version accepts only types that explicitly implement the trait. That extra step buys coherence and lets the compiler check trait bounds at the type level.",
  },
  differences: {
    go: {
      summary: "Go interfaces are implicit contracts based on method sets.",
      points: [
        "A type satisfies an interface automatically when its method set includes the required methods. There is no implements keyword.",
        "Method names, parameter types and return types must match exactly. A pointer receiver affects which method set the type has.",
        "notify accepts a Notifier value. Passing a struct copies it into an interface containing a type pointer and a data pointer.",
        "The empty interface, written any in modern Go, has no required methods and accepts every value.",
        "Interfaces describe behavior only. They cannot declare data fields.",
      ],
    },
    rust: {
      summary: "Rust traits make implementation explicit and dispatch choice visible.",
      points: [
        "A trait declares behavior. impl Notifier for EmailNotifier is a separate, explicit declaration.",
        "&dyn Notifier uses dynamic dispatch through a vtable. A generic parameter such as T: Notifier or impl Notifier would monomorphize the function for each concrete type instead.",
        "Methods take &self when they only need to borrow the receiver. Taking self would move the value into send.",
        "Traits can provide default method bodies, associated types and associated constants. Interfaces in TypeScript and Go cannot express all of that.",
        "The orphan rule prevents you from implementing an external trait for an external type unless one of them is local to your crate.",
      ],
    },
    caveat:
      "TypeScript and Go are both structurally typed at this boundary, but they are not identical. TypeScript checks object shapes and lets a class implement several interfaces; Go checks method sets and passes interfaces as runtime values. Rust is nominal: a matching method name means nothing until you write the impl.",
  },
  takeaways: [
    "A TypeScript interface and a Go interface both describe behavior, but Go has no implements declaration.",
    "Rust traits are closer to explicit interfaces with default methods and associated types.",
    "Use &dyn Trait when you need heterogeneous values behind one type. Use generics or impl Trait when the concrete type can be chosen at compile time.",
    "Go's interfaces are usually small. One-method interfaces such as io.Reader compose better than large ones.",
    "Traits are not classes. They share behavior, not fields or constructors.",
  ],
  exercise: {
    task: "Define a Logger abstraction with a log method. Create a ConsoleLogger and a MemoryLogger, then pass both to a function that logs a startup message.",
    requirements: [
      "Use an interface in TypeScript and Go, and a trait in Rust.",
      "The function should accept the abstraction, not a concrete logger.",
      "ConsoleLogger should return a line prefixed with “console:”.",
      "MemoryLogger should return a line prefixed with “memory:”.",
      "Print the output for both loggers.",
    ],
    hint: "For Rust, start with fn run(logger: &dyn Logger). Later, change it to fn run<T: Logger>(logger: &T) and notice that the call sites do not change. In Go, no implements line is needed; just give each struct a Log method with the exact signature.",
  },
  quiz: [
    {
      question: "When does a Go type satisfy an interface?",
      options: [
        "When it embeds the interface name",
        "When its method set contains every method in the interface",
        "When it is registered with the interface at startup",
      ],
      correctIndex: 1,
      explanation:
        "Satisfaction is implicit and based on method sets. A struct can satisfy an interface defined later, even in another package, without knowing about it.",
    },
    {
      question: "What does &dyn Notifier choose in Rust?",
      options: [
        "Static dispatch with a separate copy per type",
        "Dynamic dispatch through a trait object",
        "A compile-time macro expansion",
      ],
      correctIndex: 1,
      explanation:
        "dyn Notifier is a trait object. The call goes through a vtable at runtime, which allows different concrete types in the same collection or function parameter.",
    },
    {
      question: "Why must Rust write impl Trait for Type explicitly?",
      options: [
        "Rust cannot inspect method names",
        "Traits are nominal contracts; a matching method signature alone is not enough",
        "It is only required when the type is a struct",
      ],
      correctIndex: 1,
      explanation:
        "Rust requires an explicit implementation, which keeps behavior discoverable and prevents accidental interface satisfaction. The orphan rule adds coherence guarantees across crates.",
    },
  ],
};
