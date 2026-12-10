import type { Lesson } from "./types";

export const asyncProgramming: Lesson = {
  slug: "async-programming",
  number: 27,
  title: "Async programming",
  description:
    "Start two tasks that can run at the same time, then collect both results.",
  difficulty: "Advanced",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "What a promise or a future stands for",
    "How each language starts work that can overlap",
    "Why Go has no async/await keywords",
  ],
  typescript: {
    intro:
      "In TypeScript, async/await means you start work and continue when it finishes, without freezing the program. A `Promise` is a value that arrives later. Creating a `Promise` starts the work right away. `await` pauses only the current async function. The event loop, the loop that keeps Node running, can still do other work.",
    points: [
      "`loadUser()` and `loadRole()` each return a `Promise` and start their timers right away.",
      "`Promise.all` waits for both promises. It does not make the second one wait until the first one finishes.",
      "`await` pauses only the async function it sits in. It does not freeze the whole Node process.",
      "A rejected promise is easy to miss. If nothing catches it, Node reports an unhandled rejection.",
    ],
  },
  comparison: {
    problem:
      "Load a user and a role as two separate tasks, then print them as one line. Each load stands in for slow work, such as the network, with a short wait. All three versions print Ada: admin.",
    code: {
      typescript: {
        filename: "async.ts",
        code: `function loadUser(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Ada");
    }, 20);
  });
}

function loadRole(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("admin");
    }, 10);
  });
}

async function main() {
  const [user, role] =
    await Promise.all([
      loadUser(),
      loadRole(),
    ]);
  console.log(\`\${user}: \${role}\`);
}

main();`,
        output: "Ada: admin",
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
            to: 6,
            note: "This brings in printing (`fmt`) and the wait timer (`time`).",
            typescript: "In TypeScript, `setTimeout` and `Promise` are already available. A `Promise` is a value that arrives later.",
          },
          {
            from: 8,
            to: 10,
            note: "Each name is a pipe that can hold one piece of text. Go calls this pipe a `channel`. Room for one value lets the sender move on before anyone reads it.",
            typescript: "In TypeScript, each function returns a `Promise`, a text value that arrives later.",
          },
          {
            from: 12,
            to: 15,
            note: "`go` starts a task that can run at the same time as other tasks. Go calls that task a `goroutine`. It waits 20 milliseconds, then sends `\"Ada\"` through the user pipe.",
            typescript: "In TypeScript, `loadUser` starts a wait and finishes later with `\"Ada\"`. The rest of the program does not freeze during the wait.",
          },
          {
            from: 17,
            to: 20,
            note: "A second task waits 10 milliseconds, then sends `\"admin\"`. Both lookups are already running.",
            typescript: "In TypeScript, `loadRole` starts on its own and finishes sooner with `\"admin\"`.",
          },
          {
            from: 22,
            to: 25,
            note: "Reading from a pipe waits until a value is there. Both reads finish, and the two tasks still ran at the same time.",
            typescript: "In TypeScript, `await Promise.all` pauses this function until both values are ready, then the next line prints them. The whole program does not freeze.",
          },
        ],
        code: `package main

import (
    "fmt"
    "time"
)

func main() {
    userCh := make(chan string, 1)
    roleCh := make(chan string, 1)

    go func() {
        time.Sleep(20 * time.Millisecond)
        userCh <- "Ada"
    }()

    go func() {
        time.Sleep(10 * time.Millisecond)
        roleCh <- "admin"
    }()

    user := <-userCh
    role := <-roleCh
    fmt.Printf("%s: %s\\n", user, role)
}`,
        output: "Ada: admin",
      },
      rust: {
        filename: "main.rs",
        rustCrates: ["tokio"],
        lineNotes: [
          {
            from: 1,
            to: 3,
            note: "This brings in `sleep` and `Duration` from `tokio`. `sleep` waits, and the rest of the program can keep going.",
            typescript: "In TypeScript, `setTimeout` is already available. You do not import a wait timer.",
          },
          {
            from: 5,
            to: 9,
            note: "`async fn` can start work and continue when the wait finishes. Calling `load_user` does not run the body yet. The body runs when the program starts that work.",
            typescript: "In TypeScript, calling an `async` function returns a `Promise` right away. A `Promise` is a value that arrives later.",
          },
          {
            from: 11,
            to: 15,
            note: "This second function waits ten milliseconds, then produces `\"admin\"`.",
            typescript: "In TypeScript, the second `Promise` finishes on its own with `\"admin\"`.",
          },
          {
            from: 17,
            to: 18,
            note: "`#[tokio::main]` marks `main` so paused work can actually run. It is where this program starts.",
            typescript: "In TypeScript, the program already keeps running while work waits.",
          },
          {
            from: 19,
            to: 24,
            note: "`tokio::join!` checks both pieces of work together. It waits for both results, then the program prints.",
            typescript: "In TypeScript, `await Promise.all` waits for both results the same way, without freezing the whole program.",
          },
        ],
        code: `use tokio::time::{
    sleep, Duration,
};

async fn load_user() -> String {
    let delay = Duration::from_millis(20);
    sleep(delay).await;
    String::from("Ada")
}

async fn load_role() -> String {
    let delay = Duration::from_millis(10);
    sleep(delay).await;
    String::from("admin")
}

#[tokio::main]
async fn main() {
    let (user, role) = tokio::join!(
        load_user(),
        load_role()
    );
    println!("{user}: {role}");
}`,
        output: "Ada: admin",
      },
    },
    note:
      "The waits stand in for slow work, like the network. They are not a speed test. `Promise.all`, Go reading from a pipe, and `tokio::join` all wait for work that can overlap. Go starts tasks and uses pipes. TypeScript uses promises. Rust describes the work, and a runner has to actually start it.",
  },
  differences: {
    go: {
      summary: "Go has no async/await keywords. A goroutine and a channel are the basic tools.",
      points: [
        "Starting a function with `go` runs it at the same time as other work. Go calls that task a goroutine. The caller moves on without a `Promise` or a future. A future is a value that will be ready later.",
        "A receive on a pipe with no room waits until a value arrives. A channel is that pipe. A pipe with room for one value lets a worker send once without waiting.",
        "Both reads happen after both goroutines have started, so the waits overlap.",
        "Go's scheduler, the part that picks which task runs, places many goroutines onto operating-system threads. A thread is a separate path of work. The `GOMAXPROCS` setting controls how much Go code can run at the same time on several cores.",
        "Go does not mark functions as async. A normal function can start work that runs at the same time.",
      ],
    },
    rust: {
      summary: "Rust splits overlapping work from work on several cores. A future is the waiting work. An executor is the runner that drives it.",
      points: [
        "An async function returns a future, a value that will be ready later. Calling the function does not run the body until the future is awaited or checked.",
        "`tokio::join!` checks both futures on the same task and waits for both results. The two waits can overlap.",
        "`.await` is a pause point. It is not a new thread. Another task can run while this one waits.",
        "`sleep` hands control back to the runner. A call that runs straight through, such as `std::thread::sleep`, would block the runner's path of work.",
        "Tokio is a library you add. It is not part of the standard tools. You have to start the runner.",
      ],
    },
    caveat:
      "Overlapping tasks is not the same as using several cores. Node's event loop is good at overlapping waits, such as network calls. JavaScript that calculates still runs on one path of work unless you use worker threads. Go can run goroutines at the same time, including on several cores, and they can share memory. Two tasks can still change the same data at once. Tokio runs many async tasks, but a call that runs straight through can stall the worker it sits on. Match the tool to waiting work or to heavy calculating.",
  },
  takeaways: [
    "A `Promise` or a future stands for a value that will exist later. It is not the value itself yet.",
    "`Promise.all` and `tokio::join!` wait for work that can overlap. Go uses goroutines plus reads from a channel.",
    "In Go, work that runs at the same time is built into the language, with `go` and channels.",
    "In Rust, a future does not run until something starts it. The runner decides when and where it runs.",
    "Keep calls that run straight through out of async tasks, unless you move that work to a pool of paths meant for it.",
  ],
  exercise: {
    task: "Load a user and an account balance as two separate tasks, then print both. Add a path that fails on purpose when the balance is missing.",
    requirements: [
      "Stand in for each load with a wait in TypeScript and Rust.",
      "In Go, use goroutines and a channel, or a `WaitGroup`. A goroutine is a task that can run at the same time as other tasks. A channel is a pipe one task uses to send a value to another.",
      "Make the missing balance obvious: a rejected promise, an error value, or a `Result`.",
      "Print the successful pair, and a short error message for the failure.",
      "In a real program, do not use a fixed sleep to decide when work is done.",
    ],
    hint: "Start with the success path and make the output the same every time. Then add the failure. In TypeScript, a rejected `Promise` needs `catch` or `allSettled`. In Go, send an error through a channel, or return it from the goroutine. In Rust, return a `Result` and use `?` or `match`.",
  },
  quiz: [
    {
      question: "When does the body of an async Rust function start running?",
      options: [
        "As soon as the function is called",
        "When the returned future is awaited or checked",
        "Only after a new operating-system thread is created",
      ],
      correctIndex: 1,
      explanation:
        "Calling an async function creates a future, a value that will be ready later. The body runs when a runner checks it, usually through `.await` or a helper from the runtime.",
    },
    {
      question: "What does Go use for work that overlaps, in place of async/await?",
      options: ["Promises", "Goroutines and channels", "Futures"],
      correctIndex: 1,
      explanation:
        "The `go` statement starts a goroutine, a task that can run at the same time as other tasks. A channel is a pipe one task uses to send a value to another. A receive can wait, which keeps the tasks in step.",
    },
    {
      question: "Does `Promise.all` make heavy TypeScript calculating run on several cores?",
      options: [
        "Yes. It creates one operating-system thread per promise",
        "No. Calculating still runs on the main event-loop path",
        "Only when you use `setTimeout`",
      ],
      correctIndex: 1,
      explanation:
        "`Promise.all` lines up results that arrive later. JavaScript that calculates still runs on the main path. Worker threads, or another runtime, are what you need for calculating on several cores.",
    },
  ],
};
