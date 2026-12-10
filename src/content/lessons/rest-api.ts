import type { Lesson } from "./types";

export const restApiProject: Lesson = {
  slug: "rest-api",
  number: 32,
  title: "Build a REST API",
  description:
    "Build a read-only notes API with URL paths, JSON responses, and a missing-note response.",
  difficulty: "Advanced",
  minutes: 28,
  moduleId: "real-projects",
  learn: [
    "How URL paths and data loading work in a small API",
    "How to keep JSON response shapes consistent",
    "What a real service needs beyond this read-only demo",
  ],
  typescript: {
    intro:
      "This project combines Lessons 24 and 25: a web server and JSON paths. JSON is text for data. The API only reads, so you can focus on responses.",
    points: [
      "The `notes` array keeps data in memory. A real API would use a database or a module that loads notes.",
      "The list path returns an array. The one-note path returns an object or a JSON 404 error. Status 404 means not found.",
      "Every response sets `Content-Type: application/json`. This header says the body is JSON text.",
      "The demo calls its own server, so it tests real paths, statuses, and response bodies.",
    ],
  },
  comparison: {
    problem:
      "Request all notes, note 2, and missing note 9. Return JSON every time. Use status 200 for found notes and 404 for the missing note.",
    code: {
      typescript: {
        filename: "api.ts",
        code: `import {
  createServer,
} from "node:http";

type Note = {
  id: number;
  title: string;
};

const notes: Note[] = [
  { id: 1, title: "First" },
  { id: 2, title: "Second" },
];

const server = createServer(
  (req, res) => {
    if (
      req.method === "GET" &&
      req.url === "/notes"
    ) {
      res.writeHead(200, {
        "content-type":
          "application/json",
      });
      res.end(JSON.stringify(notes));
      return;
    }

    if (
      req.method === "GET" &&
      req.url === "/notes/2"
    ) {
      const note = notes.find(
        (n) => n.id === 2,
      )!;
      res.writeHead(200, {
        "content-type":
          "application/json",
      });
      res.end(JSON.stringify(note));
      return;
    }

    res.writeHead(404, {
      "content-type":
        "application/json",
    });
    res.end(
      JSON.stringify({
        error: "not found",
      }),
    );
  },
);

server.listen(0, "127.0.0.1");
server.on("listening", async () => {
  const address = server.address();
  if (
    !address ||
    typeof address === "string"
  ) {
    throw new Error("missing address");
  }

  const base =
    \`http://127.0.0.1:\${address.port}\`;
  const paths = [
    "/notes",
    "/notes/2",
    "/notes/9",
  ];

  for (const path of paths) {
    const response =
      await fetch(\`\${base}\${path}\`);
    const body = await response.text();
    console.log(
      \`GET \${path} ->\`,
      response.status,
      body,
    );
  }

  server.close();
});`,
        output: `GET /notes -> 200 [{"id":1,"title":"First"},{"id":2,"title":"Second"}]
GET /notes/2 -> 200 {"id":2,"title":"Second"}
GET /notes/9 -> 404 {"error":"not found"}`,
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
            to: 11,
            note: "Imports JSON, HTTP, networking, response reading, and string tools. The code uses them to serve and call the API.",
            typescript: "TypeScript gets most tools from `node:http`. `JSON.stringify` is built in.",
          },
          {
            from: 13,
            to: 16,
            note: "`Note` describes one note. Tags like `json:\"id\"` set the JSON field names.",
            typescript: "TypeScript's `Note` type describes the same fields: numeric `id` and text `title`.",
          },
          {
            from: 18,
            to: 33,
            note: "`writeJSON` converts a value to JSON and sets the content type and status. Every path uses it.",
            typescript: "TypeScript uses `JSON.stringify` for the body and `res.writeHead` for status and content type.",
          },
          {
            from: 35,
            to: 39,
            note: "`notes` holds the list while the program runs. A real service would load it from a database.",
            typescript: "TypeScript's `notes` array holds the same list.",
          },
          {
            from: 41,
            to: 57,
            note: "The `/notes` path rejects non-GET requests. Otherwise, it returns the full list as JSON.",
            typescript: "TypeScript checks the method and URL, then converts the array to JSON.",
          },
          {
            from: 58,
            to: 94,
            note: "Paths under `/notes/` read the id, find the note, or return a JSON 404 error.",
            typescript: "TypeScript checks `/notes/2` directly. Other paths get the JSON 404 response.",
          },
          {
            from: 96,
            to: 108,
            note: "Opens a real listener on a free port. `go` runs the server while `main` sends test requests.",
            typescript: "TypeScript's `server.listen(0)` picks a free port. The server keeps accepting requests as other code runs.",
          },
          {
            from: 109,
            to: 115,
            note: "Builds the server address and three paths: all notes, note 2, and missing note 9.",
            typescript: "TypeScript uses the same address and three paths.",
          },
          {
            from: 117,
            to: 134,
            note: "Each iteration requests a path and reads its body. It closes the body, then prints the path, status, and JSON.",
            typescript: "TypeScript uses `fetch` and `response.text()`, then prints the same line with `console.log`.",
          },
        ],
        code: `package main

import (
    "encoding/json"
    "fmt"
    "io"
    "net"
    "net/http"
    "strconv"
    "strings"
)

type Note struct {
    ID    int    \`json:"id"\`
    Title string \`json:"title"\`
}

func writeJSON(
    w http.ResponseWriter,
    status int,
    value any,
) {
    data, err := json.Marshal(value)
    if err != nil {
        panic(err)
    }
    w.Header().Set(
        "Content-Type",
        "application/json",
    )
    w.WriteHeader(status)
    w.Write(data)
}

func main() {
    notes := []Note{
        {ID: 1, Title: "First"},
        {ID: 2, Title: "Second"},
    }

    mux := http.NewServeMux()
    mux.HandleFunc("/notes", func(
        w http.ResponseWriter,
        r *http.Request,
    ) {
        if r.Method != http.MethodGet {
            writeJSON(
                w,
                405,
                map[string]string{
                    "error": "bad method",
                },
            )
            return
        }
        writeJSON(w, http.StatusOK, notes)
    })
    mux.HandleFunc("/notes/", func(
        w http.ResponseWriter,
        r *http.Request,
    ) {
        raw := strings.TrimPrefix(
            r.URL.Path,
            "/notes/",
        )
        id, err := strconv.Atoi(raw)
        if err != nil {
            writeJSON(
                w,
                http.StatusNotFound,
                map[string]string{
                    "error": "not found",
                },
            )
            return
        }
        for _, note := range notes {
            if note.ID == id {
                writeJSON(
                    w,
                    http.StatusOK,
                    note,
                )
                return
            }
        }
        writeJSON(
            w,
            http.StatusNotFound,
            map[string]string{
                "error": "not found",
            },
        )
    })

    listener, err := net.Listen(
        "tcp",
        "127.0.0.1:0",
    )
    if err != nil {
        panic(err)
    }
    defer listener.Close()

    go func() {
        http.Serve(listener, mux)
    }()

    base := "http://" +
        listener.Addr().String()
    paths := []string{
        "/notes",
        "/notes/2",
        "/notes/9",
    }

    for _, path := range paths {
        res, err := http.Get(base + path)
        if err != nil {
            panic(err)
        }
        body, err := io.ReadAll(res.Body)
        res.Body.Close()
        if err != nil {
            panic(err)
        }
        fmt.Printf(
            "GET %s -> %d %s\\n",
            path,
            res.StatusCode,
            body,
        )
    }
}`,
        output: `GET /notes -> 200 [{"id":1,"title":"First"},{"id":2,"title":"Second"}]
GET /notes/2 -> 200 {"id":2,"title":"Second"}
GET /notes/9 -> 404 {"error":"not found"}`,
      },
      rust: {
        filename: "main.rs",
        rustCrates: [
          "bytes",
          "http-body-util",
          "hyper",
          "hyper-util",
          "reqwest",
          "serde_json",
          "tokio",
        ],
        lineNotes: [
          {
            from: 1,
            to: 13,
            note: "Imports the HTTP server, `json!`, and the HTTP client. HTTP and JSON come from extra Rust crates.",
            typescript: "TypeScript gets HTTP from `node:http` and JSON from built-in `JSON`.",
          },
          {
            from: 15,
            to: 29,
            note: "`send` builds a response with a status, JSON content type, and body text.",
            typescript: "TypeScript uses `res.writeHead` for status and content type, then `res.end` for the body.",
          },
          {
            from: 31,
            to: 36,
            note: "`handle` can pause and resume. It returns a `Result` containing a response or an error.",
            typescript: "TypeScript's `createServer` callback receives `req` and `res`.",
          },
          {
            from: 37,
            to: 70,
            note: "`match` chooses the notes list, note 2, or a JSON 404 response. `json!` builds each body.",
            typescript: "TypeScript uses `if` checks for the same paths and `JSON.stringify` for the bodies.",
          },
          {
            from: 72,
            to: 79,
            note: "`#[tokio::main]` starts the async runtime. The listener picks a free port, and the code reads its address.",
            typescript: "TypeScript already runs while work waits. `server.listen(0)` picks a port, and `server.address()` reads it.",
          },
          {
            from: 81,
            to: 89,
            note: "`tokio::spawn` starts the server task. `paths` lists the three test requests.",
            typescript: "TypeScript already has a listening server and the same three paths.",
          },
          {
            from: 91,
            to: 108,
            note: "Each iteration requests a path with `reqwest`, reads its status and body, and prints them. Then `abort` stops the server.",
            typescript: "TypeScript uses `fetch` and `response.text()`, then prints the same line.",
          },
          {
            from: 110,
            to: 128,
            note: "The server accepts connections in a loop. Each connection gets its own concurrent task.",
            typescript: "TypeScript's `createServer` accepts connections and reads requests for you.",
          },
        ],
        code: `use std::convert::Infallible;

use bytes::Bytes;
use http_body_util::Full;
use hyper::body::Incoming;
use hyper::server::conn::http1;
use hyper::service::service_fn;
use hyper::{
    Request, Response, StatusCode,
};
use hyper_util::rt::TokioIo;
use serde_json::json;
use tokio::net::TcpListener;

fn send(
    status: StatusCode,
    body: String,
) -> Response<Full<Bytes>> {
    Response::builder()
        .status(status)
        .header(
            "content-type",
            "application/json",
        )
        .body(
            Full::new(Bytes::from(body)),
        )
        .unwrap()
}

async fn handle(
    req: Request<Incoming>,
) -> Result<
    Response<Full<Bytes>>,
    Infallible,
> {
    let response =
        match req.uri().path() {
        "/notes" => send(
            StatusCode::OK,
            json!([
                {
                    "id": 1,
                    "title": "First",
                },
                {
                    "id": 2,
                    "title": "Second",
                },
            ])
            .to_string(),
        ),
        "/notes/2" => send(
            StatusCode::OK,
            json!({
                "id": 2,
                "title": "Second",
            })
            .to_string(),
        ),
        _ => send(
            StatusCode::NOT_FOUND,
            json!({
                "error": "not found",
            })
            .to_string(),
        ),
    };
    Ok(response)
}

#[tokio::main]
async fn main() {
    let listener =
        TcpListener::bind("127.0.0.1:0")
            .await
            .unwrap();
    let addr =
        listener.local_addr().unwrap();

    let server =
        tokio::spawn(serve(listener));

    let base = format!("http://{addr}");
    let paths = [
        "/notes",
        "/notes/2",
        "/notes/9",
    ];

    for path in paths {
        let url = format!("{base}{path}");
        let res = reqwest::get(url)
            .await
            .unwrap();
        let status =
            res.status().as_u16();
        let body =
            res.text().await.unwrap();
        println!(
            "GET {path} -> {} {}",
            status,
            body
        );
    }

    server.abort();
}

async fn serve(listener: TcpListener) {
    loop {
        let (stream, _) =
            listener
                .accept()
                .await
                .unwrap();
        let io = TokioIo::new(stream);
        tokio::spawn(async move {
            http1::Builder::new()
                .serve_connection(
                    io,
                    service_fn(handle),
                )
                .await
                .unwrap();
        });
    }
}`,
        output: `GET /notes -> 200 [{"id":1,"title":"First"},{"id":2,"title":"Second"}]
GET /notes/2 -> 200 {"id":2,"title":"Second"}
GET /notes/9 -> 404 {"error":"not found"}`,
      },
    },
    note:
      "This API only reads notes, so it focuses on paths and response shapes. A real API also needs writes, input checks, a database, and caller checks.",
  },
  differences: {
    go: {
      summary: "Go's path matcher and handlers make the API structure clear.",
      points: [
        "`/notes` and `/notes/` are separate patterns. The trailing slash also matches paths below `/notes/`.",
        "The one-note handler removes the prefix and reads the id. Bad input gets a JSON 404 response, meaning not found.",
        "`writeJSON` keeps JSON conversion, `Content-Type`, and status in one place. Every path behaves the same way.",
        "The handlers use the surrounding `notes` list. A real service would pass in a store.",
        "The demo starts a real server and calls it. This tests the full request and response.",
      ],
    },
    rust: {
      summary: "Rust uses `match` for paths and a typed builder for responses.",
      points: [
        "`match req.uri().path()` lists the paths. The `_` branch returns the JSON 404 response.",
        "`serde_json::json!` builds arrays and objects. `to_string` creates the response body.",
        "The `send` helper keeps `Content-Type` and status consistent across handlers.",
        "A real Rust API would likely use Axum to read request values. It would also use a shared store instead of hardcoded notes.",
        "The server loop and reqwest client perform a real request and response. They do not call a function directly.",
      ],
    },
    caveat:
      "A read-only API is not a complete service. Real services also need writes, validation, storage, authentication, paging, logs, and clean shutdown.",
  },
  takeaways: [
    "Keep list and one-note paths separate. Give each a stable response shape.",
    "Use one JSON helper so status and `Content-Type` stay consistent.",
    "Return 404 with a JSON body for missing data. Do not send an empty response.",
    "A read-only API is a useful first step before adding writes and storage.",
    "Test paths with real requests. Handler-only tests can miss server setup problems.",
  ],
  exercise: {
    task: "Add `POST /notes` with a JSON title. Create the next note and return status 201.",
    requirements: [
      "Validate the title. Return status 400 if it is missing or empty.",
      "Store the new note in memory.",
      "Return status 201 and the new note as JSON.",
      "Send a real POST request, then fetch the new note with GET.",
      "In Rust, read the request body into a typed struct.",
    ],
    hint: "Parse the body before matching the method. Validate before changing the list. Go uses `json.NewDecoder`; Rust uses the hyper body with `serde_json::from_slice`.",
  },
  quiz: [
    {
      question: "Which response fits a missing note?",
      options: [
        "200 with an empty body",
        "404 with a JSON error object",
        "302 with a `Location` header",
      ],
      correctIndex: 1,
      explanation:
        "A missing note returns status 404, meaning not found. A JSON error body keeps responses consistent for clients that expect JSON.",
    },
    {
      question: "Why use one helper to write JSON?",
      options: [
        "It makes every path async",
        "It keeps status, `Content-Type`, and JSON conversion consistent",
        "It removes the need to match paths",
      ],
      correctIndex: 1,
      explanation:
        "One helper prevents paths from behaving differently. Every response gets the same content type and error handling.",
    },
    {
      question: "What is the main limit of this project?",
      options: [
        "It cannot use HTTP",
        "It only reads, and notes stay in memory",
        "It does not return JSON",
      ],
      correctIndex: 1,
      explanation:
        "The project covers paths and response shapes. It has no writes, database, caller checks, or full service lifecycle.",
    },
  ],
};
