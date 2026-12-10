import type { Lesson } from "./types";

export const interfacesInTypeScriptAndGo: Lesson = {
  slug: "interfaces-in-typescript-and-go",
  number: 12,
  title: "Interfaces in TypeScript and Go",
  description:
    "A promise about what something can do, how Go matches that promise on its own, and what that promise costs when the program runs.",
  difficulty: "Intermediate",
  minutes: 10,
  moduleId: "intermediate-concepts",
  learn: [
    "Why a TypeScript interface is only a shape checked while you write",
    "How Go matches an interface without the word `implements`",
    "What a Go interface value actually holds when the program runs",
  ],
  typescript: {
    intro:
      "A TypeScript interface is a promise about what something can do. It describes a shape: the methods and fields a value must have. Any value with those members matches it, even if the value never names the interface. The interface is removed when the program is built. Matching one does not add a method table or extra memory when the program runs.",
    points: [
      "`implements` is optional. It writes down what you meant. A matching shape is still enough for the compiler to accept the value.",
      "Two classes that do not share a parent can still match the same interface if they have the same shape.",
      "An interface can build on another interface. You can also combine it with a type alias, another name for a type.",
      "The compiler removes the interface. When the program runs, the object's own methods do the work.",
    ],
  },
  comparison: {
    problem:
      "Send one message to a list of recipients through one shared promise about what they can do. TypeScript uses an interface. Go uses an interface that a type matches on its own. Rust uses a trait object, a value you call through a list of required actions.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in `fmt` so the program can print.",
            typescript: "`console.log` is already built in.",
          },
          {
            from: 5,
            to: 7,
            note: "`Notifier` is an interface: a promise about what something can do. It lists one method. Any type with that exact method can be used as a `Notifier`.",
            typescript: "In TypeScript, the interface describes the same shape. TypeScript checks that shape while you write.",
          },
          {
            from: 9,
            to: 13,
            note: "`Email` is an empty struct, so it holds no data. The method's receiver is a copy, and that gives every `Email` a `Send` method. `Email` matches `Notifier` on its own. You do not write that it implements the interface.",
            typescript: "In TypeScript, the class has a matching method. Neither class needs the word `implements`.",
          },
          {
            from: 15,
            to: 19,
            note: "`SMS` is a second type that can do the same job. The interface does not care which real type is behind it.",
            typescript: "In TypeScript, the `Sms` class matches the same interface because it has the same shape.",
          },
          {
            from: 21,
            to: 25,
            note: "`sendAll` receives a list of interface values. Each call picks the right method for the real type stored inside. That choice happens when the program runs.",
            typescript: "In TypeScript, the loop calls the object's own method. The interface is not a real value when the program runs.",
          },
          {
            from: 27,
            to: 29,
            note: "The list written in place turns both values into `Notifier`. The last `}` ends `main`.",
            typescript: "In TypeScript, the array is accepted because both objects have the required shape.",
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
            note: "`Notifier` is a trait: a list of actions a type must be able to do. A type does not get those actions on its own. You write an `impl` to opt in.",
            typescript: "In TypeScript, the interface checks the shape while you write. A matching shape is enough. You do not have to opt in.",
          },
          {
            from: 5,
            to: 6,
            note: "`Email` and `Sms` are structs with no fields. They store nothing, so Rust calls them zero-sized. They exist only to carry the methods.",
            typescript: "In TypeScript, you create the classes with `new Email()` and `new Sms()`.",
          },
          {
            from: 8,
            to: 12,
            note: "`impl Notifier for Email` adds the trait method to `Email`. `&self` looks at the value without taking it. `format!` builds the message.",
            typescript: "In TypeScript, the `Email` class declares a `send` method with a matching shape.",
          },
          {
            from: 14,
            to: 18,
            note: "`Sms` gets the same list of actions in its own `impl` block. The two types do not share a parent class.",
            typescript: "In TypeScript, `Sms` matches the same interface because it has the same shape.",
          },
          {
            from: 20,
            to: 20,
            note: "This name stands for a slice of boxed trait objects. A slice is a view of a list. `Box` holds each value behind a pointer. `dyn Notifier` means the program picks the right version of the method when it runs.",
            typescript: "In TypeScript, the array is typed as `Notifier[]`. It does not need a box around each item.",
          },
          {
            from: 22,
            to: 26,
            note: "`send_all` looks at the list without taking it, and calls the trait method on each boxed value. The trait object picks which version of the method runs.",
            typescript: "In TypeScript, the loop calls each object's `send` method directly.",
          },
          {
            from: 28,
            to: 35,
            note: "The boxed `Email` and `Sms` values are turned into trait objects, values you call through the trait. The vector, a growable list, keeps the boxes. `send_all` looks at that list without taking it. The last `}` ends `main`.",
            typescript: "In TypeScript, the array is typed as `Notifier[]` and is accepted with no box around each item.",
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
      "A TypeScript interface is a shape checked while you write. When the program runs, the object's own methods do the work. Go keeps the interface while the program runs, so the call finds the real type. Rust uses a trait object when different types share one list. That needs a little extra bookkeeping so the right method is called.",
  },
  differences: {
    go: {
      summary: "A type matches an interface on its own, and the interface is a real value when the program runs.",
      points: [
        "There is no `implements` keyword. A type matches an interface when it has every required method.",
        "An interface value holds two things: the real type, and the value. A nil interface, one that was never set, holds neither. An interface that holds a typed nil pointer is not itself nil. A typed nil pointer is a pointer of a known type that points at nothing.",
        "A method call on an interface picks the right method when the program runs. Putting a value into an interface can also ask for extra memory if that value needs to live longer than the function.",
        "The empty interface, written `any`, accepts every value. The compiler no longer knows the real type until you check it and name it again.",
      ],
    },
    rust: {
      summary: "A trait is a list of actions a type must be able to do, and you opt in. A generic gets its own copy per type before the program runs. A trait object picks the method while the program runs.",
      points: [
        "A type must say it implements the trait. Rules about who may write that implementation decide which file it can live in.",
        "`fn send<T: Notifier>(item: &T)` is a generic, the same code working for more than one type. The compiler builds a separate version for each real type.",
        "`Box<dyn Notifier>` stores a pointer, an address that points at a value, and a table of methods. Different real types can sit in one list.",
        "A trait object has no fixed size, so it must sit behind something that does, such as `Box`, `&`, or `Rc`.",
      ],
    },
    caveat:
      "A TypeScript interface and a Go interface share the word, and they work differently when the program runs. TypeScript's interface is removed when the program is built. Go's interface is a real value, and the call finds the real type when the program runs. A Rust trait is a list of actions a type must be able to do. You write the implementation yourself. The type shows whether the method is chosen before the program runs or while it runs. Lesson 13 goes deeper into traits, including implementations that cover many types at once.",
  },
  takeaways: [
    "A TypeScript interface describes a shape, and it disappears when the program is built.",
    "A Go type matches an interface on its own. You do not write `implements`.",
    "A Go interface value holds a real type and a value. A pointer of a known type that points at nothing can still make the interface look set.",
    "A Rust trait, a list of actions a type must be able to do, needs you to write the implementation. Use a generic, the same code for more than one type, when the compiler can build a version per type. Use `dyn` when one list holds different types.",
    "Use an interface when the caller should depend on what something can do, not on one exact type.",
  ],
  exercise: {
    task: "Create a `Describable` promise with a `describe` method, and give that method to a Book and a Movie. Print both descriptions through one shared list.",
    requirements: [
      "In TypeScript, define an interface and do not use `implements`. Show that the classes match it because they have the same shape.",
      "In Go, define an interface and two structs. Each method should take a copy of the struct.",
      "In Rust, define a trait, a list of actions a type must be able to do, and use `Box<dyn Describable>` for the mixed list.",
      "Print two lines through a single loop.",
      "Explain why Go does not need an `implements` keyword.",
    ],
    hint: "TypeScript's array can be typed `Describable[]`. In Go, build `[]Describable{Book{}, Movie{}}`. In Rust, mark the growable list as `Vec<Box<dyn Describable>>` and look at it in the loop without taking it.",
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
        "Go checks the methods on its own. A type matches an interface when it has every required method, with the same inputs and the same output.",
    },
    {
      question: "What happens to a TypeScript interface when the program runs?",
      options: [
        "It is removed when the program is built",
        "It becomes a table of methods on the object",
        "It is stored in a shared list the whole program keeps",
      ],
      correctIndex: 0,
      explanation:
        "An interface exists only while you write. When the program runs, the object's own methods do the work. No interface table is attached.",
    },
    {
      question: "What does a Go interface value hold?",
      options: [
        "Only an address that points at the table of methods",
        "The real type and the value",
        "A copy of the interface as it was written",
      ],
      correctIndex: 1,
      explanation:
        "A Go interface value carries the real type and the value. That pair is why an interface holding a typed nil pointer is not itself nil. A typed nil pointer is a pointer of a known type that points at nothing.",
    },
  ],
};
