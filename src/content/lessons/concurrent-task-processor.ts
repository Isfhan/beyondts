import type { Lesson } from "./types";

export const concurrentTaskProcessor: Lesson = {
  slug: "concurrent-task-processor",
  number: 34,
  title: "Build a concurrent task processor",
  description:
    "Process jobs together, keep failures separate, and print stable results.",
  difficulty: "Advanced",
  minutes: 32,
  moduleId: "real-projects",
  learn: [
    "How to start jobs and collect every result",
    "How one failure can leave the rest of the batch intact",
    "Why sorting keeps output consistent",
  ],
  typescript: {
    intro:
      "`Promise.allSettled` fits independent jobs. It waits for every promise and records success or failure. It does not stop at the first failure.",
    points: [
      "Calling each async job starts its work. The function can pause without freezing the program.",
      "`allSettled` returns one result per job with status `fulfilled` or `rejected`.",
      "A rejected job is data you can inspect. It does not discard the other results.",
      "Sorting keeps output stable when jobs finish in different orders.",
    ],
  },
  comparison: {
    problem:
      "Process `[2, 4, 6, -1]` together. Double positive values, fail negative ones, and print successes, failures, and the total.",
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
            note: "Marks this file as a runnable Go program.",
            typescript: "TypeScript needs no `package` line.",
          },
          {
            from: 3,
            to: 8,
            note: "Imports printing, sorting, `sync` for worker waits, and `time` for delays.",
            typescript: "TypeScript already has `Promise` and `Array.sort`. A `Promise` is a value that arrives later.",
          },
          {
            from: 10,
            to: 14,
            note: "`Result` stores either the doubled value or the failed input.",
            typescript: "Each TypeScript result holds the finished value or the failure reason.",
          },
          {
            from: 16,
            to: 35,
            note: "A worker reads `jobs` until it closes. It waits to represent real work, then sends a doubled value or failed input.",
            typescript: "TypeScript's `process` returns the doubled value or throws the failed input. Other work continues during its wait.",
          },
          {
            from: 37,
            to: 45,
            note: "Both channels have no buffer, so sends wait for receivers. The loop starts two workers, and `WaitGroup` counts active workers.",
            typescript: "TypeScript's `jobs.map(process)` starts every job.",
          },
          {
            from: 47,
            to: 58,
            note: "One goroutine sends the batch and closes `jobs`. Another waits for both workers, then closes `results`.",
            typescript: "TypeScript's `Promise.allSettled` waits for every job, including failures.",
          },
          {
            from: 60,
            to: 78,
            note: "Reads every result, separates successes from failures, sorts both lists, and adds the successes.",
            typescript: "TypeScript separates results in a loop, sorts them, and uses `reduce` to add successes.",
          },
          {
            from: 80,
            to: 92,
            note: "Prints successes, failures, and the total in a stable order.",
            typescript: "TypeScript prints the same three lines with `console.log`.",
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
            note: "Imports `std::thread` and `Duration`. Rust threads are separate paths of work.",
            typescript: "TypeScript already has `Promise` and `setTimeout`.",
          },
          {
            from: 4,
            to: 12,
            note: "`process` waits, then returns `Ok(double)` or `Err(input)` for negative input. `Result` represents success or error.",
            typescript: "TypeScript's `process` returns the doubled value or throws for negative input.",
          },
          {
            from: 14,
            to: 20,
            note: "`joined` converts a number list to one text line, keeping printing code in one place.",
            typescript: "TypeScript's `join` creates the same text line.",
          },
          {
            from: 22,
            to: 30,
            note: "Starts one thread per job and stores each handle so `main` can wait later.",
            typescript: "TypeScript's `jobs.map(process)` starts all jobs.",
          },
          {
            from: 32,
            to: 44,
            note: "`join` waits for the thread, and `unwrap` gets its returned value. `Ok` holds the double; `Err` holds the failed input.",
            typescript: "TypeScript's `Promise.allSettled` collects every success and failure.",
          },
          {
            from: 46,
            to: 56,
            note: "Sorts both lists, adds successes, and prints three stable lines.",
            typescript: "TypeScript sorts with `sort`, adds with `reduce`, and prints with `console.log`.",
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
      "This program handles one fixed batch and stops. It is not a long-running service. Retries and cancellation need a different job lifecycle.",
  },
  differences: {
    go: {
      summary: "Go feeds workers through a channel. A `WaitGroup` counts workers still running.",
      points: [
        "Two workers share `jobs`. Both channels are unbuffered, so sends wait for receivers. This limits queued work.",
        "The sender closes `jobs` after sending all values. Each worker's `range` loop then ends.",
        "Another goroutine waits for all workers, then closes `results`. The main loop reads until that close.",
        "Each result includes the output and original input. You can report failures without parsing error text.",
        "Sorting is separate. Finish order should not control print order.",
      ],
    },
    rust: {
      summary: "Rust starts one thread per job and waits for every handle.",
      points: [
        "Each thread owns its copy of `n` and returns `Result<i32, i32>` for success or error.",
        "`join` reports how the thread ended. The inner `Result` distinguishes job success from failure.",
        "The code stores every handle before joining, so all jobs can run together.",
        "`joined` keeps number formatting in one place.",
        "One thread per job wastes resources on large queues. Use a bounded worker group or an async runner.",
      ],
    },
    caveat:
      "Sorting keeps output stable. Processors need concurrency limits, cancellation, retries, timeouts, and saved job state. These matter more than thread counts.",
  },
  takeaways: [
    "Use `allSettled`, channel results, or join handles to collect successes and failures.",
    "Do not let finish order control output. Sort results or use stable keys.",
    "The sender closes job channels. Close result channels after all workers finish.",
    "One failed job should not affect the rest unless your API promises that behavior.",
    "Unlimited goroutines or threads are not a real queue design.",
  ],
  exercise: {
    task: "Add retries. Try each failed job once more, then report failure if it still fails.",
    requirements: [
      "Keep output stable.",
      "Record the attempt count for each failed input.",
      "In Go, include retries in the worker result.",
      "In Rust, use a richer error type or include the attempt count.",
      "Explain how cancellation would work for a larger batch.",
    ],
    hint: "Wrap the job function with retry logic, not the collection loop. Define clear outcomes: success, failed after retries, or cancelled.",
  },
  quiz: [
    {
      question: "Why does `Promise.allSettled` fit this batch better than `Promise.all`?",
      options: [
        "It runs calculation on several threads",
        "It reports every success and failure without rejecting the whole batch",
        "It sorts results automatically",
      ],
      correctIndex: 1,
      explanation:
        "`allSettled` returns every result, including failures. `Promise.all` rejects on the first failure and does not return the other results.",
    },
    {
      question: "Why does Go close `results` after `wg.Wait()`?",
      options: [
        "To remove the channel's buffer",
        "To signal that no more worker results will arrive",
        "To reset the `WaitGroup`",
      ],
      correctIndex: 1,
      explanation:
        "The main loop reads `results` until the channel closes. Closing is safe after every worker finishes because no more sends can occur.",
    },
    {
      question: "Why sort the successful values?",
      options: [
        "Sorting makes threads faster",
        "Sorting removes duplicate jobs",
        "Jobs can finish in a different order each run",
      ],
      correctIndex: 2,
      explanation:
        "The scheduler can finish jobs in any order. Sorting keeps tests and logs consistent.",
    },
  ],
};
