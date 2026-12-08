import type { Lesson } from "./types";

export const asyncProgramming: Lesson = {
  slug: "async-programming",
  number: 27,
  title: "Async programming",
  description:
    "Run independent tasks concurrently and collect their results without waiting one by one.",
  difficulty: "Advanced",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "What a future or promise represents",
    "How each language starts concurrent work",
    "Why Go has no async/await keyword",
  ],
  typescript: {
    intro:
      "You know async/await from TypeScript. A Promise represents a value that will arrive later. Creating a Promise starts work immediately, and `await` pauses only the current async function while the event loop keeps doing other things.",
    points: [
      "`loadUser()` and `loadRole()` each return a Promise and start their timers right away.",
      "`Promise.all` waits for both promises but does not run them sequentially.",
      "`await` only blocks the enclosing async function, not the entire Node process.",
      "Promise rejection is easy to miss. A missing catch becomes an unhandled rejection.",
    ],
  },
  comparison: {
    problem:
      "Load a user and a role independently, then print them as one line. Each load simulates I/O with a short delay. All three versions print Ada: admin.",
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
            note: "Declares the executable package.",
            typescript: "TypeScript files are modules by default.",
          },
          {
            from: 3,
            to: 6,
            note: "Imports formatting and the time package used for the simulated wait.",
            typescript: "The delay uses the global setTimeout and Promise.",
          },
          {
            from: 8,
            to: 10,
            note: "Two buffered channels collect one result each. A capacity of one lets a worker send without blocking until the receiver arrives.",
            typescript: "Each Promise will resolve to one string.",
          },
          {
            from: 12,
            to: 15,
            note: "A goroutine sleeps to simulate I/O, then sends Ada into the user channel.",
            typescript: "`loadUser` resolves its Promise after a timer.",
          },
          {
            from: 17,
            to: 20,
            note: "A second goroutine simulates the role lookup and sends admin. Both lookups are now in flight.",
            typescript: "`loadRole` starts independently and resolves sooner.",
          },
          {
            from: 22,
            to: 25,
            note: "Receiving from a channel blocks until a value is available. Both receives complete without running the goroutines sequentially.",
            typescript: "`await Promise.all` waits for both results, then the line is printed.",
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
            note: "Imports the async sleep function and Duration type from tokio.",
            typescript: "The equivalent delayed timer comes from the JavaScript runtime.",
          },
          {
            from: 5,
            to: 9,
            note: "An async function returns a future. Calling it does not run the body until the future is polled.",
            typescript: "An async function returns a Promise immediately.",
          },
          {
            from: 11,
            to: 15,
            note: "The second future waits for ten milliseconds, then produces admin.",
            typescript: "The second Promise independently resolves to admin.",
          },
          {
            from: 17,
            to: 18,
            note: "`#[tokio::main]` installs the async runtime and drives the future returned by main.",
            typescript: "Node already runs an event loop; no runtime annotation is needed.",
          },
          {
            from: 19,
            to: 24,
            note: "`tokio::join!` polls both futures concurrently and waits for both results before printing.",
            typescript: "`await Promise.all([...])` has the same waiting role on the event loop.",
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
      "The delays simulate I/O; they are not a benchmark. Promise.all, Go's receives and tokio::join all wait for concurrent work, but their scheduling models differ. Go uses goroutines and channels directly. TypeScript uses Promises on an event loop. Rust futures are lazy and need an executor to poll them.",
  },
  differences: {
    go: {
      summary: "Go has no async/await; goroutines and channels are the primitive.",
      points: [
        "Starting a function with `go` runs it concurrently. There is no Promise or Future value returned to the caller.",
        "An unbuffered receive blocks until a value arrives. A buffered channel with capacity 1 lets a worker send once without waiting.",
        "The two receives happen after both goroutines have started, so the waits overlap.",
        "The scheduler multiplexes goroutines over OS threads. The `GOMAXPROCS` setting controls parallel execution of Go code.",
        "The language does not color functions as async. A normal function can call concurrent code internally.",
      ],
    },
    rust: {
      summary: "Rust separates concurrency from parallelism with futures and an executor.",
      points: [
        "An async function returns a future. Calling it does not run the body until the future is awaited or polled.",
        "`tokio::join!` polls both futures concurrently on the same task and waits for both results.",
        "`.await` is a suspension point, not a thread. Another task can run while this one waits.",
        "`sleep` yields to the runtime. A blocking call such as `std::thread::sleep` would block the executor thread.",
        "tokio is an ecosystem crate, not part of the standard library. The executor must be started.",
      ],
    },
    caveat:
      "Concurrency is not automatically parallelism. Node's event loop is excellent at overlapping I/O but JavaScript CPU work remains on one thread unless you use worker threads. Go can run and parallelize goroutines but shares memory, so data races are still possible. Tokio schedules many async tasks but a blocking call can stall its worker thread. Always match the tool to I/O-bound or CPU-bound work.",
  },
  takeaways: [
    "A Promise/Future represents a value that will exist later; it is not the value itself.",
    "`Promise.all` and `tokio::join!` wait for concurrent work, while Go uses goroutines plus channel receives.",
    "In Go, concurrency is built into the language syntax with `go` and channels.",
    "In Rust, futures are lazy; the runtime decides when and where they run.",
    "Avoid blocking inside async tasks unless you deliberately move the work to a blocking thread pool.",
  ],
  exercise: {
    task: "Load a user and an account balance independently, then print both. Add a deliberate error path for a missing balance.",
    requirements: [
      "Simulate each load with a delay in TypeScript and Rust.",
      "In Go, use goroutines and a channel or WaitGroup.",
      "Make the missing-balance case explicit: rejection, error value or Result.",
      "Print the successful pair and a short error message for the failure.",
      "Do not use fixed sleeps as a synchronization mechanism in a real program.",
    ],
    hint: "Start with the success path and make the output deterministic. Then add the failure path. In TypeScript, a rejected Promise needs catch or allSettled. In Go, send an error through a channel or return it from the goroutine. In Rust, return Result and use ? or match.",
  },
  quiz: [
    {
      question: "When does an async Rust function body start running?",
      options: [
        "As soon as the function is called",
        "When the returned future is awaited or polled",
        "Only after a new OS thread is created",
      ],
      correctIndex: 1,
      explanation:
        "Calling an async function creates a future. The body runs when an executor polls it, typically through .await or a runtime combinator.",
    },
    {
      question: "What is Go's concurrency primitive instead of async/await?",
      options: ["Promises", "Goroutines and channels", "Futures"],
      correctIndex: 1,
      explanation:
        "The go statement starts a goroutine. Channels communicate values and can block the caller, which provides synchronization between goroutines.",
    },
    {
      question: "Does Promise.all make CPU-heavy TypeScript run in parallel?",
      options: [
        "Yes, it creates one OS thread per promise",
        "No, CPU work still runs on the main event-loop thread",
        "Only when using setTimeout",
      ],
      correctIndex: 1,
      explanation:
        "Promise.all coordinates asynchronous results, but CPU-bound JavaScript does not become parallel. Worker threads or another runtime are needed for parallel CPU work.",
    },
  ],
};
