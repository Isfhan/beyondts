import type { Lesson } from "./types";

export const restApiProject: Lesson = {
  slug: "rest-api",
  number: 32,
  title: "Build a REST API",
  description:
    "Build a notes web API that only reads data, with paths, JSON answers, and a path for a missing note.",
  difficulty: "Advanced",
  minutes: 28,
  moduleId: "real-projects",
  learn: [
    "How path matching and loading data fit together in a small web API",
    "How to keep JSON answer shapes the same on every path",
    "What a real service needs beyond a demo that only reads",
  ],
  typescript: {
    intro:
      "This project joins the web server from Lesson 24 with the JSON paths from Lesson 25. JSON is a text format for data. The API only reads on purpose. You can focus on what each request returns before you add writes, checks, and saving.",
    points: [
      "The `notes` array is the list kept in memory. A real API would use a database, or a small module that loads notes for you.",
      "The list path returns an array. The one-note path returns one object, or a 404 JSON error when the note is missing. Status 404 means not found.",
      "Every response sets `Content-Type: application/json`. That header says the body is JSON text.",
      "The demo calls its own server, so the paths, status numbers, and bodies are all tried for real.",
    ],
  },
  comparison: {
    problem:
      "Answer three requests: list all notes, fetch note 2, and request a missing note 9. Return JSON for every response. JSON is a text format for data. Use status 200 for the two found paths and status 404 for the missing one. Status 200 means found. Status 404 means not found.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 11,
            note: "This brings in JSON, HTTP, network listening, reading response bodies, and string tools. The program uses them to serve the API and to call it.",
            typescript: "In TypeScript, most of this comes from `node:http`. `JSON.stringify` is already available.",
          },
          {
            from: 13,
            to: 16,
            note: "`Note` is one saved note. The labels like `json:\"id\"` set the names used in the JSON text.",
            typescript: "In TypeScript, the `Note` type describes the same JSON shape: a number `id` and a text `title`.",
          },
          {
            from: 18,
            to: 33,
            note: "`writeJSON` turns a value into JSON text, sets the content type, and sets the status code. Every path uses this same helper.",
            typescript: "In TypeScript, `JSON.stringify` builds the text and `res.writeHead` sets the status and content type.",
          },
          {
            from: 35,
            to: 39,
            note: "`notes` is the list kept while this program runs. A real service would load notes from a database.",
            typescript: "In TypeScript, the `notes` array is that same list.",
          },
          {
            from: 41,
            to: 57,
            note: "The `/notes` path refuses anything that is not a GET, and otherwise sends the whole list as JSON.",
            typescript: "In TypeScript, the server checks the method and the URL, then turns the array into JSON.",
          },
          {
            from: 58,
            to: 94,
            note: "Paths under `/notes/` read the id from the URL, find that note, and send a 404 JSON error when nothing matches.",
            typescript: "In TypeScript, the `/notes/2` check finds the note with id 2. Any other path gets the 404 JSON.",
          },
          {
            from: 96,
            to: 108,
            note: "This opens a real network listener on a free port. `go` serves the router on a task that can run at the same time as the rest of `main`.",
            typescript: "In TypeScript, `server.listen(0)` asks for a free port. The program keeps accepting requests while the rest of the code runs.",
          },
          {
            from: 109,
            to: 115,
            note: "This builds the server's address and the three paths: the list, note 2, and a missing note.",
            typescript: "In TypeScript, the client uses the same address and the same three paths.",
          },
          {
            from: 117,
            to: 134,
            note: "Each loop asks for one path, reads the body, closes it, and prints the path, status, and JSON.",
            typescript: "In TypeScript, `fetch` asks for the path, `response.text` reads the body, and `console.log` prints the same line.",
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
            note: "These lines bring in the HTTP server, the `json!` helper, and the client that makes requests. HTTP and JSON come from extra packages.",
            typescript: "In TypeScript, `node:http` and `JSON` are already part of Node.",
          },
          {
            from: 15,
            to: 29,
            note: "`send` builds a response with a status code, a JSON content type, and the body text.",
            typescript: "In TypeScript, `res.writeHead` sets the status and content type, and `res.end` sends the JSON text.",
          },
          {
            from: 31,
            to: 36,
            note: "`handle` can pause and continue when work finishes. It returns a `Result`: success with the response, or an error.",
            typescript: "In TypeScript, the function passed to `createServer` receives the request (`req`) and the response (`res`).",
          },
          {
            from: 37,
            to: 70,
            note: "`match` picks a path: the notes list, note 2, or a 404 JSON error. `json!` builds those bodies.",
            typescript: "In TypeScript, `if` checks pick the same responses, and `JSON.stringify` builds the body text.",
          },
          {
            from: 72,
            to: 79,
            note: "`#[tokio::main]` runs `main` so it can pause and continue. The listener takes a free port, and these lines read that address.",
            typescript: "In TypeScript, the program already keeps running while work waits. `server.listen(0)` picks a free port, and `server.address()` reads it.",
          },
          {
            from: 81,
            to: 89,
            note: "`tokio::spawn` starts the server on a task that can run at the same time. `paths` lists the three requests to try.",
            typescript: "In TypeScript, the server is already listening, and the same three paths are listed.",
          },
          {
            from: 91,
            to: 108,
            note: "Each loop asks `reqwest` for one path, reads the status and body, and prints them. `abort` then stops the demo server.",
            typescript: "In TypeScript, `fetch` asks for the path and `response.text()` reads the body. `console.log` prints the same line.",
          },
          {
            from: 110,
            to: 128,
            note: "The server accepts connections in a loop. Each connection runs on its own task that can go at the same time as the others.",
            typescript: "In TypeScript, `createServer` accepts connections and reads each request for you.",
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
      "This API only reads notes, so the example can stay focused on paths and response shape. A real notes API would also create notes, check the input, use a database, and check who is calling. Those are next steps, not missing language features.",
  },
  differences: {
    go: {
      summary: "Go's path matcher and handlers make the shape of the API easy to see.",
      points: [
        "`/notes` and `/notes/` are separate patterns. The slash at the end registers that path and the paths under it.",
        "The one-note handler strips the path prefix and reads the id. Bad input gets a JSON 404. JSON is a text format for data. Status 404 means not found.",
        "`writeJSON` keeps the turn-into-text step, `Content-Type`, and the status in one place, so every path behaves the same way.",
        "The handlers use the notes list from the function around them. A real store would be passed in.",
        "The demo starts a real listener and calls it, so the status and the body are tested from request to response.",
      ],
    },
    rust: {
      summary: "Rust uses a `match` for paths, and a typed builder for the web response.",
      points: [
        "`match req.uri().path()` is the list of paths. The `_` arm returns the 404 JSON.",
        "`serde_json::json!` builds arrays and objects. `to_string` turns them into the response body.",
        "The `send` helper keeps `Content-Type` and the status in one place, so handlers stay consistent.",
        "A real Rust API would likely use Axum helpers that pull values out of the request, and a shared store, instead of notes written into the code.",
        "The server loop and the reqwest client make this a real request and a real response. It is not a pretend function call.",
      ],
    },
    caveat:
      "An API that only reads is still an API. It is not a complete service. A real service needs writes, checks, a way to know who is calling, saving, paging, logs, and a clean shutdown. This project stops at a clear read-only promise so the paths and the JSON behavior can be checked.",
  },
  takeaways: [
    "Keep the list path and the one-note path separate. Give each a response shape that stays the same.",
    "Use one helper to write JSON, so the status and `Content-Type` stay the same on every path.",
    "Return 404 with a JSON body when the thing is missing. Do not send an empty response.",
    "An API that only reads is a useful step before you add writes and saving.",
    "Test paths with real requests. A test of the handler function alone can miss how the server is wired up.",
  ],
  exercise: {
    task: "Add POST /notes with a JSON body that contains a title. Create a note with the next id and return status 201.",
    requirements: [
      "Read and check the title. Reject a missing or empty title with status 400.",
      "Store the new note in memory.",
      "Return status 201 and the created note as JSON.",
      "Send a real POST request, then fetch the new note with GET.",
      "In Rust, read the request body into a typed struct.",
    ],
    hint: "Read and parse the body before you match the method. Check the title before you change the stored list. In Go, `json.NewDecoder` reads the body. In Rust, collect the hyper body and use `serde_json::from_slice`.",
  },
  quiz: [
    {
      question: "Which response fits a note that is not there?",
      options: [
        "200 with an empty body",
        "404 with a JSON error object",
        "302 with a `Location` header",
      ],
      correctIndex: 1,
      explanation:
        "A missing note is status 404, which means not found. A JSON error body, JSON being a text format for data, keeps the API consistent for callers that expect JSON.",
    },
    {
      question: "Why put the JSON writing in one helper?",
      options: [
        "It makes every path async",
        "It keeps the status, `Content-Type`, and the text conversion the same",
        "It removes the need to match paths",
      ],
      correctIndex: 1,
      explanation:
        "A helper keeps paths from drifting apart. Every response gets the same content type and the same error handling.",
    },
    {
      question: "What is the main limit of this project?",
      options: [
        "It cannot use HTTP, the rules for web requests",
        "It only reads, and the notes live in memory",
        "It does not return JSON",
      ],
      correctIndex: 1,
      explanation:
        "The project shows path matching and response shapes. It has no writes, no database, no check of who is calling, and no full service life cycle.",
    },
  ],
};
