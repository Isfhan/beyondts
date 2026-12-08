import type { Lesson } from "./types";

export const interfacesInTypeScriptAndGo: Lesson = {
  slug: "interfaces-in-typescript-and-go",
  number: 12,
  title: "Interfaces in TypeScript and Go",
  description:
    "Structural contracts, implicit satisfaction and the runtime cost of an interface value.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "intermediate-concepts",
  learn: [
    "Why a TypeScript interface is a compile-time shape",
    "How Go satisfies an interface without an implements keyword",
    "What a Go interface value actually holds at runtime",
  ],
  typescript: {
    intro:
      "A TypeScript interface describes a shape. Any value with the required members satisfies it, even if the value never mentions the interface. Interfaces disappear at compile time, so there is no runtime table lookup or allocation just because a class implements one.",
    points: [
      "`implements` is optional. It documents intent but does not change assignability.",
      "Structural typing means two unrelated classes can satisfy the same interface.",
      "Interfaces can extend other interfaces and can be combined with type aliases.",
      "The compiler erases the interface; runtime behavior comes from the object's own methods.",
    ],
  },
  comparison: {
    problem:
      "Notify a list of recipients through one shared contract. TypeScript uses an interface, Go uses an implicitly satisfied interface, and Rust uses a trait object.",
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
            note: "Declares an executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` for output.",
            typescript: "`console.log` is built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`Notifier` is an interface with one method. Any type with this exact method signature satisfies it.",
            typescript: "The interface declares the same shape and is checked structurally.",
          },
          {
            from: 9,
            to: 13,
            note: "`Email` is an empty struct. The value receiver method gives every Email the `Send` method, so Email satisfies Notifier without declaring it.",
            typescript: "The class has a compatible method; neither class needs `implements`.",
          },
          {
            from: 15,
            to: 19,
            note: "`SMS` is a second implementation. The interface does not care which concrete type is used.",
            typescript: "The Sms class satisfies the same interface structurally.",
          },
          {
            from: 21,
            to: 25,
            note: "`sendAll` receives a slice of interface values. Each call dispatches to the concrete type stored in the interface.",
            typescript: "The loop calls the object's own method; the interface has no runtime representation.",
          },
          {
            from: 27,
            to: 29,
            note: "The composite literal converts both values to Notifier. The final brace ends `main`.",
            typescript: "The array literal is accepted because both objects have the required shape.",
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
            note: "`Notifier` is a trait: a shared method contract. Implementations must opt in explicitly.",
            typescript: "The interface is structural, so no opt-in is required.",
          },
          {
            from: 5,
            to: 6,
            note: "`Email` and `Sms` are zero-sized structs used only to carry behavior.",
            typescript: "The classes are instantiated with `new Email()` and `new Sms()`.",
          },
          {
            from: 8,
            to: 12,
            note: "`impl Notifier for Email` attaches the trait method to Email. `&self` borrows the receiver and `format!` builds the message.",
            typescript: "The Email class declares a compatible `send` method.",
          },
          {
            from: 14,
            to: 18,
            note: "Sms implements the same trait independently. There is no shared base class.",
            typescript: "Sms satisfies the same structural interface.",
          },
          {
            from: 20,
            to: 20,
            note: "The type alias names a slice of boxed trait objects. `dyn Notifier` means dynamic dispatch through a vtable.",
            typescript: "The array is typed as Notifier[] and needs no wrapper.",
          },
          {
            from: 22,
            to: 26,
            note: "`send_all` borrows the slice and calls the trait method on each boxed value. The trait object decides which implementation runs.",
            typescript: "The loop calls each object's send method directly.",
          },
          {
            from: 28,
            to: 35,
            note: "The boxed Email and Sms values coerce to trait objects. The vector owns the boxes, and `send_all` borrows it. The final brace ends `main`.",
            typescript: "The array literal is typed as Notifier[] and accepted without boxing.",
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
      "TypeScript's interface is a compile-time shape: the object's methods do the work at runtime. Go keeps the interface at runtime as a pair of dynamic type and value, so a call dispatches through the concrete type. Rust uses a trait object when the concrete types must be mixed, paying for a vtable and the box that owns the value.",
  },
  differences: {
    go: {
      summary: "Interfaces are satisfied implicitly and exist as runtime values.",
      points: [
        "There is no `implements` keyword. A type satisfies an interface when its method set contains every required method.",
        "An interface value holds a dynamic type and a value. A nil interface has neither; an interface holding a typed nil pointer is not nil.",
        "Method calls on an interface use dynamic dispatch and can allocate when a value escapes.",
        "The empty interface, `any`, accepts every value; the compiler loses static type information until you assert it back.",
      ],
    },
    rust: {
      summary: "Traits are explicit contracts; generics give static dispatch and trait objects give dynamic dispatch.",
      points: [
        "A type must explicitly implement a trait. Coherence rules decide where those implementations may live.",
        "`fn send<T: Notifier>(item: &T)` is monomorphized: the compiler generates a version per concrete type.",
        "`Box<dyn Notifier>` stores a pointer and a vtable, allowing different concrete types in one collection.",
        "Trait objects are unsized, so they need indirection such as `Box`, `&` or `Rc`.",
      ],
    },
    caveat:
      "A TypeScript interface and a Go interface share the word but not the runtime model. TypeScript's interface is erased; Go's is a runtime value with dynamic dispatch. Rust traits look similar to interfaces, but implementations are explicit and the static-versus-dynamic dispatch choice is part of the type. Lesson 13 goes deeper into traits and blanket implementations.",
  },
  takeaways: [
    "TypeScript interfaces describe shapes and disappear at compile time.",
    "Go interfaces are satisfied implicitly; no `implements` declaration is needed.",
    "A Go interface value has a dynamic type and a value, so a typed nil pointer can still appear non-nil.",
    "Rust traits require explicit implementations; use generics for static dispatch and `dyn` for mixed collections.",
    "Choose an interface when callers should depend on behavior, not a concrete type.",
  ],
  exercise: {
    task: "Create a `Describable` contract with a `describe` method and implement it for a Book and a Movie. Print both descriptions through one shared list.",
    requirements: [
      "In TypeScript, define an interface and do not use `implements`; show that the classes satisfy it structurally.",
      "In Go, define an interface and two structs with value receiver methods.",
      "In Rust, define a trait and use `Box<dyn Describable>` for the mixed list.",
      "Print two lines through a single loop.",
      "Explain why Go does not need an `implements` keyword.",
    ],
    hint: "TypeScript's array can be typed `Describable[]`. In Go, build `[]Describable{Book{}, Movie{}}`. In Rust, annotate the vector as `Vec<Box<dyn Describable>>` and borrow it in the loop.",
  },
  quiz: [
    {
      question: "How does a Go type satisfy an interface?",
      options: [
        "It declares `implements` after the type name",
        "Its method set contains every method in the interface",
        "It embeds the interface as a field",
      ],
      correctIndex: 1,
      explanation:
        "Go checks method sets implicitly. A type satisfies an interface when it has every required method with the right signature.",
    },
    {
      question: "What happens to a TypeScript interface at runtime?",
      options: [
        "It is erased during compilation",
        "It becomes a lookup table on the object",
        "It is stored in a global registry",
      ],
      correctIndex: 0,
      explanation:
        "Interfaces are compile-time constructs. Runtime behavior comes from the object's own methods, with no interface table attached.",
    },
    {
      question: "What does a Go interface value contain?",
      options: [
        "Only a pointer to the method table",
        "A dynamic type and a value",
        "A copy of the interface declaration",
      ],
      correctIndex: 1,
      explanation:
        "A Go interface value carries a dynamic type and a value. The type pair is why an interface holding a typed nil pointer is not itself nil.",
    },
  ],
};
