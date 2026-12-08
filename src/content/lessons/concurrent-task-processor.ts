import type { Lesson } from "./types";

export const concurrentTaskProcessor: Lesson = {
  slug: "concurrent-task-processor",
  number: 34,
  title: "Build a concurrent task processor",
  description:
    "Process a batch of jobs concurrently, handle one failure and print deterministic results.",
  difficulty: "Advanced",
  minutes: 32,
  moduleId: "real-projects",
  learn: [
    "How to fan out jobs and collect results safely",
    "How one failed task should not corrupt the batch",
    "Why sorting is needed for deterministic output",
  ],
  typescript: {
    intro:
      "A batch processor receives many independent jobs. TypeScript's `Promise.allSettled` is a natural fit: it waits for every promise, records fulfilled and rejected results, and never short-circuits on the first failure.",
    points: [
      "Mapping jobs to async functions starts all of the work.",
      "`allSettled` returns one result per job with status fulfilled or rejected.",
      "A rejected job is data, not an exception that aborts the batch.",
      "Sorting the outputs makes the result stable even if jobs finish out of order.",
    ],
  },
  comparison: {
    problem:
      "Process the jobs [2, 4, 6, -1] concurrently by doubling positive values. A negative job fails. Print the successful doubles, the failed inputs and the sum of successes.",
    code: {
      typescript: {
        filename: "processor.ts",
        code: `async function process(
  n: number,
): Promise<number> {
  await new Promise((resolve) => {
    setTimeout(resolve, 5);
  });
  if (n < 0) {
    throw n;
  }
  return n * 2;
}

async function main() {
  const jobs = [2, 4, 6, -1];
  const settled =
    await Promise.allSettled(
      jobs.map(process),
    );

  const ok: number[] = [];
  const failed: number[] = [];

  for (const result of settled) {
    if (result.status === "fulfilled") {
      ok.push(result.value);
    } else {
      failed.push(Number(result.reason));
    }
  }

  ok.sort((a, b) => a - b);
  failed.sort((a, b) => a - b);
  const total = ok.reduce(
    (sum, n) => sum + n,
    0,
  );

  console.log(\`ok: \${ok.join(" ")}\`);
  console.log(
    \`failed: \${failed.join(" ")}\`,
  );
  console.log(\`total: \${total}\`);
}

main();`,
        output: `ok: 4 8 12
failed: -1
total: 24`,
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
            to: 8,
            note: "Imports formatting, sorting, synchronization and timing.",
            typescript: "Promises and Array.sort are built in.",
          },
          {
            from: 10,
            to: 14,
            note: "Result records either a doubled value or the original failed input.",
            typescript: "allSettled results carry fulfilled values or rejected reasons.",
          },
          {
            from: 16,
            to: 35,
            note: "Workers receive jobs, sleep to simulate work, and send success or failure results until jobs closes.",
            typescript: "Each async process returns a value or throws.",
          },
          {
            from: 37,
            to: 45,
            note: "Create unbuffered channels and start two workers with a WaitGroup.",
            typescript: "Mapping jobs starts the async work.",
          },
          {
            from: 47,
            to: 58,
            note: "A sender goroutine closes jobs after the batch. A waiter closes results after all workers finish.",
            typescript: "allSettled waits for every promise before continuing.",
          },
          {
            from: 60,
            to: 78,
            note: "Collect successes and failures, sort both, and sum the successes.",
            typescript: "Collect the settled results, sort, and reduce.",
          },
          {
            from: 80,
            to: 92,
            note: "Print deterministic lines for successes, failures and total.",
            typescript: "Print the same three lines.",
          },
        ],
        code: `package main

import (
    "fmt"
    "sort"
    "sync"
    "time"
)

type Result struct {
    value  int
    input  int
    failed bool
}

func worker(
    jobs <-chan int,
    results chan<- Result,
    wg *sync.WaitGroup,
) {
    defer wg.Done()
    for n := range jobs {
        time.Sleep(5 * time.Millisecond)
        if n < 0 {
            results <- Result{
                input:  n,
                failed: true,
            }
            continue
        }
        results <- Result{
            value: n * 2,
        }
    }
}

func main() {
    jobs := make(chan int)
    results := make(chan Result)
    var wg sync.WaitGroup

    for i := 0; i < 2; i++ {
        wg.Add(1)
        go worker(jobs, results, &wg)
    }

    values := []int{2, 4, 6, -1}
    go func() {
        for _, n := range values {
            jobs <- n
        }
        close(jobs)
    }()

    go func() {
        wg.Wait()
        close(results)
    }()

    var ok []int
    var failed []int
    for result := range results {
        if result.failed {
            failed = append(
                failed,
                result.input,
            )
            continue
        }
        ok = append(ok, result.value)
    }

    sort.Ints(ok)
    sort.Ints(failed)
    total := 0
    for _, n := range ok {
        total += n
    }

    fmt.Print("ok:")
    for _, n := range ok {
        fmt.Printf(" %d", n)
    }
    fmt.Println()

    fmt.Print("failed:")
    for _, n := range failed {
        fmt.Printf(" %d", n)
    }
    fmt.Println()
    fmt.Printf("total: %d\\n", total)
}`,
        output: `ok: 4 8 12
failed: -1
total: 24`,
      },
      rust: {
        filename: "main.rs",
        lineNotes: [
          {
            from: 1,
            to: 2,
            note: "Imports the standard thread and duration APIs.",
            typescript: "Promises and timers are provided by the runtime.",
          },
          {
            from: 4,
            to: 12,
            note: "process sleeps, then returns Ok(double) or Err(original) for a negative input.",
            typescript: "The async process resolves or throws.",
          },
          {
            from: 14,
            to: 20,
            note: "joined formats a slice of numbers without duplicating output code.",
            typescript: "Array.join performs the same formatting.",
          },
          {
            from: 22,
            to: 30,
            note: "Spawn one thread per job and keep the join handles.",
            typescript: "Mapping jobs to promises starts all work.",
          },
          {
            from: 32,
            to: 44,
            note: "Join each thread and collect its inner Ok or Err result.",
            typescript: "allSettled collects fulfilled and rejected outcomes.",
          },
          {
            from: 46,
            to: 56,
            note: "Sort both result lists, sum successes and print deterministic output.",
            typescript: "Sort, reduce and print the same three lines.",
          },
        ],
        code: `use std::thread;
use std::time::Duration;

fn process(n: i32) -> Result<i32, i32> {
    let delay = Duration::from_millis(5);
    thread::sleep(delay);
    if n < 0 {
        Err(n)
    } else {
        Ok(n * 2)
    }
}

fn joined(values: &[i32]) -> String {
    values
        .iter()
        .map(|n| n.to_string())
        .collect::<Vec<_>>()
        .join(" ")
}

fn main() {
    let jobs = [2, 4, 6, -1];
    let mut handles = Vec::new();

    for n in jobs {
        handles.push(thread::spawn(
            move || process(n),
        ));
    }

    let mut ok = Vec::new();
    let mut failed = Vec::new();

    for handle in handles {
        match handle.join().unwrap() {
            Ok(value) => {
                ok.push(value);
            }
            Err(input) => {
                failed.push(input);
            }
        }
    }

    ok.sort();
    failed.sort();
    let total: i32 = ok.iter().sum();

    println!("ok: {}", joined(&ok));
    println!(
        "failed: {}",
        joined(&failed)
    );
    println!("total: {total}");
}`,
        output: `ok: 4 8 12
failed: -1
total: 24`,
      },
    },
    note:
      "This is a batch processor, not an unbounded service queue. It starts a fixed set of jobs, collects every result and exits. The exercise adds retries and cancellation, which require a different lifecycle.",
  },
  differences: {
    go: {
      summary: "Go uses a channel-fed worker pool and a WaitGroup.",
      points: [
        "Two workers receive from a shared jobs channel. Unbuffered channels create natural backpressure.",
        "The sender goroutine closes jobs after all values are sent. Workers end their range loops.",
        "A separate goroutine waits for all workers and closes results. The main goroutine ranges over results until it closes.",
        "Results include both the value and the original input, so failures can be reported without parsing an error string.",
        "Sorting is a separate step. Concurrency should not determine output order.",
      ],
    },
    rust: {
      summary: "Rust spawns one thread per job and joins every handle.",
      points: [
        "Each thread owns its copy of n and returns a Result<i32, i32>.",
        "`join` returns a thread result; the inner Result distinguishes success from a failed job.",
        "Collecting all handles before joining keeps the jobs running concurrently.",
        "The helper `joined` avoids duplicating the formatting loop.",
        "For a large queue, spawning one thread per job is wasteful. A bounded worker pool or async runtime is better.",
      ],
    },
    caveat:
      "This program is deterministic because it sorts after collection. A real task processor needs bounded concurrency, cancellation, retries, timeouts and durable job state. Those concerns are more important than the number of goroutines or threads.",
  },
  takeaways: [
    "Use allSettled, channel results or join handles to collect both successes and failures.",
    "Never let worker completion order decide user-visible output; sort or key results.",
    "Close job channels from the sender, and close result channels after all workers finish.",
    "One failed job should not destroy the rest of the batch unless the contract says so.",
    "Unbounded goroutines or threads are not a production queue strategy.",
  ],
  exercise: {
    task: "Add retries for failed jobs: retry once, then report a final failure if it fails again.",
    requirements: [
      "Keep the output deterministic.",
      "Record the number of attempts for each failed input.",
      "In Go, make retries explicit in the worker result.",
      "In Rust, return a richer error type or include the attempt count in the result.",
      "Explain how cancellation would work if the batch were larger.",
    ],
    hint: "Retry logic belongs around the job function, not in the collection loop. Keep the final result type explicit: success, failed after retries, or cancelled.",
  },
  quiz: [
    {
      question: "Why is Promise.allSettled a better fit than Promise.all here?",
      options: [
        "It runs CPU work on multiple threads",
        "It reports every success and failure instead of rejecting the whole batch",
        "It sorts the results automatically",
      ],
      correctIndex: 1,
      explanation:
        "allSettled returns a result for every promise, including rejections. Promise.all would reject on the first failed job and lose the other results.",
    },
    {
      question: "Why does the Go program close the results channel after wg.Wait()?",
      options: [
        "To make the channel unbuffered",
        "To signal that no more worker results will arrive",
        "To reset the WaitGroup",
      ],
      correctIndex: 1,
      explanation:
        "The main loop ranges over results. It ends only when the channel is closed, which is safe after every worker has finished.",
    },
    {
      question: "Why sort the successful values?",
      options: [
        "Sorting makes the threads faster",
        "It removes duplicate jobs",
        "Concurrent completion order is not deterministic",
      ],
      correctIndex: 2,
      explanation:
        "The scheduler may finish jobs in any order. Sorting produces stable output and makes tests and logs easier to compare.",
    },
  ],
};
