import type { Lesson } from "./types";

export const goroutinesAndChannels: Lesson = {
  slug: "goroutines-and-channels",
  number: 28,
  title: "Go goroutines and channels",
  description:
    "Build a small team of workers in Go, and see why Go sends values through pipes instead of sharing a lock.",
  difficulty: "Advanced",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "How tasks and pipes form a small team of workers in Go",
    "Why closing a pipe ends a `range` loop",
    "How Go's model differs from promises and from separate paths of work",
  ],
  typescript: {
    intro:
      "In TypeScript, `Promise.all` makes a set of independent promises feel like a team of workers. The event loop, the loop that keeps Node running, overlaps the waits. Heavy calculating still runs on one path of work. A thread is a separate path of work, and this example does not create one.",
    points: [
      "Turning each job into an async function starts every promise right away. Async means the function can start work and continue when it finishes, without freezing the program.",
      "`Promise.all` keeps the results in the same order as the jobs, even if a later job finishes first.",
      "There is no pipe here, and no named worker. A channel is a pipe one task uses to send a value to another. The event loop lines up the promises instead.",
      "If one promise is rejected, `Promise.all` rejects. A real queue also needs a limit on how much work runs at once, and a plan for trying again.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 3,
            note: "This brings in the tool that prints the final total.",
            typescript: "In TypeScript, `console.log` is already available.",
          },
          {
            from: 5,
            to: 12,
            note: "A worker reads numbers from the jobs pipe until that pipe is closed. Go calls this pipe a `channel`. It sends each square into the results pipe. `<-chan` means this worker can only receive. `chan<-` means it can only send.",
            typescript: "In TypeScript, `square` starts the work and finishes later. `Promise.all` waits for every job. A `Promise` is a value that arrives later.",
          },
          {
            from: 14,
            to: 20,
            note: "Each pipe can hold five numbers. The loop starts three tasks that can run at the same time. Go calls each task a `goroutine`. All three read from the same jobs pipe.",
            typescript: "In TypeScript, `jobs.map(square)` starts every job. They share one path of work, and the program switches among them while they wait.",
          },
          {
            from: 22,
            to: 26,
            note: "This sends the five numbers, then closes the jobs pipe. Closing tells every worker that nothing else is coming.",
            typescript: "In TypeScript, the jobs are already started when the program waits for them.",
          },
          {
            from: 28,
            to: 34,
            note: "This reads exactly five results and adds them. The total stays the same no matter which worker finishes first.",
            typescript: "In TypeScript, `Promise.all` keeps the results in the same order as the jobs. `reduce` adds them up.",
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
            note: "This brings in tools for a separate path of work that can run at the same time. Rust calls that path a `thread`.",
            typescript: "In TypeScript, `Promise` is already available. A `Promise` is a value that arrives later.",
          },
          {
            from: 3,
            to: 5,
            note: "The jobs list is small, so later code can copy pieces of it. `handles` stores a join handle for each worker: a way to wait for that worker and get its answer.",
            typescript: "In TypeScript, `jobs.map` turns each number into a `Promise`.",
          },
          {
            from: 7,
            to: 9,
            note: "Each piece of the list is copied into its own list. The worker keeps that copy, so it can still run after this part of `main` finishes.",
            typescript: "In TypeScript, the jobs stay in one shared list. There is one path of work, so nothing has to take the numbers away.",
          },
          {
            from: 10,
            to: 18,
            note: "`thread::spawn` starts one separate path of work for each piece. That path squares its numbers, adds them, and the handle brings that sum back.",
            typescript: "In TypeScript, `Promise.all` waits for every job on one path of work. The waits can overlap on that same path.",
          },
          {
            from: 20,
            to: 25,
            note: "This waits for every path to finish and adds those sums. The total does not change if one path finishes before another.",
            typescript: "In TypeScript, `reduce` adds the finished values into the total.",
          },
          {
            from: 27,
            to: 28,
            note: "This prints the total, then `main` ends.",
            typescript: "In TypeScript, `console.log` prints the same total.",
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
      "The Go version is a small team of workers. Three tasks read jobs from one pipe and send results to another. TypeScript schedules promises. Rust splits the work across separate paths and waits for them. They print the same total in different ways.",
  },
  differences: {
    go: {
      summary: "A channel, a pipe between tasks, is the queue. A goroutine, a task that can run at the same time as other tasks, is the worker.",
      points: [
        "`make(chan int, 5)` creates a channel with room for five numbers. A channel is a pipe one task uses to send a value to another. A send waits only when that room is full.",
        "The `range jobs` loop receives values until the pipe is closed. Closing the jobs pipe tells every worker to finish.",
        "Only the sender should close a channel. Closing from the receiver, or closing twice, stops the program with `panic`.",
        "The results pipe is read exactly five times. Sending more results than the pipe can hold would make a worker wait.",
        "Go can still share memory. A channel is a way to send values. It does not, by itself, stop two tasks from changing the same data at once.",
      ],
    },
    rust: {
      summary: "Rust gives each thread ownership rules. A thread is a separate path of work. There is no built-in scheduler like Go's.",
      points: [
        "`thread::spawn` needs a function that can live for the whole program. Rust marks that `'static`. Each worker receives a `Vec` it owns, its own copy of the numbers.",
        "`join` waits for a thread and returns a `Result`. A `panic` in the worker becomes an error from `join`.",
        "The chunks create three workers with no channel queue. The split is fixed before they start.",
        "Rust also has pipes in `std::sync::mpsc`. You cannot copy the receiving end to share one job queue unless you add more locking.",
        "A real Rust service often uses Tokio tasks for waiting, such as the network, and `rayon` or scoped threads for heavy calculating.",
      ],
    },
    caveat:
      "These examples compute tiny values, so the setup cost is most of the work. Running tasks at the same time does not guarantee a faster program. A team of workers also needs a way to cancel, queues with a size limit, and a way to pass errors on, before it belongs in a real service.",
  },
  takeaways: [
    "A Go team of workers is usually a jobs channel, a results channel, and a fixed number of goroutines. A goroutine is a task that can run at the same time as other tasks.",
    "Close the jobs channel from the sender when no more work will be sent.",
    "Read from a channel when the tasks need to meet up. A channel with room still needs you to think about how much it can hold.",
    "Rust's standard threads fit heavy calculating and clear ownership. Async tasks fit a lot of waiting, such as network calls.",
    "`Promise.all` in TypeScript overlaps waits. It does not run calculating on several cores.",
  ],
  exercise: {
    task: "Extend the team of workers so each job carries a name, and workers return the uppercase name with its length.",
    requirements: [
      "Use a struct or an object with a name and a number.",
      "In Go, send job and result structs through channels.",
      "In Rust, choose threads that own their chunks, or a channel queue. Explain the tradeoff.",
      "Keep the final output sorted by name, so the order workers finish cannot change it.",
      "Add a failing job, and decide how the pool should report the error.",
    ],
    hint: "Work that overlaps should not decide the order you print. Collect the results and sort them at the end. For the failing job, decide whether one error stops the whole batch, or whether the other jobs continue.",
  },
  quiz: [
    {
      question: "What ends a `for n := range jobs` loop in Go?",
      options: [
        "The goroutine returns on its own",
        "The jobs channel is closed",
        "A job contains the value zero",
      ],
      correctIndex: 1,
      explanation:
        "A `range` over a channel receives until the channel is closed and empty. A channel is a pipe one task uses to send a value to another. Closing says no more values will be sent.",
    },
    {
      question: "Why does the Rust example copy chunks into `Vec` values the worker owns?",
      options: [
        "To make the numbers impossible to change",
        "Because the function you give a thread normally needs data it owns for the thread's whole life",
        "Because `Vec` is the only type that is safe on a thread",
      ],
      correctIndex: 1,
      explanation:
        "A thread you start may keep running after the function that started it has returned. If the thread only looked at those numbers, they might already be gone. Giving the thread its own copy removes that risk. A thread is a separate path of work. Scoped threads are another way to look at the original numbers safely.",
    },
    {
      question: "What does TypeScript's `Promise.all` give you here?",
      options: [
        "Calculating that runs on several cores",
        "Waiting for promises together on the event loop",
        "A built-in team of workers that slows down when the queue is full",
      ],
      correctIndex: 1,
      explanation:
        "`Promise.all` waits for every promise and keeps the result order. JavaScript that calculates still runs on the main path unless you add workers.",
    },
  ],
};
