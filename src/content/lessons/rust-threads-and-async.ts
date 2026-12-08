import type { Lesson } from "./types";

export const rustThreadsAndAsync: Lesson = {
  slug: "rust-threads-and-async",
  number: 29,
  title: "Rust threads and async programming",
  description:
    "Use a blocking thread for CPU work and async tasks for waiting, then combine the results.",
  difficulty: "Advanced",
  minutes: 16,
  moduleId: "backend-development",
  learn: [
    "When to use threads instead of async tasks",
    "How spawn_blocking protects an async runtime",
    "Why JavaScript and Go schedule concurrent work differently",
  ],
  typescript: {
    intro:
      "TypeScript's async/await is excellent for waiting on I/O. It does not make CPU-heavy JavaScript run in parallel. The sum below still runs on the main thread; only the delayed label waits asynchronously.",
    points: [
      "`Promise.all` waits for the CPU result and the delayed label, but the CPU loop runs synchronously first.",
      "`setTimeout` simulates asynchronous I/O; it does not create a worker thread.",
      "For real CPU parallelism in Node, use `worker_threads` or a native addon.",
      "This distinction matters when moving from JavaScript's event loop to Rust's thread and task model.",
    ],
  },
  comparison: {
    problem:
      "Compute the sum of 1 through 100 as CPU work, load the label “ready” after a short delay, then print ready: 5050. The CPU work must not block the delay from making progress.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 6,
            note: "Imports formatting and time.",
            typescript: "JavaScript provides timers globally.",
          },
          {
            from: 8,
            to: 14,
            note: "`cpuSum` is ordinary CPU work. Go does not mark it async.",
            typescript: "The same function is synchronous and blocks the event loop.",
          },
          {
            from: 16,
            to: 19,
            note: "`loadLabel` blocks for ten milliseconds and returns ready. This simulates I/O.",
            typescript: "The async label function uses a timer and returns a Promise.",
          },
          {
            from: 21,
            to: 27,
            note: "Start the CPU sum in a goroutine, then run the simulated I/O on main. The buffered channel receives the result after both have started.",
            typescript: "Promise.all coordinates the CPU result and the delayed label.",
          },
          {
            from: 28,
            to: 31,
            note: "Read the label and the goroutine result, then print. The scheduler overlaps the CPU and wait.",
            typescript: "Destructure the two values and print.",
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
            note: "Imports tokio's task utilities and async sleep.",
            typescript: "setTimeout is supplied by the runtime.",
          },
          {
            from: 6,
            to: 8,
            note: "`cpu_sum` is synchronous CPU work and returns a plain u32.",
            typescript: "The synchronous sum runs on the main thread.",
          },
          {
            from: 10,
            to: 14,
            note: "An async future waits on tokio's timer, then returns the label.",
            typescript: "A Promise resolves after a timer.",
          },
          {
            from: 16,
            to: 19,
            note: "The runtime attribute drives async main. spawn_blocking moves the CPU function to a blocking thread pool.",
            typescript: "CPU work in Promise.all still blocks the event loop.",
          },
          {
            from: 21,
            to: 24,
            note: "`tokio::join!` polls the blocking task and the async label concurrently.",
            typescript: "Promise.all waits for the CPU result and the label.",
          },
          {
            from: 26,
            to: 27,
            note: "Unwrap the blocking task's Result and print the combined answer.",
            typescript: "Print the destructured values.",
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
      "The Rust code deliberately uses both concurrency tools: spawn_blocking for CPU work and an async future for waiting. The CPU sum is tiny, so the exercise is about the shape of the API, not speed. Timings are not part of the output.",
  },
  differences: {
    go: {
      summary: "Go combines CPU work and waits with goroutines.",
      points: [
        "`go func()` starts the CPU sum in a goroutine while the main goroutine performs the simulated I/O wait.",
        "The buffered channel lets the goroutine deliver exactly one result without the receiver being ready yet.",
        "Both waits overlap: the CPU work on another goroutine and the sleep on main.",
        "Go does not distinguish async functions from sync functions. The scheduler decides when runnable goroutines run.",
        "For CPU-bound work, Go can use multiple OS threads; use the race detector and avoid unsynchronized shared mutation.",
      ],
    },
    rust: {
      summary: "Rust makes the distinction between blocking and async work explicit.",
      points: [
        "`spawn_blocking` moves `cpu_sum` to tokio's blocking thread pool, so the async worker is not stuck.",
        "`load_label` is a future that sleeps without blocking a thread. The runtime can schedule other tasks while it waits.",
        "`tokio::join!` polls both the blocking task's join handle and the async label concurrently.",
        "The blocking task returns a JoinHandle whose result is a Result. `unwrap` surfaces a panic or cancellation for the demo.",
        "For pure CPU workloads with no async runtime, `std::thread::scope` and `rayon` are often simpler than tokio.",
      ],
    },
    caveat:
      "Calling a blocking function inside an async task without spawn_blocking can stall other futures on the same runtime thread. Conversely, spawning an async task does not create a new OS thread. Rust gives you the vocabulary to choose, but the choice still matters. The tiny sum here is not evidence of speed; benchmark real workloads.",
  },
  takeaways: [
    "Use async tasks for waiting on I/O and blocking threads for CPU-heavy or blocking library calls.",
    "In Rust, wrap blocking work with spawn_blocking or a dedicated thread pool.",
    "In Go, goroutines are cheap enough to use for both I/O and CPU-shaped work, but shared state still needs synchronization.",
    "In Node, async/await overlaps I/O but does not give CPU parallelism.",
    "Never benchmark concurrency from a tiny toy workload. Measure the real task.",
  ],
  exercise: {
    task: "Run two CPU chunks and one simulated I/O lookup concurrently, then combine their totals.",
    requirements: [
      "Use spawn_blocking for the CPU chunks in Rust.",
      "Use a goroutine or channel for at least one result in Go.",
      "In TypeScript, state clearly which parts are parallel and which are not.",
      "Print a deterministic final total.",
      "Explain what changes if one chunk panics.",
    ],
    hint: "Start by making the success path deterministic. Then add one failure. In Rust, a panicking blocking task returns a JoinError; decide whether to propagate it or report it. In Go, a panicking goroutine crashes the process unless recovered.",
  },
  quiz: [
    {
      question: "Why use tokio::task::spawn_blocking in Rust async code?",
      options: [
        "It makes every task async",
        "It moves blocking work off the async worker thread",
        "It creates a new database connection",
      ],
      correctIndex: 1,
      explanation:
        "spawn_blocking uses a separate blocking thread pool, so a CPU loop or blocking I/O call does not stall other futures on the same runtime worker.",
    },
    {
      question: "Which TypeScript work is parallel in this lesson?",
      options: [
        "The CPU sum across multiple OS threads",
        "The simulated I/O wait overlaps, but the CPU loop remains single-threaded",
        "Both the loop and the timeout run on separate threads",
      ],
      correctIndex: 1,
      explanation:
        "Promise.all overlaps waits. The CPU loop executes synchronously on the main JavaScript thread unless worker threads are introduced.",
    },
    {
      question: "What is the Go equivalent of starting independent work?",
      options: [
        "`go func()` followed by channels or other synchronization",
        "`await`",
        "`spawn_blocking`",
      ],
      correctIndex: 0,
      explanation:
        "Go starts a goroutine with the go statement. Communication or explicit synchronization coordinates the result.",
    },
  ],
};
