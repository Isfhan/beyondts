import type { Lesson } from "./types";

export const goroutinesAndChannels: Lesson = {
  slug: "goroutines-and-channels",
  number: 28,
  title: "Go goroutines and channels",
  description:
    "Build a small worker pool and learn why Go prefers communication over shared locks.",
  difficulty: "Advanced",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "How goroutines and channels form a worker pool",
    "Why closing a channel ends a range loop",
    "How Go's model differs from promises and threads",
  ],
  typescript: {
    intro:
      "In TypeScript, `Promise.all` makes a set of independent promises feel like a worker pool. The event loop overlaps the waits, but CPU work still runs on one thread.",
    points: [
      "Mapping jobs to async functions starts all the promises immediately.",
      "`Promise.all` keeps the results in input order, even if later jobs finish first.",
      "There are no channels or worker identities here. The event loop coordinates the promises.",
      "If a promise rejects, Promise.all rejects. A real queue also needs concurrency limits and retry behavior.",
    ],
  },
  comparison: {
    problem:
      "Square the numbers 1 through 5 using three workers, add the results and print the total. Job completion order must not affect the output.",
    code: {
      typescript: {
        filename: "workers.ts",
        code: `const jobs = [1, 2, 3, 4, 5];

async function square(
  n: number,
): Promise<number> {
  await new Promise((resolve) => {
    setTimeout(resolve, 5);
  });
  return n * n;
}

async function main() {
  const squares = await Promise.all(
    jobs.map(square),
  );
  const total = squares.reduce(
    (sum, value) => sum + value,
    0,
  );
  console.log(\`Total: \${total}\`);
}

main();`,
        output: "Total: 55",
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
            to: 3,
            note: "Imports formatting for the final total.",
            typescript: "The console is globally available.",
          },
          {
            from: 5,
            to: 12,
            note: "A worker receives jobs until the channel is closed. It sends each square to the results channel. `<-chan` is receive-only; `chan<-` is send-only.",
            typescript: "The async `square` function and Promise.all play the worker-pool role.",
          },
          {
            from: 14,
            to: 20,
            note: "Create buffered job and result channels, then start three workers. Three goroutines are now reading from the same queue.",
            typescript: "Mapping jobs starts all promises, but the event loop schedules them.",
          },
          {
            from: 22,
            to: 26,
            note: "Send five jobs and close the channel. Closing tells every worker that no more sends are coming.",
            typescript: "All promises are already started; there is no channel to close.",
          },
          {
            from: 28,
            to: 34,
            note: "Collect exactly five results and add them. The output does not depend on which worker finished first.",
            typescript: "Promise.all preserves input order, then reduce computes the total.",
          },
        ],
        code: `package main

import "fmt"

func worker(
    jobs <-chan int,
    results chan<- int,
) {
    for n := range jobs {
        results <- n * n
    }
}

func main() {
    jobs := make(chan int, 5)
    results := make(chan int, 5)

    for i := 0; i < 3; i++ {
        go worker(jobs, results)
    }

    values := []int{1, 2, 3, 4, 5}
    for _, n := range values {
        jobs <- n
    }
    close(jobs)

    total := 0
    for i := 0; i < 5; i++ {
        total += <-results
    }

    fmt.Printf("Total: %d\\n", total)
}`,
        output: "Total: 55",
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "Imports the standard thread API.",
            typescript: "The Promise API is built into the runtime rather than imported.",
          },
          {
            from: 3,
            to: 5,
            note: "The jobs array is small enough to copy pieces from. `handles` stores each worker's join handle.",
            typescript: "The job array is mapped to promises instead.",
          },
          {
            from: 7,
            to: 9,
            note: "Split the array into owned chunks. Owning the values lets each thread outlive this stack frame safely.",
            typescript: "The event loop shares the array without thread ownership rules.",
          },
          {
            from: 10,
            to: 18,
            note: "Spawn one OS thread per chunk. Each thread computes its own partial sum and returns it through its join handle.",
            typescript: "Promise.all coordinates all async functions on one thread.",
          },
          {
            from: 20,
            to: 25,
            note: "Join every thread and sum the partial results. The final output is independent of completion order.",
            typescript: "Reduce the resolved values into the total.",
          },
          {
            from: 27,
            to: 28,
            note: "Print the total and let main finish.",
            typescript: "Print the same total.",
          },
        ],
        code: `use std::thread;

fn main() {
    let jobs = [1, 2, 3, 4, 5];
    let mut handles = Vec::new();

    for chunk in jobs.chunks(2) {
        let values: Vec<i32> =
            chunk.to_vec();
        handles.push(thread::spawn(
            move || {
                values
                    .iter()
                    .map(|n| n * n)
                    .sum::<i32>()
            },
        ));
    }

    let total: i32 = handles
        .into_iter()
        .map(|handle| {
            handle.join().unwrap()
        })
        .sum();

    println!("Total: {total}");
}`,
        output: "Total: 55",
      },
    },
    note:
      "The Go version is a real worker pool: three goroutines read jobs from one channel and write results to another. The TypeScript version schedules promises on the event loop. The Rust version splits work across OS threads and joins them. They produce the same total through different concurrency models.",
  },
  differences: {
    go: {
      summary: "Channels are the queue, and goroutines are the workers.",
      points: [
        "`make(chan int, 5)` creates a buffered channel. Sends block only when the buffer is full.",
        "The `range jobs` loop receives values until the channel is closed. Closing the jobs channel tells every worker to finish.",
        "Only the sender should close a channel. Closing from a receiver or closing twice panics.",
        "The result channel is drained exactly five times. Sending more results than the buffer can hold would block a worker.",
        "Shared memory is still possible in Go. Channels are a communication pattern, not a magic race-condition shield.",
      ],
    },
    rust: {
      summary: "Rust gives threads ownership rules instead of a built-in scheduler.",
      points: [
        "`thread::spawn` requires a `'static` closure, so each worker receives an owned `Vec` rather than borrowing the jobs array.",
        "`join` waits for a thread and returns a Result. A panic in the worker becomes a join error.",
        "The chunks create three workers without a channel queue. The distribution is fixed up front.",
        "Rust also has channels in `std::sync::mpsc`, but receivers cannot be cloned for a shared work queue without additional synchronization.",
        "Production Rust services often choose tokio tasks for I/O and rayon or scoped threads for CPU work.",
      ],
    },
    caveat:
      "These examples compute tiny values, so the overhead dominates. Concurrency is not a performance guarantee. A worker pool also needs a cancellation story, bounded queues and error propagation before it belongs in production.",
  },
  takeaways: [
    "A Go worker pool is usually a jobs channel, a results channel and a fixed number of goroutines.",
    "Close a jobs channel from the sender when no more work will be produced.",
    "Receive from a channel when you need synchronization; buffered channels do not remove the need to reason about capacity.",
    "Rust std threads suit CPU work and explicit ownership; async tasks suit high-volume I/O.",
    "TypeScript's Promise.all is concurrency, not CPU parallelism.",
  ],
  exercise: {
    task: "Extend the worker pool so each job carries a name, and workers return the uppercase name with its length.",
    requirements: [
      "Use a struct or object with a name and a number.",
      "In Go, use job and result structs over channels.",
      "In Rust, decide between threads with owned chunks and a channel queue. Explain the trade-off.",
      "Keep the final output sorted by name so worker scheduling cannot change it.",
      "Add a failing job and decide how the pool should report the error.",
    ],
    hint: "Concurrency should not decide your output order. Collect results and sort them at the end. For the failing job, decide whether one error stops the whole batch or whether other jobs continue.",
  },
  quiz: [
    {
      question: "What ends a `for n := range jobs` loop in Go?",
      options: [
        "The goroutine returns",
        "The jobs channel is closed",
        "A job contains the value zero",
      ],
      correctIndex: 1,
      explanation:
        "A range over a channel receives until the channel is closed and empty. Closing signals that no more values will be sent.",
    },
    {
      question: "Why does the Rust example clone chunks into owned Vec values?",
      options: [
        "To make the numbers immutable",
        "Because thread closures normally require 'static-owned data",
        "Because Vec is the only thread-safe type",
      ],
      correctIndex: 1,
      explanation:
        "A spawned thread may outlive the borrowed stack data. Owning the values removes that lifetime risk. Scoped threads are another way to borrow safely.",
    },
    {
      question: "What does TypeScript's Promise.all provide here?",
      options: [
        "Parallel CPU execution",
        "Concurrent waiting for promises on the event loop",
        "A built-in worker pool with backpressure",
      ],
      correctIndex: 1,
      explanation:
        "Promise.all waits for all promises and preserves result order, but CPU-bound JavaScript still executes on the main thread unless you introduce workers.",
    },
  ],
};
