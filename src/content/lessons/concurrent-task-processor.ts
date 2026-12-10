import type { Lesson } from "./types";

export const concurrentTaskProcessor: Lesson = {
  slug: "concurrent-task-processor",
  number: 34,
  title: "Build a concurrent task processor",
  description:
    "Handle a batch of jobs at the same time, keep one failure from ruining the rest, and print results that stay the same every run.",
  difficulty: "Advanced",
  minutes: 32,
  moduleId: "real-projects",
  learn: [
    "How to send jobs out and collect every result",
    "How one failed task can leave the rest of the batch intact",
    "Why sorting keeps the printed result the same every run",
  ],
  typescript: {
    intro:
      "A batch processor receives many jobs that do not depend on each other. TypeScript's `Promise.allSettled` fits this. It waits for every promise. A promise is a value that arrives later. It records which jobs finished and which failed. It does not stop the batch at the first failure.",
    points: [
      "Turning each job into an async function starts all of the work. Async means the function can start work and continue when it finishes, without freezing the program.",
      "`allSettled` returns one result per job. The status is `fulfilled` or `rejected`.",
      "A rejected job is data you can read. It is not an error that throws away the rest of the batch.",
      "Sorting the outputs keeps the printed lines the same, even if jobs finish in a different order.",
    ],
  },
  comparison: {
    problem:
      "Process the jobs [2, 4, 6, -1] at the same time by doubling positive values. A negative job fails. Print the successful doubles, the failed inputs, and the sum of the successes.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 8,
            note: "This brings in printing, sorting, `sync` for waiting on workers, and the wait timer (`time`).",
            typescript: "In TypeScript, `Promise` and `Array.sort` are already available. A `Promise` is a value that arrives later.",
          },
          {
            from: 10,
            to: 14,
            note: "`Result` stores either the doubled number or the original input that failed.",
            typescript: "In TypeScript, each `Promise.allSettled` result holds either the finished value or the reason the job failed.",
          },
          {
            from: 16,
            to: 35,
            note: "A worker reads jobs until the pipe closes. It waits a little to stand in for real work, then sends either the doubled number or the failed input.",
            typescript: "In TypeScript, `process` starts the work and either returns the doubled number or throws the failed input. The rest of the program does not freeze while it waits.",
          },
          {
            from: 37,
            to: 45,
            note: "These pipes have no room for a waiting value, so a send waits until another task receives it. Go calls each pipe a `channel`. The loop starts two workers, and `WaitGroup` counts how many are still going.",
            typescript: "In TypeScript, `jobs.map(process)` starts every job.",
          },
          {
            from: 47,
            to: 58,
            note: "One task sends the batch, then closes the jobs pipe. Another task waits until both workers finish, then closes the results pipe.",
            typescript: "In TypeScript, `Promise.allSettled` waits until every job has finished, including failures, before the code continues.",
          },
          {
            from: 60,
            to: 78,
            note: "This reads every result, keeps successes and failures apart, sorts both lists, and adds the successes.",
            typescript: "In TypeScript, the loop separates successes and failures, `sort` orders them, and `reduce` adds the successes.",
          },
          {
            from: 80,
            to: 92,
            note: "This prints the successes, the failures, and the total. The order stays the same every time.",
            typescript: "In TypeScript, `console.log` prints the same three lines.",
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
            note: "This brings in separate paths of work, and `Duration` for the short wait. Rust calls each path a `thread`.",
            typescript: "In TypeScript, `Promise` and `setTimeout` are already available.",
          },
          {
            from: 4,
            to: 12,
            note: "`process` waits a little, then returns `Ok` with the doubled number, or `Err` with the original input when it is negative. `Result` means success or an error.",
            typescript: "In TypeScript, `process` finishes with the doubled number, or throws when the input is negative.",
          },
          {
            from: 14,
            to: 20,
            note: "`joined` turns a list of numbers into one line of text, so the printing code stays in one place.",
            typescript: "In TypeScript, `join` turns the numbers into that same line of text.",
          },
          {
            from: 22,
            to: 30,
            note: "This starts one separate path of work for each job and keeps a handle so `main` can wait for it later.",
            typescript: "In TypeScript, `jobs.map(process)` starts all the work.",
          },
          {
            from: 32,
            to: 44,
            note: "`join` waits for that path to finish. `unwrap` takes the value it returned. `Ok` stores the doubled number, and `Err` stores the failed input.",
            typescript: "In TypeScript, `Promise.allSettled` collects every success and every failure.",
          },
          {
            from: 46,
            to: 56,
            note: "This sorts both lists, adds the successes, and prints three lines in the same order every time.",
            typescript: "In TypeScript, `sort` orders the lists, `reduce` adds the successes, and `console.log` prints the same three lines.",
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
      "This handles one fixed batch of jobs, then stops. It is not a service that waits forever for new work. The exercise adds retries and a way to cancel, which need a different life for each job.",
  },
  differences: {
    go: {
      summary: "Go feeds a small team of workers from a channel, a pipe between tasks. A `WaitGroup` counts workers that are still going.",
      points: [
        "Two workers receive from one shared jobs channel. A channel is a pipe one task uses to send a value to another. These pipes have no spare room, so a send waits until someone receives. That keeps work from piling up with no limit.",
        "The sender goroutine closes `jobs` after every value is sent. A goroutine is a task that can run at the same time as other tasks. Workers then end their `range` loops.",
        "Another goroutine waits for every worker and then closes `results`. The main goroutine ranges over `results` until that close.",
        "Each result carries the value and the original input. You can report a failure without pulling numbers out of an error string.",
        "Sorting is its own step. The order tasks finish should not decide the order you print.",
      ],
    },
    rust: {
      summary: "Rust starts one thread per job and waits on every handle.",
      points: [
        "Each thread owns its copy of `n` and returns a `Result<i32, i32>`. A thread is a separate path of work. `Result` means success or an error.",
        "`join` returns how the thread ended. The inner `Result` tells a successful job from a failed job.",
        "Collecting every handle before you `join` keeps the jobs running at the same time.",
        "The helper `joined` keeps the printing loop in one place.",
        "For a large queue, one thread per job wastes resources. A team of workers with a size limit, or an async runner, is a better fit.",
      ],
    },
    caveat:
      "This program prints the same lines every time because it sorts after it collects. A real task processor needs a limit on how much runs at once, a way to cancel, retries, time limits, and job state that survives a restart. Those matter more than the number of goroutines or threads.",
  },
  takeaways: [
    "Use `allSettled`, channel results, or join handles so you can collect both successes and failures.",
    "Do not let the order workers finish decide what the user sees. Sort the results, or key them.",
    "Close job channels from the sender. Close result channels after every worker has finished.",
    "One failed job should leave the rest of the batch alone, unless the promise you made says otherwise.",
    "Starting as many goroutines or threads as you like is not a plan for a real queue.",
  ],
  exercise: {
    task: "Add retries for failed jobs. Try once more, then report a final failure if it fails again.",
    requirements: [
      "Keep the output the same every time.",
      "Record how many attempts each failed input used.",
      "In Go, put the retries in the worker result so they are easy to see.",
      "In Rust, return a richer error type, or include the attempt count in the result.",
      "Explain how canceling would work if the batch were larger.",
    ],
    hint: "Put the retry logic around the job function. Keep it out of the loop that collects results. Make the final result type clear: success, failed after retries, or cancelled.",
  },
  quiz: [
    {
      question: "Why does `Promise.allSettled` fit this batch better than `Promise.all`?",
      options: [
        "It runs calculating on several threads",
        "It reports every success and every failure, and does not reject the whole batch",
        "It sorts the results on its own",
      ],
      correctIndex: 1,
      explanation:
        "`allSettled` returns a result for every promise, including ones that fail. `Promise.all` would reject on the first failed job and drop the other results.",
    },
    {
      question: "Why does the Go program close the results channel after `wg.Wait()`?",
      options: [
        "To give the channel no spare room",
        "To say that no more worker results will arrive",
        "To reset the `WaitGroup`",
      ],
      correctIndex: 1,
      explanation:
        "The main loop ranges over results. That loop ends when the channel is closed. Closing is safe after every worker has finished. A channel is a pipe one task uses to send a value to another.",
    },
    {
      question: "Why sort the successful values?",
      options: [
        "Sorting makes the threads faster",
        "It removes duplicate jobs",
        "The order jobs finish is not the same every run",
      ],
      correctIndex: 2,
      explanation:
        "The scheduler may finish jobs in any order. Sorting makes the output stable, so tests and logs are easier to compare.",
    },
  ],
};
