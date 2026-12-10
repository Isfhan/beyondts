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
    "What a `Promise` or future means",
    "How each language starts work that can overlap",
    "Why Go has no `async`/`await` keywords",
  ],
  typescript: {
    intro:
      "TypeScript uses `async`/`await` for later work. A `Promise` is a value that arrives later. `await` pauses only its function, so Node can do other work.",
    points: [
      "`loadUser()` and `loadRole()` each return a `Promise` and start their timers.",
      "`Promise.all` waits for both promises. The second load does not wait for the first to finish.",
      "`await` pauses only its async function. It does not freeze the Node process.",
      "A rejected promise is easy to miss. If nothing catches it, Node reports an unhandled rejection.",
    ],
  },
  comparison: {
    problem:
      "Load a user and a role as two tasks, then print one line. Each load uses a short wait to represent slow network work. All versions print `Ada: admin`.",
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
            note: "Marks this file as a runnable Go program.",
            typescript: "TypeScript needs no `package` line.",
          },
          {
            from: 3,
            to: 6,
            note: "Imports printing (`fmt`) and the timer (`time`).",
            typescript: "TypeScript already has `setTimeout` and `Promise`. A `Promise` is a value that arrives later.",
          },
          {
            from: 8,
            to: 10,
            note: "Each channel holds one text value. Go calls this a `channel`. Space for one value lets a sender continue before a reader receives it.",
            typescript: "Each TypeScript function returns a `Promise` for a text value that arrives later.",
          },
          {
            from: 12,
            to: 15,
            note: "`go` starts a goroutine, a task that can run with other tasks. It waits 20 milliseconds, then sends `\"Ada\"` through `userCh`.",
            typescript: "`loadUser` starts a timer and finishes later with `\"Ada\"`. The rest of the program keeps running.",
          },
          {
            from: 17,
            to: 20,
            note: "A second goroutine waits 10 milliseconds, then sends `\"admin\"`. Both lookups are already running.",
            typescript: "`loadRole` starts on its own and finishes sooner with `\"admin\"`.",
          },
          {
            from: 22,
            to: 25,
            note: "Receiving from a channel waits for a value. Both reads finish, and both tasks ran at the same time.",
            typescript: "`await Promise.all` pauses this function until both values are ready. The next line prints them, and Node keeps running.",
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
            note: "Imports `sleep` and `Duration` from `tokio`. `sleep` waits while other work can continue.",
            typescript: "TypeScript already has `setTimeout`, so it imports no timer.",
          },
          {
            from: 5,
            to: 9,
            note: "`async fn` describes work that can pause and continue. Calling `load_user` does not run its body. A runner must start it.",
            typescript: "Calling a TypeScript `async` function returns a `Promise` right away. The promise represents a later value.",
          },
          {
            from: 11,
            to: 15,
            note: "This second function waits ten milliseconds, then returns `\"admin\"`.",
            typescript: "The second TypeScript `Promise` finishes on its own with `\"admin\"`.",
          },
          {
            from: 17,
            to: 18,
            note: "`#[tokio::main]` starts `main` and runs paused work. This is the program's entry point.",
            typescript: "TypeScript already keeps running while work waits.",
          },
          {
            from: 19,
            to: 24,
            note: "`tokio::join!` checks both tasks together. It waits for both results, then the code prints.",
            typescript: "`await Promise.all` also waits for both results without freezing the program.",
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
      "These waits represent slow work, not a speed test. All three versions wait for overlapping work, but they start it in different ways.",
  },
  differences: {
    go: {
      summary: "Go has no `async`/`await` keywords. It uses goroutines and channels.",
      points: [
        "`go` starts a goroutine that runs with other work. The caller continues without a `Promise` or future. A future is a value ready later.",
        "A receive waits when a channel has no value. A channel with room for one value lets a worker send once without waiting.",
        "Both reads happen after both goroutines start, so the waits overlap.",
        "Go's scheduler runs goroutines on operating-system threads. A thread is a separate path of work. `GOMAXPROCS` limits work across cores.",
        "Go does not mark functions as `async`. A normal function can start work that runs with other work.",
      ],
    },
    rust: {
      summary: "Rust separates overlapping work from work on several cores. A future represents waiting work. An executor is the runner that drives it.",
      points: [
        "An `async` function returns a future, a value that will be ready later. Calling it does not run the body until a runner checks the future.",
        "`tokio::join!` checks both futures on the same task. It waits for both results, and their waits can overlap.",
        "`.await` is a pause point, not a new thread. Another task can run while this task waits.",
        "`sleep` returns control to the runner. A blocking call such as `std::thread::sleep` would stop that runner's worker.",
        "Tokio is an extra library, not part of Rust's standard tools. You must start its runner.",
      ],
    },
    caveat:
      "Node overlaps waits, but heavy calculation stays on one thread. Go can use several cores, but shared data can race. Blocking calls can stall Tokio.",
  },
  takeaways: [
    "A `Promise` or future represents a value that will exist later. It is not the value yet.",
    "`Promise.all` and `tokio::join!` wait for overlapping work. Go uses goroutines and channel reads.",
    "Go builds overlapping work into the language with `go` and channels.",
    "A Rust future does not run until something starts it. The runner decides when and where it runs.",
    "Keep blocking calls out of async tasks. Move them to a thread pool when needed.",
  ],
  exercise: {
    task: "Load a user and an account balance as two tasks, then print both. Add a failure for a missing balance.",
    requirements: [
      "Use a short wait for each load in TypeScript and Rust.",
      "In Go, use goroutines with a channel or `WaitGroup`. A goroutine runs with other tasks. A channel passes values between tasks.",
      "Make the missing balance clear with a rejected promise, an error value, or a `Result`.",
      "Print the successful pair and a short error message for the failure.",
      "Do not use a fixed sleep to decide when real work is done.",
    ],
    hint: "Test the success path first. Then add the failure. Use `catch` or `allSettled` in TypeScript, a channel in Go, and a `Result` with `?` or `match` in Rust.",
  },
  quiz: [
    {
      question: "When does the body of a Rust `async` function start running?",
      options: [
        "As soon as you call the function",
        "When a runner awaits or checks the returned future",
        "Only after a new operating-system thread is created",
      ],
      correctIndex: 1,
      explanation:
        "Calling a Rust `async` function creates a future. Its body runs when a runner checks it, usually with `.await` or a runtime helper.",
    },
    {
      question: "What does Go use for overlapping work instead of `async`/`await`?",
      options: ["Promises", "Goroutines and channels", "Futures"],
      correctIndex: 1,
      explanation:
        "`go` starts a goroutine that can run with other tasks. A channel passes values between tasks. A receive can wait for a value.",
    },
    {
      question: "Does `Promise.all` run heavy TypeScript calculation on several cores?",
      options: [
        "Yes. It creates one operating-system thread per promise",
        "No. Calculation still runs on the main event-loop thread",
        "Only when you use `setTimeout`",
      ],
      correctIndex: 1,
      explanation:
        "`Promise.all` collects later results. JavaScript calculation still runs on the main thread. Use worker threads or another runtime for several cores.",
    },
  ],
};
