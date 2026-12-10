import type { Lesson } from "./types";

export const rustThreadsAndAsync: Lesson = {
  slug: "rust-threads-and-async",
  number: 29,
  title: "Rust threads and async programming",
  description:
    "Use threads for heavy calculation and async tasks for waiting, then combine the results.",
  difficulty: "Advanced",
  minutes: 16,
  moduleId: "backend-development",
  learn: [
    "When to use a thread instead of an async task",
    "How `spawn_blocking` protects the async runner",
    "Why JavaScript and Go start overlapping work in different ways",
  ],
  typescript: {
    intro:
      "TypeScript's `async`/`await` fits timers and network waits. Heavy calculation stays on the main thread. In this example, only the label waits.",
    points: [
      "`Promise.all` waits for the sum and delayed label. The adding loop runs first and blocks other work.",
      "`setTimeout` represents a network wait. It creates no new thread.",
      "For calculation on several Node cores, use `worker_threads` or another language.",
      "Rust has both threads and async tasks. This split matters when you move from JavaScript's event loop.",
    ],
  },
  comparison: {
    problem:
      "Add 1 through 100 as heavy calculation. Load `ready` after a short wait, then print `ready: 5050`. The wait must continue during the calculation.",
    code: {
      typescript: {
        filename: "tasks.ts",
        code: `function cpuSum(): number {
  let total = 0;
  for (let n = 1; n <= 100; n++) {
    total += n;
  }
  return total;
}

async function label(): Promise<string> {
  await new Promise((resolve) => {
    setTimeout(resolve, 10);
  });
  return "ready";
}

async function main() {
  const [sum, labelText] =
    await Promise.all([
      Promise.resolve(cpuSum()),
      label(),
    ]);
  console.log(\`\${labelText}: \${sum}\`);
}

main();`,
        output: "ready: 5050",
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
            note: "Imports printing and the timer.",
            typescript: "TypeScript already has `setTimeout`.",
          },
          {
            from: 8,
            to: 14,
            note: "`cpuSum` adds every number in order and returns the total.",
            typescript: "TypeScript's `cpuSum` also runs on the main thread and blocks other work until it finishes.",
          },
          {
            from: 16,
            to: 19,
            note: "`loadLabel` waits ten milliseconds, then returns `\"ready\"`. The wait represents slow network work.",
            typescript: "TypeScript's `label` starts a timer and returns a `Promise`. It can pause without freezing the program.",
          },
          {
            from: 21,
            to: 27,
            note: "`main` creates a channel with room for one number. `go` starts the sum in a goroutine, which sends its result through `sumCh`.",
            typescript: "TypeScript's `Promise.all` waits for the sum and delayed label together.",
          },
          {
            from: 28,
            to: 31,
            note: "Loads the label, receives the sum from `sumCh`, and prints both. The calculation and wait overlap.",
            typescript: "TypeScript stores both results in `sum` and `labelText`, then prints them with `console.log`.",
          },
        ],
        code: `package main

import (
    "fmt"
    "time"
)

func cpuSum() int {
    total := 0
    for n := 1; n <= 100; n++ {
        total += n
    }
    return total
}

func loadLabel() string {
    time.Sleep(10 * time.Millisecond)
    return "ready"
}

func main() {
    sumCh := make(chan int, 1)

    go func() {
        sumCh <- cpuSum()
    }()

    label := loadLabel()
    sum := <-sumCh
    fmt.Printf("%s: %d\\n", label, sum)
}`,
        output: "ready: 5050",
      },
      rust: {
        filename: "main.rs",
        rustCrates: ["tokio"],
        lineNotes: [
          {
            from: 1,
            to: 4,
            note: "Imports `task` for separate work and `sleep` for waits. The wait does not freeze the program.",
            typescript: "TypeScript already has `setTimeout`.",
          },
          {
            from: 6,
            to: 8,
            note: "`cpu_sum` adds the numbers and returns a `u32` whole number.",
            typescript: "TypeScript's `cpuSum` also runs straight through on the main thread.",
          },
          {
            from: 10,
            to: 14,
            note: "`load_label` waits on Tokio's timer, then returns `\"ready\"`. It can pause while it waits.",
            typescript: "TypeScript returns a `Promise` that finishes after the timer and provides the label.",
          },
          {
            from: 16,
            to: 19,
            note: "`#[tokio::main]` starts the async runtime. `spawn_blocking` moves the sum to a separate blocking thread.",
            typescript: "TypeScript's adding loop runs inside `Promise.all` on the main thread and blocks other work.",
          },
          {
            from: 21,
            to: 24,
            note: "`tokio::join!` checks the sum task and label task together, then waits for both.",
            typescript: "TypeScript's `Promise.all` waits for the sum and label.",
          },
          {
            from: 26,
            to: 27,
            note: "`sum` holds success or an error from the blocking task. `unwrap` takes the number, and the code prints it with the label.",
            typescript: "TypeScript prints both values from the result pair with `console.log`.",
          },
        ],
        code: `use tokio::task;
use tokio::time::{
    sleep, Duration,
};

fn cpu_sum() -> u32 {
    (1..=100).sum()
}

async fn load_label() -> &'static str {
    let delay = Duration::from_millis(10);
    sleep(delay).await;
    "ready"
}

#[tokio::main]
async fn main() {
    let cpu =
        task::spawn_blocking(cpu_sum);

    let (sum, label) = tokio::join!(
        cpu,
        load_label()
    );

    println!("{label}: {}", sum.unwrap());
}`,
        output: "ready: 5050",
      },
    },
    note:
      "Rust uses a thread for the sum and an async task for the label. The sum is tiny, so this shows code structure, not speed. The output has no timings.",
  },
  differences: {
    go: {
      summary: "Go uses goroutines for both heavy calculation and waiting.",
      points: [
        "`go func()` starts the sum in a goroutine. The main goroutine handles the short wait that represents slow work.",
        "`sumCh` has room for one value. The goroutine can send its result before `main` receives it.",
        "The sum runs on another goroutine while `main` sleeps, so the two waits overlap.",
        "Go does not split functions into `async` and normal functions. Its scheduler decides when each ready goroutine runs.",
        "Go can use several threads for heavy calculation. Use the race detector, and protect shared data with a lock.",
      ],
    },
    rust: {
      summary: "Rust clearly separates blocking work from work that can pause.",
      points: [
        "`spawn_blocking` moves `cpu_sum` to Tokio's blocking thread pool. The async worker can keep running.",
        "`load_label` returns a future and sleeps without blocking a thread. The runner can run other tasks while it waits.",
        "`tokio::join!` waits for both the blocking task's join handle and the async label.",
        "The blocking task returns a `JoinHandle` whose result is a `Result`. The demo uses `unwrap` to show a `panic` or cancellation.",
        "For pure calculation, `std::thread::scope` and `rayon` are often simpler than Tokio.",
      ],
    },
    caveat:
      "Blocking code can stall other futures on a Tokio worker. Use `spawn_blocking`. Async tasks create no operating-system thread. Measure real work for speed.",
  },
  takeaways: [
    "Use async tasks for waiting, such as network calls. Use threads for heavy calculation or blocking library calls.",
    "In Rust, use `spawn_blocking` or a separate thread pool for blocking work.",
    "Go goroutines work for both waiting and calculation. Protect shared data with a mutex so only one task changes it at a time.",
    "Node's `async`/`await` overlaps waits. It does not use several cores for calculation.",
    "Do not judge speed from a tiny example. Measure the real task.",
  ],
  exercise: {
    task: "Run two calculation chunks and one fake network lookup together. Then add their totals.",
    requirements: [
      "Use `spawn_blocking` for both calculation chunks in Rust.",
      "In Go, use a goroutine or channel for at least one result.",
      "In TypeScript, explain which parts use several cores and which parts do not.",
      "Print the same final total every time.",
      "Explain what happens if one chunk calls `panic`.",
    ],
    hint: "Test success, then add a failure. Rust returns a `JoinError` for a blocking task panic. A Go goroutine panic crashes the process unless you recover.",
  },
  quiz: [
    {
      question: "Why use `tokio::task::spawn_blocking` in Rust async code?",
      options: [
        "It makes every task async",
        "It moves blocking work off the async worker thread",
        "It opens a new database connection",
      ],
      correctIndex: 1,
      explanation:
        "`spawn_blocking` uses a separate thread pool. Heavy calculation or a blocking call does not stall other futures on the async worker.",
    },
    {
      question: "Which sentence matches the TypeScript code in this lesson?",
      options: [
        "The sum runs on several operating-system threads",
        "The wait can overlap, but the adding loop stays on one thread",
        "Both the loop and timer run on separate threads",
      ],
      correctIndex: 1,
      explanation:
        "`Promise.all` overlaps waits. The adding loop stays on the main JavaScript thread unless you add worker threads.",
    },
    {
      question: "How does Go start work that can run on its own?",
      options: [
        "`go func()`, then a channel or another way to wait",
        "`await`",
        "`spawn_blocking`",
      ],
      correctIndex: 0,
      explanation:
        "Go starts a goroutine with `go`. Use a channel or another explicit wait to collect its result.",
    },
  ],
};
