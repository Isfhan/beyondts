import type { Lesson } from "./types";

export const restApiProject: Lesson = {
  slug: "rest-api",
  number: 32,
  title: "Build a REST API",
  description:
    "Build a read-only notes API with routing, JSON responses and a 404 path.",
  difficulty: "Advanced",
  minutes: 28,
  moduleId: "real-projects",
  learn: [
    "How routing and data loading fit together in a small API",
    "How to keep JSON response shapes consistent",
    "What a real service needs beyond a read-only demo",
  ],
  typescript: {
    intro:
      "This project combines the HTTP server from Lesson 24 with the JSON routing from Lesson 25. The API is read-only on purpose: you can focus on the request/response contract before adding writes, validation and persistence.",
    points: [
      "The notes array is the in-memory store. A production API would use a database or repository.",
      "A list route returns an array; a detail route returns one object or a 404 JSON error.",
      "Every response sets `Content-Type: application/json`.",
      "The demo requests its own server so routing, status codes and bodies are all exercised.",
    ],
  },
  comparison: {
    problem:
      "Serve three requests: list all notes, fetch note 2, and request a missing note 9. Return JSON for every response, with 200 for the two found routes and 404 for the missing one.",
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
            note: "Declares the executable package.",
            typescript: "No package declaration is required.",
          },
          {
            from: 3,
            to: 11,
            note: "Imports JSON, HTTP, networking, IO and string helpers for the API and its test client.",
            typescript: "Most of this comes from node:http, with JSON built in.",
          },
          {
            from: 13,
            to: 16,
            note: "The Note struct is the API resource. Struct tags set the JSON keys.",
            typescript: "A Note type describes the same JSON shape.",
          },
          {
            from: 18,
            to: 33,
            note: "writeJSON centralizes marshal, Content-Type and status. Every route uses the same response behavior.",
            typescript: "A response helper calls JSON.stringify and writeHead.",
          },
          {
            from: 35,
            to: 39,
            note: "The in-memory notes slice is the store. A production version would use a repository or database.",
            typescript: "The notes array plays the same role.",
          },
          {
            from: 41,
            to: 57,
            note: "The `/notes` route rejects non-GET requests and returns the full list as JSON.",
            typescript: "The TypeScript server checks the method and URL, then serializes the array.",
          },
          {
            from: 58,
            to: 94,
            note: "The `/notes/` subtree handler parses the id, finds a note, and returns 404 JSON when no note matches.",
            typescript: "The detail route finds by id and returns the same statuses.",
          },
          {
            from: 96,
            to: 108,
            note: "Open a real TCP listener on an ephemeral port and serve the mux on a goroutine.",
            typescript: "server.listen(0) and the event loop provide the same setup.",
          },
          {
            from: 109,
            to: 115,
            note: "Build the base URL and the three request paths to exercise success, detail and missing routes.",
            typescript: "The TypeScript client uses the same base URL and path list.",
          },
          {
            from: 117,
            to: 134,
            note: "Make each GET request, read and close the body, then print path, status and JSON.",
            typescript: "fetch, response.text and console.log perform the same checks.",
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
            note: "Imports the HTTP server, JSON macro and async client crates. None of the HTTP or JSON pieces are in Rust's standard library.",
            typescript: "node:http and JSON are built into the Node runtime.",
          },
          {
            from: 15,
            to: 29,
            note: "The send helper builds a JSON response with a status and Content-Type.",
            typescript: "The helper sets writeHead and calls res.end with a JSON string.",
          },
          {
            from: 31,
            to: 36,
            note: "The async handler returns a Result containing the response.",
            typescript: "The request callback receives req and res.",
          },
          {
            from: 37,
            to: 70,
            note: "Match the path: list notes, fetch note 2, or return the 404 JSON. serde_json builds the response bodies.",
            typescript: "An if/else router and JSON.stringify return the same responses.",
          },
          {
            from: 72,
            to: 79,
            note: "tokio's runtime drives async main. Bind an ephemeral listener and read its address.",
            typescript: "The Node event loop and server.address() provide the equivalent.",
          },
          {
            from: 81,
            to: 89,
            note: "Spawn the serving task and define the request paths to test.",
            typescript: "The server starts and the same paths are queued.",
          },
          {
            from: 91,
            to: 108,
            note: "Request each path with reqwest, read the status and body, print, then abort the demo server.",
            typescript: "fetch and response.text produce the same output.",
          },
          {
            from: 110,
            to: 128,
            note: "The server accepts connections in a loop and spawns a task per connection.",
            typescript: "createServer owns connection handling and request parsing.",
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
      "The API is read-only so the project can focus on routing and response shape. A real notes API would add POST, request validation, a database and authentication. Those are exercises and production concerns, not missing language features.",
  },
  differences: {
    go: {
      summary: "Go's mux and handlers make the API structure explicit.",
      points: [
        "`/notes` and `/notes/` are separate patterns; the trailing slash registers the subtree.",
        "The detail handler trims the path prefix and parses the id, returning JSON 404 on invalid input.",
        "`writeJSON` centralizes marshaling, Content-Type and status so every route behaves consistently.",
        "The notes slice is captured by the handlers. A production store would be injected instead of captured.",
        "The demo starts a real listener and requests it, so status and body are tested end to end.",
      ],
    },
    rust: {
      summary: "Rust uses a match router and typed HTTP response builders.",
      points: [
        "`match req.uri().path()` is the route table. A wildcard arm returns the 404 JSON.",
        "`serde_json::json!` builds arrays and objects, and to_string produces the response body.",
        "The `send` helper centralizes Content-Type and status, keeping handlers consistent.",
        "A production Rust API would likely use Axum extractors and a shared repository instead of hard-coded notes.",
        "The server loop and reqwest client make this a real HTTP round trip, not a mocked function call.",
      ],
    },
    caveat:
      "A read-only API is still an API, but it is not a complete service. Production needs writes, validation, auth, persistence, pagination, logging and graceful shutdown. The project deliberately stops at a clear read-only contract so the routing and JSON behavior can be verified.",
  },
  takeaways: [
    "Keep list and detail routes separate and give each a stable response shape.",
    "Use one JSON response helper so status and Content-Type cannot drift between routes.",
    "Return 404 with a JSON body for missing resources, not an empty response.",
    "A read-only API is a useful milestone before adding writes and persistence.",
    "Test routing with real requests; handler unit tests alone can miss the transport wiring.",
  ],
  exercise: {
    task: "Add POST /notes with a JSON body containing a title. Create a note with the next id and return 201.",
    requirements: [
      "Parse and validate the title; reject missing or empty titles with 400.",
      "Store the new note in memory.",
      "Return 201 and the created note as JSON.",
      "Make a real POST request and then fetch the new note with GET.",
      "In Rust, deserialize the request body into a typed struct.",
    ],
    hint: "Read and parse the body before routing the method. Validate before mutating the store. In Go, json.NewDecoder reads the body; in Rust, collect the hyper body and use serde_json::from_slice.",
  },
  quiz: [
    {
      question: "Which response shape is best for a missing note?",
      options: [
        "200 with an empty body",
        "404 with a JSON error object",
        "302 with a Location header",
      ],
      correctIndex: 1,
      explanation:
        "A missing resource is a 404. A JSON error body keeps the API consistent for clients that expect JSON.",
    },
    {
      question: "Why centralize JSON writing in a helper?",
      options: [
        "It makes every route async",
        "It keeps status, Content-Type and serialization consistent",
        "It removes the need for routing",
      ],
      correctIndex: 1,
      explanation:
        "A helper reduces drift between routes. Every response gets the same content type and error handling.",
    },
    {
      question: "What is the main limitation of this project?",
      options: [
        "It cannot use HTTP",
        "It is read-only and uses in-memory data",
        "It does not return JSON",
      ],
      correctIndex: 1,
      explanation:
        "The project demonstrates routing and response shapes. It has no writes, database, auth or production lifecycle.",
    },
  ],
};
