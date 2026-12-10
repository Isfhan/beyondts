import type { Lesson } from "./types";

export const databaseConnections: Lesson = {
  slug: "database-connections",
  number: 26,
  title: "Database connections",
  description:
    "Open a SQLite database, create a table, and read a row while keeping the value separate from the command.",
  difficulty: "Advanced",
  minutes: 18,
  moduleId: "backend-development",
  learn: [
    "How each language opens a database connection",
    "Why a query should keep values separate from the command text",
    "Where the database library ends and your program begins",
  ],
  typescript: {
    intro:
      "Node now includes SQLite in `node:sqlite`. The calls run straight through, close to the database, which makes them a clear example. A real service often uses PostgreSQL, a pool of connections you reuse, and a driver that can pause and continue when the database answers.",
    points: [
      "A connection is something you open. Close it when the work is done.",
      "A prepared statement is a database command with a blank you fill in later. That split keeps user text out of the command, so it cannot sneak in extra commands. People call that trick SQL injection. The driver can also remember how to run that same command.",
      "SQLite has no separate server on the network. The database lives in a file, or only in memory, so this example needs nothing else running.",
      "Node's built-in SQLite module is newer than most of Node. Check the Node version before you use it in a real service.",
    ],
  },
  comparison: {
    problem:
      "Open a SQLite database that lives only in memory, create a users table, insert Ada with a command that keeps the name separate from the SQL text, read the row, and print its id and name.",
    code: {
      typescript: {
        filename: "db.ts",
        code: `import {
  DatabaseSync,
} from "node:sqlite";

const db = new DatabaseSync(":memory:");

db.exec(\`
  create table users (
    id integer primary key,
    name text not null
  )
\`);

const insert = db.prepare(
  "insert into users (name) values (?)",
);
insert.run("Ada");

const query = db.prepare(
  "select id, name from users",
);
const row = query.get() as {
  id: number;
  name: string;
};

console.log(\`\${row.id} \${row.name}\`);
db.close();`,
        output: "1 Ada",
      },
      go: {
        filename: "main.go",
        goModules: ["modernc.org/sqlite@v1.39.1"],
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
            note: "These lines bring in Go's database tools, printing, and a SQLite driver written in Go. The blank name `_` registers the driver without using its names directly.",
            typescript: "In TypeScript, `node:sqlite` is built in, so no driver package is imported.",
          },
          {
            from: 10,
            to: 19,
            note: "This opens the sqlite driver on a database that lives only in memory. The error is checked. `defer` closes it when `main` returns. `SetMaxOpenConns(1)` keeps a single connection, so every query sees the same in-memory database.",
            typescript: "In TypeScript, one `DatabaseSync` connection is opened, and `db.close()` runs after the work.",
          },
          {
            from: 21,
            to: 23,
            note: "`Ping` opens a real connection and checks that the database can be reached.",
            typescript: "In TypeScript, `new DatabaseSync` opens the database directly.",
          },
          {
            from: 25,
            to: 32,
            note: "This runs the statement that creates the table, and the error is checked. The backtick string lets the SQL keep its line breaks.",
            typescript: "In TypeScript, `db.exec` runs the same statement that creates the table.",
          },
          {
            from: 34,
            to: 40,
            note: "Ada is inserted with a `?` placeholder, so the value stays separate from the SQL text.",
            typescript: "In TypeScript, `prepare(...).run('Ada')` passes the value into the `?` placeholder.",
          },
          {
            from: 42,
            to: 52,
            note: "One row is read. `Scan` follows the pointers in `&id` and `&name` and fills those variables, then they are printed. The earlier `defer` closes the connection when `main` ends.",
            typescript: "In TypeScript, `prepare(...).get()` returns the row. After you have checked it, `as` names its fields.",
          },
        ],
        code: `package main

import (
    "database/sql"
    "fmt"

    _ "modernc.org/sqlite"
)

func main() {
    db, err := sql.Open(
        "sqlite",
        ":memory:",
    )
    if err != nil {
        panic(err)
    }
    defer db.Close()
    db.SetMaxOpenConns(1)

    if err := db.Ping(); err != nil {
        panic(err)
    }

    if _, err := db.Exec(\`
        create table users (
            id integer primary key,
            name text not null
        )
    \`); err != nil {
        panic(err)
    }

    if _, err := db.Exec(
        "insert into users" +
            "(name) values(?)",
        "Ada",
    ); err != nil {
        panic(err)
    }

    var id int
    var name string
    err = db.QueryRow(
        "select id, name from users",
    ).Scan(&id, &name)
    if err != nil {
        panic(err)
    }

    fmt.Println(id, name)
}`,
        output: "1 Ada",
      },
      rust: {
        filename: "main.rs",
        rustCrates: ["rusqlite"],
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "This brings in the SQLite connection type from the `rusqlite` library.",
            typescript: "In TypeScript, `DatabaseSync` is imported from the built-in `node:sqlite` module.",
          },
          {
            from: 3,
            to: 5,
            note: "`open_in_memory` creates a database that lives only in this program, which is enough for the demo.",
            typescript: "In TypeScript, `new DatabaseSync(':memory:')` does the same thing.",
          },
          {
            from: 7,
            to: 13,
            note: "`execute_batch` runs the statement that creates the table. Each database call returns a success or an error. `unwrap` stops the program if it failed, which is fine for this demo.",
            typescript: "In TypeScript, `db.exec` runs the statement that creates the table.",
          },
          {
            from: 15,
            to: 22,
            note: "Ada is inserted through a list of parameters. `concat!` only joins the SQL text before the program runs. The name stays out of the SQL text.",
            typescript: "In TypeScript, a prepared statement passes Ada through the `?` placeholder.",
          },
          {
            from: 24,
            to: 35,
            note: "`query_row` reads one row. The small function there turns the columns into a whole number (`i64`) and a `String`. `unwrap` runs after that succeeds.",
            typescript: "In TypeScript, `query.get()` returns the row object, which is then given a type with `as`.",
          },
          {
            from: 37,
            to: 38,
            note: "The id and name are printed. When `main` ends, the connection is cleaned up, because `main` was the one keeping it.",
            typescript: "In TypeScript, the row fields are printed, and `db.close()` closes the connection.",
          },
        ],
        code: `use rusqlite::Connection;

fn main() {
    let db = Connection::open_in_memory()
        .unwrap();

    db.execute_batch(
        "create table users (
            id integer primary key,
            name text not null
        )",
    )
    .unwrap();

    db.execute(
        concat!(
            "insert into users(name) ",
            "values(?1)",
        ),
        ["Ada"],
    )
    .unwrap();

    let (id, name): (i64, String) = db
        .query_row(
            "select id, name from users",
            [],
            |row| {
                let id: i64 = row.get(0)?;
                let name: String =
                    row.get(1)?;
                Ok((id, name))
            },
        )
        .unwrap();

    println!("{id} {name}");
}`,
        output: "1 Ada",
      },
    },
    note:
      "SQLite is used so every example can run without a separate database server. A real app usually adds a pool of connections, a network driver, passwords from the environment, and time limits. The SQL and the idea of passing values separately carry over. The library calls do not.",
  },
  differences: {
    go: {
      summary: "Go splits the standard database tools from the driver that talks to one database.",
      points: [
        "`database/sql` is the shared way to talk to SQL databases. It still needs a driver to reach a real database.",
        "The blank import registers `modernc.org/sqlite`, a SQLite driver written in Go. The name you pass to `sql.Open` is `sqlite`.",
        "`sql.Open` does not always connect right away. `Ping` checks that the database can be reached.",
        "`SetMaxOpenConns(1)` keeps the in-memory database on one connection. Each extra in-memory connection would see its own database.",
        "`QueryRow` plus `Scan` copies columns into Go values. Placeholders such as `?` keep user values out of the SQL text.",
      ],
    },
    rust: {
      summary: "Rust's `rusqlite` library gives typed database calls that can fail.",
      points: [
        "`Connection::open_in_memory` creates a SQLite connection that lives only in this program. That is enough for demos and tests.",
        "`execute_batch` runs the statement that creates the table. `execute` inserts a row and takes the values in a list.",
        "`query_row` returns exactly one row. The small function turns columns into Rust values and returns a `Result`.",
        "Every database call returns a `Result`: success, or an error. This example calls `unwrap` to keep the demo short. Real code should pass the error upward.",
        "`rusqlite` is a library you add. A real service might use `sqlx`, `tokio-postgres`, or a library that maps tables to types. Those can wait for the database and reuse a pool of connections.",
      ],
    },
    caveat:
      "Node's built-in SQLite is a different set of calls from a Postgres client. Go's driver is a library you add. Rust's `rusqlite` runs each call straight through. This lesson is not a guide to laying out a real database. A set of connections you reuse, groups of commands that succeed or fail together, changes to the table layout, retries, time limits, and passwords are separate concerns for a real service.",
  },
  takeaways: [
    "Use a query that keeps values in placeholders. Do not paste untrusted text into the SQL command.",
    "Close the database connection, or hand it back, in every language.",
    "Go splits `database/sql` from the driver. Node and Rust pick a driver or a built-in module.",
    "SQLite in memory is a good fit for tests and examples. It does not replace a plan for a real database.",
    "Database errors are a normal part of the flow. In a real service, return them with extra context. Do not stop the whole process with `panic`.",
  ],
  exercise: {
    task: "Add a second user, then select from both users with a query that filters by name and keeps that name separate from the SQL text.",
    requirements: [
      "Insert Grace, and query for her through a placeholder.",
      "Print the matching user's id and name.",
      "Keep the connection limited to this work, and close it.",
      "In at least one language, attach extra context to errors. Do not stop the program with `panic`.",
      "Explain why a prepared statement is safer than gluing strings together. A prepared statement is a command with a blank you fill in later.",
    ],
    hint: "Write the SQL without values first, then add placeholders. In Go the placeholder is `?`. `rusqlite` also supports `?1`. Keep the bound value separate from the SQL text.",
  },
  quiz: [
    {
      question: "Why use a query with placeholders instead of dropping values into the SQL string?",
      options: [
        "It makes the SQL shorter",
        "It keeps data separate from the command shape and blocks hidden extra commands in user text",
        "It removes the need for a database connection",
      ],
      correctIndex: 1,
      explanation:
        "Placeholders are sent as values. They are not read as SQL commands. That is the main defense against SQL injection, the trick of hiding extra commands inside user text. Drivers can also reuse the plan for that command.",
    },
    {
      question: "What does Go's `database/sql` package give you when no driver is loaded?",
      options: [
        "A complete PostgreSQL database",
        "The shared SQL calls. A driver is still required",
        "A database engine stored in a file",
      ],
      correctIndex: 1,
      explanation:
        "`database/sql` defines the shared calls and how a pool of connections behaves. A driver such as `modernc.org/sqlite` does the real connecting.",
    },
    {
      question: "Why set Go's max open connections to one for a SQLite demo that lives in memory?",
      options: [
        "To make queries faster",
        "So every step uses the same in-memory database",
        "Because SQLite cannot use prepared statements otherwise",
      ],
      correctIndex: 1,
      explanation:
        "Each SQLite connection that lives in memory is its own database. Keeping the pool at one connection keeps this demo on one database.",
    },
  ],
};
