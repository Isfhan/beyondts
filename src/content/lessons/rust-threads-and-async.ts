import type { Lesson } from "./types";

export const rustThreadsAndAsync: Lesson = {
  slug: "rust-threads-and-async",
  number: 29,
  title: "Rust threads and async programming",
  description:
    "Use a separate path of work for heavy calculating, and waiting tasks for delays, then combine the results.",
  difficulty: "Advanced",
  minutes: 16,
  moduleId: "backend-development",
  learn: [
    "When to use a separate path of work instead of a waiting task",
    "How `spawn_blocking` keeps a waiting runner from getting stuck",
    "Why JavaScript and Go line up overlapping work in different ways",
  ],
  typescript: {
    intro:
      "TypeScript's async/await is a good fit for waiting, such as a timer or the network. It means you start work and continue when it finishes, without freezing the program. It does not run heavy calculating on several cores at once. The sum below still runs on the main path of work. Only the delayed label waits.",
    points: [
      "`Promise.all` waits for the sum and the delayed label. The adding loop still runs straight through first.",
      "`setTimeout` stands in for a wait, such as a network call. It does not create a separate path of work. A thread is that separate path.",
      "For real calculating on several cores in Node, use `worker_threads`, or code written in another language.",
      "This split matters when you move from JavaScript's event loop to Rust. Rust has both separate paths of work and tasks that can pause.",
    ],
  },
  comparison: {
    problem:
      "Add the numbers 1 through 100 as heavy calculating work, load the label “ready” after a short wait, then print ready: 5050. The calculating work must not stop the wait from moving forward.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 6,
            note: "This brings in printing and the wait timer.",
            typescript: "In TypeScript, `setTimeout` is already available.",
          },
          {
            from: 8,
            to: 14,
            note: "`cpuSum` adds the numbers straight through, from the first number to the last.",
            typescript: "In TypeScript, the same function runs straight through and holds up other work until it finishes.",
          },
          {
            from: 16,
            to: 19,
            note: "`loadLabel` waits ten milliseconds, then returns `\"ready\"`. The wait stands in for something slow, like the network.",
            typescript: "In TypeScript, `label` starts a timer and returns a `Promise`. The function can pause and continue when the timer finishes, without freezing the whole program.",
          },
          {
            from: 21,
            to: 27,
            note: "`main` makes a pipe that can hold one number. Go calls this pipe a `channel`. `go` starts the adding on a task that can run at the same time, and that task sends the sum into the pipe.",
            typescript: "In TypeScript, `Promise.all` waits for the sum and the delayed label together.",
          },
          {
            from: 28,
            to: 31,
            note: "This loads the label, reads the sum from the pipe, and prints both. The adding and the wait overlap.",
            typescript: "In TypeScript, the names `sum` and `labelText` take the two results, and `console.log` prints them.",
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
            note: "This brings in tools to start separate work, and `sleep`, so a task can wait without freezing the whole program.",
            typescript: "In TypeScript, `setTimeout` is already available.",
          },
          {
            from: 6,
            to: 8,
            note: "`cpu_sum` adds the numbers straight through and returns a plain whole number. The type `u32` is that whole number.",
            typescript: "In TypeScript, `cpuSum` also runs straight through on the main path of work.",
          },
          {
            from: 10,
            to: 14,
            note: "This function can pause. It waits on `tokio`'s timer, then returns `\"ready\"`.",
            typescript: "In TypeScript, a `Promise` finishes after a timer and gives back the label. A `Promise` is a value that arrives later.",
          },
          {
            from: 16,
            to: 19,
            note: "`#[tokio::main]` runs `main` so it can pause and continue. `spawn_blocking` moves the adding onto a separate path of work that runs straight through.",
            typescript: "In TypeScript, the adding inside `Promise.all` still runs on the main path and holds up other work until it finishes.",
          },
          {
            from: 21,
            to: 24,
            note: "`tokio::join!` checks the adding and the label together and waits for both.",
            typescript: "In TypeScript, `Promise.all` waits for the sum and the label.",
          },
          {
            from: 26,
            to: 27,
            note: "`sum` is a success or an error from the other path. `unwrap` takes the number, and the line prints it with the label.",
            typescript: "In TypeScript, `console.log` prints the two values that were taken out of the pair.",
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
      "The Rust example uses both tools on purpose. One path adds numbers straight through. The other can pause while it waits. The sum is tiny, so this is about the shape of the code, not about speed. The output does not include timings.",
  },
  differences: {
    go: {
      summary: "Go combines heavy calculating and waits with goroutines.",
      points: [
        "`go func()` starts the sum in a goroutine, a task that can run at the same time as other tasks. The main goroutine does the short wait that stands in for slow work.",
        "The channel has room for one value. A channel is a pipe one task uses to send a value to another. The goroutine can send its one result before anyone is ready to read it.",
        "The two waits overlap. The sum runs on another goroutine. The sleep runs on `main`.",
        "Go does not split functions into async and ordinary ones. Go's scheduler, the part that picks which task runs, decides when a goroutine that is ready gets to run.",
        "For heavy calculating, Go can use several operating-system threads. A thread is a separate path of work. Use the race detector, and do not let two tasks change the same data at once without a lock.",
      ],
    },
    rust: {
      summary: "Rust makes the split between work that runs straight through and work that can pause easy to see.",
      points: [
        "`spawn_blocking` moves `cpu_sum` onto Tokio's pool of threads for work that runs straight through. The async worker is not stuck. Async means you start work and continue when it finishes, without freezing the program.",
        "`load_label` is a future that sleeps without blocking a thread. A future is a value that will be ready later. The runner can run other tasks while it waits.",
        "`tokio::join!` checks the blocking task's join handle and the async label together, and waits for both.",
        "The blocking task returns a `JoinHandle`. Its result is a `Result`. `unwrap` shows a `panic` or a cancel for this demo.",
        "For pure calculating, with no async runner, `std::thread::scope` and `rayon` are often simpler than Tokio.",
      ],
    },
    caveat:
      "A call that runs straight through, inside an async task, can stall other futures on the same runner thread if you skip `spawn_blocking`. Starting an async task does not create a new operating-system thread. Rust gives you words for both choices, and the choice still matters. This tiny sum is not proof of speed. Measure a real workload.",
  },
  takeaways: [
    "Use async tasks for waiting, such as the network. Use a thread that runs straight through for heavy calculating, or for a library call that does not pause.",
    "In Rust, wrap work that runs straight through with `spawn_blocking`, or with a pool of threads set aside for it.",
    "In Go, goroutines are cheap enough for both waiting and calculating. Shared data still needs a lock so only one task changes it at a time. That lock is a mutex.",
    "In Node, async/await overlaps waits. It does not run calculating on several cores.",
    "Do not judge speed from a tiny toy. Measure the real task.",
  ],
  exercise: {
    task: "Run two calculating chunks and one pretend network lookup at the same time, then combine their totals.",
    requirements: [
      "Use `spawn_blocking` for the calculating chunks in Rust.",
      "Use a goroutine or a channel for at least one result in Go.",
      "In TypeScript, say clearly which parts run on several cores and which parts do not.",
      "Print a final total that is the same every time.",
      "Explain what changes if one chunk hits `panic`.",
    ],
    hint: "Make the success path the same every time. Then add one failure. In Rust, a blocking task that panics returns a `JoinError`. Decide whether to pass that error on or report it. In Go, a goroutine that panics crashes the process unless you recover.",
  },
  quiz: [
    {
      question: "Why use `tokio::task::spawn_blocking` in Rust async code?",
      options: [
        "It makes every task async",
        "It moves work that runs straight through off the async worker thread",
        "It opens a new database connection",
      ],
      correctIndex: 1,
      explanation:
        "`spawn_blocking` uses a separate pool of threads for work that runs straight through. A calculating loop, or a call that waits without pausing, does not stall other futures on the same runner worker.",
    },
    {
      question: "Which sentence matches the TypeScript code in this lesson?",
      options: [
        "The sum, across several operating-system threads",
        "The pretend wait can overlap, but the adding loop stays on one path of work",
        "Both the loop and the timer run on separate threads",
      ],
      correctIndex: 1,
      explanation:
        "`Promise.all` overlaps waits. The adding loop runs straight through on the main JavaScript path unless you add worker threads.",
    },
    {
      question: "What is the Go way to start work that can run on its own?",
      options: [
        "`go func()`, then a channel or another way to meet up",
        "`await`",
        "`spawn_blocking`",
      ],
      correctIndex: 0,
      explanation:
        "Go starts a goroutine with the `go` statement. A channel, or another explicit meet-up, lines up the result. A channel is a pipe one task uses to send a value to another.",
    },
  ],
};
