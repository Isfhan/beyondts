import type { Lesson } from "./types";

export const databaseConnections: Lesson = {
  slug: "database-connections",
  number: 26,
  title: "Database connections",
  description:
    "Connect to SQLite, create a table and read a parameterized query in all three languages.",
  difficulty: "Advanced",
  minutes: 18,
  moduleId: "backend-development",
  learn: [
    "How each language opens a database connection",
    "Why parameterized queries matter",
    "Where the driver ends and your application begins",
  ],
  typescript: {
    intro:
      "Node now ships an SQLite API in `node:sqlite`. It is synchronous and close to the database, which makes it a useful teaching example. A production service often uses PostgreSQL with a connection pool and an async driver instead.",
    points: [
      "A connection is a resource. Close it when the work is done.",
      "Prepared statements separate SQL text from values, which prevents SQL injection and allows the driver to cache the query plan.",
      "SQLite has no network server. The database lives in a file or in memory, which makes the example self-contained.",
      "Node's built-in SQLite module is newer than the rest of the Node API surface. Check the runtime version before using it in production.",
    ],
  },
  comparison: {
    problem:
      "Open an in-memory SQLite database, create a users table, insert Ada with a parameterized statement, read the row and print its id and name.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 8,
            note: "Imports database/sql and the pure-Go SQLite driver. The blank import registers the driver without using its symbols directly.",
            typescript: "`node:sqlite` is built in, so no driver package is imported.",
          },
          {
            from: 10,
            to: 19,
            note: "Open the sqlite driver on an in-memory database, check the error, defer Close and pin the pool to one connection so every query sees the same in-memory database.",
            typescript: "Open one DatabaseSync connection and close it after the work.",
          },
          {
            from: 21,
            to: 23,
            note: "Ping forces a real connection and verifies the database is reachable.",
            typescript: "The Node SQLite constructor opens the database directly.",
          },
          {
            from: 25,
            to: 32,
            note: "Execute the table creation statement and check the error. The backtick string keeps the SQL readable.",
            typescript: "`db.exec` runs the same DDL.",
          },
          {
            from: 34,
            to: 40,
            note: "Insert Ada with a placeholder, keeping the value separate from the SQL text.",
            typescript: "`prepare(...).run('Ada')` binds the value.",
          },
          {
            from: 42,
            to: 52,
            note: "Query one row and Scan its columns into Go variables, then print. The deferred Close releases the connection.",
            typescript: "`prepare(...).get()` returns the row; cast it after validation.",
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
            note: "Imports the SQLite connection type from the rusqlite crate.",
            typescript: "DatabaseSync is imported from the built-in node:sqlite module.",
          },
          {
            from: 3,
            to: 5,
            note: "`open_in_memory` creates a self-contained database for the demo.",
            typescript: "`new DatabaseSync(':memory:')` does the same.",
          },
          {
            from: 7,
            to: 13,
            note: "`execute_batch` runs the DDL. Every database call returns a Result, which is unwrapped for the demo.",
            typescript: "`db.exec` runs the schema.",
          },
          {
            from: 15,
            to: 22,
            note: "Insert Ada with a parameter array. `concat!` just joins the SQL text at compile time; the name is not interpolated into SQL.",
            typescript: "A prepared statement binds Ada with the `?` placeholder.",
          },
          {
            from: 24,
            to: 35,
            note: "`query_row` reads one row and the closure converts columns into an i64 and String. The Result is unwrapped after a successful run.",
            typescript: "`query.get()` returns the row object, which is then typed.",
          },
          {
            from: 37,
            to: 38,
            note: "Print the id and name and let the connection drop at the end of main.",
            typescript: "Print the row fields and call `db.close()`.",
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
      "SQLite is used so every example can run without an external server. Production connections usually add a pool, a network driver, credentials from environment variables and timeouts. The SQL and parameter binding concepts transfer; the driver APIs do not.",
  },
  differences: {
    go: {
      summary: "Go separates the standard database API from the driver.",
      points: [
        "`database/sql` is the standard interface for SQL databases; it needs a driver to talk to a real engine.",
        "The blank import registers modernc.org/sqlite, a pure-Go SQLite driver. The driver name passed to `sql.Open` is `sqlite`.",
        "`sql.Open` does not necessarily connect. `Ping` checks that the database is reachable.",
        "`SetMaxOpenConns(1)` keeps the in-memory database on one connection. Multiple in-memory connections would each see a different database.",
        "`QueryRow` plus `Scan` binds columns into Go values. Parameter placeholders keep user values out of the SQL text.",
      ],
    },
    rust: {
      summary: "Rust's rusqlite crate gives typed, fallible database calls.",
      points: [
        "`Connection::open_in_memory` creates a self-contained SQLite connection for demos and tests.",
        "`execute_batch` is for DDL; `execute` inserts using a parameter array.",
        "`query_row` returns exactly one row. The closure maps columns into Rust values and returns a Result.",
        "Every database operation returns a Result. This example unwraps for brevity; production code should propagate errors.",
        "rusqlite is an ecosystem crate. Real services might use sqlx, tokio-postgres or an ORM, with async support and pooling.",
      ],
    },
    caveat:
      "Node's built-in SQLite is not the same API as a Postgres client, Go's driver is external, and Rust's rusqlite is synchronous. Do not treat this lesson as a database-topology guide. Connection pooling, transactions, migrations, retries, timeouts and credentials are separate production concerns.",
  },
  takeaways: [
    "Use parameterized queries. Never concatenate untrusted values into SQL.",
    "Close or return database connections in every language.",
    "Go separates `database/sql` from the concrete driver; Node and Rust choose a driver or built-in module.",
    "In-memory SQLite is great for tests and examples, not a substitute for production database planning.",
    "Database errors are normal control flow. Return them with context instead of panicking in a real service.",
  ],
  exercise: {
    task: "Add a second user, then select both users with a parameterized query that filters by name.",
    requirements: [
      "Insert Grace and query for her by parameter.",
      "Print the matching user's id and name.",
      "Keep the connection scoped and closed.",
      "Wrap errors with context instead of panicking in at least one language.",
      "Explain why a prepared statement is safer than string concatenation.",
    ],
    hint: "Write the SQL without values first, then add placeholders. In Go the placeholder is ?; rusqlite also supports ?1. Keep the binding value separate from the SQL text.",
  },
  quiz: [
    {
      question: "Why use a parameterized query instead of string interpolation?",
      options: [
        "It makes the SQL shorter",
        "It separates data from query structure and prevents SQL injection",
        "It removes the need for a database connection",
      ],
      correctIndex: 1,
      explanation:
        "Parameters are sent as values, not parsed as SQL. That is the core defense against injection and also lets drivers reuse query plans.",
    },
    {
      question: "What does Go's `database/sql` package provide without a driver?",
      options: [
        "A complete PostgreSQL implementation",
        "The common SQL API; a driver is still required",
        "A file-based database engine",
      ],
      correctIndex: 1,
      explanation:
        "database/sql defines the interface and pool behavior. A concrete driver such as modernc.org/sqlite implements the connection.",
    },
    {
      question: "Why set Go's max open connections to one for an in-memory SQLite demo?",
      options: [
        "To make queries faster",
        "So every operation uses the same in-memory database",
        "Because SQLite cannot use prepared statements otherwise",
      ],
      correctIndex: 1,
      explanation:
        "Each SQLite in-memory connection is a separate database. Constraining the pool to one connection keeps the demo consistent.",
    },
  ],
};
