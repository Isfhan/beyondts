import type { Lesson } from "./types";

export const goroutinesAndChannels: Lesson = {
  slug: "goroutines-and-channels",
  number: 28,
  title: "Go goroutines and channels",
  description:
    "Build a small group of Go workers. Pass jobs and results through channels instead of sharing a lock.",
  difficulty: "Advanced",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "How Go workers use tasks and channels",
    "Why closing a channel ends a `range` loop",
    "How Go differs from promises and operating-system threads",
  ],
  typescript: {
    intro:
      "TypeScript's `Promise.all` waits for independent promises. The event loop overlaps waits. Heavy calculation stays on one thread. No new threads are created.",
    points: [
      "Calling each async job starts its promise. The function can pause and continue without freezing the program.",
      "`Promise.all` keeps results in job order, even when a later job finishes first.",
      "TypeScript has no channels or named workers. The event loop manages the promises.",
      "`Promise.all` rejects if one promise rejects. A real queue also needs a concurrency limit and a retry plan.",
    ],
  },
  comparison: {
    problem:
      "Square the numbers 1 through 5 with three workers. Add and print the results. The total must not depend on finish order.",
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
            note: "Marks this file as a runnable Go program.",
            typescript: "TypeScript needs no `package` line.",
          },
          {
            from: 3,
            to: 3,
            note: "Imports `fmt` to print the final total.",
            typescript: "TypeScript already has `console.log`.",
          },
          {
            from: 5,
            to: 12,
            note: "The worker reads from `jobs` until it closes. It sends each square to `results`. `<-chan` allows only receives, and `chan<-` allows only sends.",
            typescript: "TypeScript's `square` returns a promise for each result. `Promise.all` waits for every job.",
          },
          {
            from: 14,
            to: 20,
            note: "Each channel holds five numbers. The loop starts three goroutines, and all three read from `jobs`.",
            typescript: "`jobs.map(square)` starts every job. They share one thread, and the program switches among them while they wait.",
          },
          {
            from: 22,
            to: 26,
            note: "Sends five numbers, then closes `jobs`. The close tells each worker that no more jobs will arrive.",
            typescript: "TypeScript starts all jobs before it waits for them.",
          },
          {
            from: 28,
            to: 34,
            note: "Reads and adds exactly five results. The total stays the same in any finish order.",
            typescript: "`Promise.all` keeps results in job order. `reduce` adds them.",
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
            note: "Imports `std::thread`. A Rust thread is a separate path of work that can run with other threads.",
            typescript: "TypeScript already has `Promise`. A `Promise` is a value that arrives later.",
          },
          {
            from: 3,
            to: 5,
            note: "The small jobs array can be copied. `handles` stores one join handle per worker, so `main` can wait and get each sum.",
            typescript: "`jobs.map` turns each number into a `Promise`.",
          },
          {
            from: 7,
            to: 9,
            note: "Copies each chunk into a new `Vec`. The worker owns that copy, so it can outlive this part of `main`.",
            typescript: "TypeScript keeps the jobs in one shared array. One thread uses it, so no ownership transfer is needed.",
          },
          {
            from: 10,
            to: 18,
            note: "`thread::spawn` starts one thread per chunk. Each thread squares its numbers and returns a sum through its handle.",
            typescript: "`Promise.all` waits for every job on one thread. The waits can overlap on that thread.",
          },
          {
            from: 20,
            to: 25,
            note: "Waits for every thread and adds the sums. The total stays the same in any finish order.",
            typescript: "TypeScript uses `reduce` to add the finished values.",
          },
          {
            from: 27,
            to: 28,
            note: "Prints the total, then `main` ends.",
            typescript: "TypeScript prints the same total with `console.log`.",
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
      "Go uses three workers and two channels. TypeScript manages promises on its event loop. Rust uses several threads. All three print the same total.",
  },
  differences: {
    go: {
      summary: "A channel is the queue. A goroutine is a worker that can run with other goroutines.",
      points: [
        "`make(chan int, 5)` creates a channel with room for five numbers. A send waits only when that room is full.",
        "The `range jobs` loop receives until `jobs` closes. Then each worker finishes.",
        "Only the sender should close a channel. A receiver close or a second close causes `panic`.",
        "The code reads exactly five results. A sixth send would wait because the results channel has room for only five.",
        "Channels pass values, but Go can still share memory. A channel alone does not stop two goroutines from changing the same data at once.",
      ],
    },
    rust: {
      summary: "Rust enforces ownership rules for threads. It has no built-in scheduler like Go's.",
      points: [
        "`thread::spawn` needs a closure that can live for `'static`. Each worker owns a `Vec`, which is its copy of the numbers.",
        "`join` waits for a thread and returns a `Result`. A worker `panic` becomes an error from `join`.",
        "The chunks create three workers without a channel queue. The split is fixed before they start.",
        "Rust also has channels in `std::sync::mpsc`. Sharing one receiver usually needs extra locking.",
        "Rust services often use Tokio for waiting and `rayon` or scoped threads for calculation.",
      ],
    },
    caveat:
      "These tiny examples do not prove a speed gain. Real worker groups also need cancellation, bounded queues, and error handling.",
  },
  takeaways: [
    "A Go worker group uses jobs and results channels plus a fixed number of goroutines. A goroutine runs with other tasks.",
    "The sender closes the jobs channel after sending all work.",
    "Use a channel receive when tasks need to wait for each other. A buffered channel still has a size limit.",
    "Rust threads suit heavy calculation and clear ownership. Async tasks suit many waits, such as network calls.",
    "TypeScript's `Promise.all` overlaps waits. It does not use several cores for calculation.",
  ],
  exercise: {
    task: "Give each job a name. Return its uppercase name and length.",
    requirements: [
      "Use a struct or object with a name and number.",
      "In Go, send job and result structs through channels.",
      "In Rust, choose owned chunks or a channel queue. Explain the tradeoff.",
      "Sort the final output by name, so finish order cannot change it.",
      "Add a failing job. Decide how the worker group should report its error.",
    ],
    hint: "Collect and sort results before printing. For a failed job, decide whether to stop the batch or let other jobs continue.",
  },
  quiz: [
    {
      question: "What ends a `for n := range jobs` loop in Go?",
      options: [
        "The goroutine returns on its own",
        "The jobs channel closes",
        "A job contains zero",
      ],
      correctIndex: 1,
      explanation:
        "A channel `range` receives until the channel is closed and empty. Closing means no more values will be sent.",
    },
    {
      question: "Why does the Rust example give each worker an owned `Vec` copy?",
      options: [
        "To make the numbers impossible to change",
        "Because a spawned thread usually needs data that can live for its whole life",
        "Because `Vec` is the only thread-safe type",
      ],
      correctIndex: 1,
      explanation:
        "A spawned thread may outlive its starting function. Borrowed data may disappear, so the worker owns a copy. Scoped threads can safely borrow the original.",
    },
    {
      question: "What does TypeScript's `Promise.all` provide here?",
      options: [
        "Calculation on several cores",
        "A way to wait for promises on the event loop",
        "A worker queue that slows down when full",
      ],
      correctIndex: 1,
      explanation:
        "`Promise.all` waits for every promise and keeps result order. JavaScript calculation stays on the main thread unless you add workers.",
    },
  ],
};
