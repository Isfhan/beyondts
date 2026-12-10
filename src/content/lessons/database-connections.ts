import type { Lesson } from "./types";

export const databaseConnections: Lesson = {
  slug: "database-connections",
  number: 26,
  title: "Database connections",
  description:
    "Open a SQLite database, create a table, and read one row. Keep the inserted value separate from the SQL command.",
  difficulty: "Advanced",
  minutes: 18,
  moduleId: "backend-development",
  learn: [
    "How each language opens a database connection",
    "Why query values should stay separate from SQL commands",
    "What the database library does and what your code does",
  ],
  typescript: {
    intro:
      "Node includes SQLite in `node:sqlite`. Calls run straight through. Real services often use PostgreSQL, reusable connections, and an async driver.",
    points: [
      "Open a connection before you use the database. Close it when you finish.",
      "A prepared statement keeps values separate from SQL commands. This helps stop SQL injection. The driver can also reuse the command plan.",
      "SQLite needs no separate network server. It stores the database in a file or in memory, so this example needs no other service.",
      "Node's built-in SQLite module is new. Check your Node version before using it in a real service.",
    ],
  },
  comparison: {
    problem:
      "Open an in-memory SQLite database and create `users`. Insert Ada with a placeholder. Read her row and print its `id` and `name`.",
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
            note: "Marks this file as a runnable Go program.",
            typescript: "TypeScript needs no `package` line.",
          },
          {
            from: 3,
            to: 8,
            note: "Imports Go's SQL tools, printing, and a SQLite driver. The blank name `_` loads the driver without using its names.",
            typescript: "TypeScript uses built-in `node:sqlite`, so it imports no SQLite driver.",
          },
          {
            from: 10,
            to: 19,
            note: "Opens an in-memory SQLite database and checks the error. `defer` closes it after `main`. `SetMaxOpenConns(1)` keeps one connection for every query.",
            typescript: "TypeScript opens one `DatabaseSync` connection. It calls `db.close()` after the work.",
          },
          {
            from: 21,
            to: 23,
            note: "`Ping` opens a connection and checks that SQLite answers.",
            typescript: "TypeScript opens the database with `new DatabaseSync`.",
          },
          {
            from: 25,
            to: 32,
            note: "Creates the table and checks the error. The backtick string keeps the SQL line breaks.",
            typescript: "TypeScript runs the same table creation with `db.exec`.",
          },
          {
            from: 34,
            to: 40,
            note: "Inserts Ada through a `?` placeholder. Her name stays separate from the SQL text.",
            typescript: "TypeScript passes Ada to the `?` placeholder with `prepare(...).run('Ada')`.",
          },
          {
            from: 42,
            to: 52,
            note: "Reads one row. `Scan` fills `id` and `name` through `&id` and `&name`. The code prints them, then `defer` closes the connection.",
            typescript: "TypeScript gets the row with `prepare(...).get()`, then names its fields with `as`.",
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
            note: "Imports `rusqlite`'s SQLite connection type.",
            typescript: "TypeScript imports `DatabaseSync` from built-in `node:sqlite`.",
          },
          {
            from: 3,
            to: 5,
            note: "`open_in_memory` creates a database that exists only while this program runs.",
            typescript: "TypeScript does the same with `new DatabaseSync(':memory:')`.",
          },
          {
            from: 7,
            to: 13,
            note: "Creates the table with `execute_batch`. Each call returns success or an error. `unwrap` stops the demo if a call fails.",
            typescript: "TypeScript creates the table with `db.exec`.",
          },
          {
            from: 15,
            to: 22,
            note: "Inserts Ada through a parameter list. `concat!` joins only the SQL text before runtime, so her name stays out of that text.",
            typescript: "TypeScript passes Ada through the prepared statement's `?` placeholder.",
          },
          {
            from: 24,
            to: 35,
            note: "`query_row` reads one row. Its closure converts the columns to `i64` and `String`. Then `unwrap` handles any error.",
            typescript: "TypeScript returns the row object with `query.get()`, then names its fields with `as`.",
          },
          {
            from: 37,
            to: 38,
            note: "Prints the `id` and `name`. The connection closes when `main` drops its `db` value.",
            typescript: "TypeScript prints the row fields and closes the connection with `db.close()`.",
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
      "SQLite needs no separate server. Real apps add connection pools, network drivers, passwords, and time limits. SQL ideas carry over, but library calls differ.",
  },
  differences: {
    go: {
      summary: "Go keeps standard SQL tools separate from the database driver.",
      points: [
        "`database/sql` provides shared SQL calls. You still need a driver for a real database.",
        "The blank import loads `modernc.org/sqlite`. Pass `sqlite` as the driver name to `sql.Open`.",
        "`sql.Open` may not connect right away. `Ping` checks that the database answers.",
        "`SetMaxOpenConns(1)` keeps one connection. A second in-memory connection would have its own database.",
        "`QueryRow` and `Scan` copy columns into Go variables. Placeholders like `?` keep values out of the SQL text.",
      ],
    },
    rust: {
      summary: "Rust's `rusqlite` gives typed database calls that can fail.",
      points: [
        "`Connection::open_in_memory` opens a SQLite database that lasts for this program. It works for demos and tests.",
        "`execute_batch` creates the table. `execute` inserts Ada and takes her name in a parameter list.",
        "`query_row` expects exactly one row. Its closure turns columns into Rust values and returns a `Result`.",
        "Every call returns a `Result` for success or an error. The demo uses `unwrap`. Real code should pass errors to its caller.",
        "`rusqlite` is an extra library. Real services may use `sqlx`, `tokio-postgres`, or a table mapper. These can wait and reuse connections.",
      ],
    },
    caveat:
      "These calls are not a full database design. Real services still need pooling, transactions, migrations, retries, timeouts, and passwords.",
  },
  takeaways: [
    "Keep values in query placeholders. Never paste untrusted text into a SQL command.",
    "Close each database connection, or return it to the pool.",
    "Go splits `database/sql` from the driver. Node and Rust use a built-in module or an extra library.",
    "In-memory SQLite works well for tests and demos. It does not replace a real database plan.",
    "Database errors are normal. Add context and return them in real services. Do not end the process with `panic`.",
  ],
  exercise: {
    task: "Add a second user. Query the users by name with a placeholder, and keep the name separate from the SQL text.",
    requirements: [
      "Insert Grace, then find her with a placeholder.",
      "Print the matching user's `id` and `name`.",
      "Use one connection for this work, then close it.",
      "In at least one language, add context to errors. Do not use `panic`.",
      "Explain why a prepared statement is safer than joining strings. It keeps values separate from the SQL command.",
    ],
    hint: "Write the SQL with placeholders first. Go uses `?`, and `rusqlite` also supports `?1`. Pass each value separately.",
  },
  quiz: [
    {
      question: "Why use placeholders instead of putting values into the SQL string?",
      options: [
        "It makes the SQL shorter",
        "It keeps data separate and blocks extra SQL commands in user text",
        "It removes the need for a database connection",
      ],
      correctIndex: 1,
      explanation:
        "Placeholders send values as data, not SQL commands. This helps stop SQL injection. Drivers can also reuse the command plan.",
    },
    {
      question: "What does Go's `database/sql` provide when no driver is loaded?",
      options: [
        "A complete PostgreSQL database",
        "Shared SQL calls, but you still need a driver",
        "A database engine stored in a file",
      ],
      correctIndex: 1,
      explanation:
        "`database/sql` defines shared calls and connection pool behavior. A driver like `modernc.org/sqlite` makes the real connection.",
    },
    {
      question: "Why limit this in-memory SQLite demo to one open connection?",
      options: [
        "To make queries faster",
        "So every step uses the same in-memory database",
        "Because SQLite cannot use placeholders otherwise",
      ],
      correctIndex: 1,
      explanation:
        "Each in-memory SQLite connection has its own database. One connection keeps this demo on the same database.",
    },
  ],
};
