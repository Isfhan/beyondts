import type { Lesson } from "./types";

export const restApis: Lesson = {
  slug: "rest-apis",
  number: 25,
  title: "REST APIs",
  description:
    "Answer two paths, set status numbers, and return JSON text in Node, Go, and Rust.",
  difficulty: "Intermediate",
  minutes: 16,
  moduleId: "backend-development",
  learn: [
    "How a path such as `/users/1` reaches a handler",
    "Why status numbers and `Content-Type` are part of the API",
    "Where each language converts values to JSON",
  ],
  typescript: {
    intro:
      "REST APIs give each thing a URL. You still match the method and path, choose a status, and send a body. `Content-Type` names the body format.",
    points: [
      "A URL names the thing. `GET /users/1` asks for one user. Return 404 if the user is missing, not an empty 200.",
      "`JSON.stringify` turns an object into JSON text. `JSON.parse` reads that text when it arrives.",
      "`Content-Type` tells the caller how to read the body. This API promises `application/json`.",
      "Frameworks add routing, validation, and middleware. A response still has a status, headers, and a body.",
    ],
  },
  comparison: {
    problem:
      "Serve two JSON paths. `GET /users/1` returns 200 and one user. `GET /users/99` returns 404 and a JSON error. Request both paths, print the results, and stop.",
    code: {
      typescript: {
        filename: "api.ts",
        code: `import {
  createServer,
} from "node:http";

type User = {
  id: number;
  name: string;
};

const users = new Map<number, User>([
  [1, { id: 1, name: "Ada" }],
]);

const server = createServer(
  (req, res) => {
    const id = Number(
      req.url?.split("/").pop(),
    );
    const user = users.get(id);

    if (
      req.method === "GET" &&
      req.url?.startsWith("/users/") &&
      user
    ) {
      res.writeHead(200, {
        "content-type":
          "application/json",
      });
      res.end(JSON.stringify(user));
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

  for (const path of [
    "/users/1",
    "/users/99",
  ]) {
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
        output: `GET /users/1 -> 200 {"id":1,"name":"Ada"}
GET /users/99 -> 404 {"error":"not found"}`,
      },
      go: {
        filename: "main.go",
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`package main` marks this file as a program you can run.",
            typescript: "TypeScript has no `package` line.",
          },
          {
            from: 3,
            to: 9,
            note: "The imports add JSON, printing, byte reading, network tools, and Go's built-in HTTP server.",
            typescript: "TypeScript imports `node:http`. Its `JSON` object is built in.",
          },
          {
            from: 11,
            to: 14,
            note: "`User` has fields for the response. The `json` tags set their JSON names. Only exported fields are converted.",
            typescript: "`type User` describes the same fields. `JSON.stringify` uses their names as written.",
          },
          {
            from: 16,
            to: 19,
            note: "`users` handles a request. It receives the response writer and request. The router calls it for `/users/`.",
            typescript: "The `createServer` callback receives `req` and `res` for the same jobs.",
          },
          {
            from: 20,
            to: 29,
            note: "A method other than `GET` gets status 405 and a JSON error. Go's standard server does not add this rule for you.",
            typescript: "This example returns 404 for other methods. A framework can add a 405 response.",
          },
          {
            from: 31,
            to: 37,
            note: "`/users/1` returns status 200 and a `User`. `writeJSON` converts the value to JSON text.",
            typescript: "The code looks up the user in a `Map`, then calls `JSON.stringify`.",
          },
          {
            from: 38,
            to: 47,
            note: "Other paths return 404 and the same error shape. A shared shape is easier for clients to read.",
            typescript: "Send `{ error: \"not found\" }` with status 404 through `res.end`.",
          },
          {
            from: 49,
            to: 53,
            note: "`writeJSON` keeps response code in one place. Its `any` parameter accepts the `User` or error map.",
            typescript: "A helper can accept `unknown` and call `JSON.stringify`. The value must still be safe to convert.",
          },
          {
            from: 54,
            to: 57,
            note: "`json.Marshal` converts the value to JSON bytes. It can fail, so the code checks the error.",
            typescript: "`JSON.stringify` throws on circular data. It does not return an error value.",
          },
          {
            from: 59,
            to: 62,
            note: "The helper sets `Content-Type` before the status. A header set after the body starts is too late.",
            typescript: "Put headers in the object passed to `writeHead`, before `res.end`.",
          },
          {
            from: 63,
            to: 65,
            note: "The helper writes the status and JSON bytes. The last `}` ends the function.",
            typescript: "Call `res.writeHead(status, headers)`, then `res.end(payload)`.",
          },
          {
            from: 67,
            to: 69,
            note: "`ServeMux` matches paths to handlers. Registering `/users/` sends paths under it to `users`.",
            typescript: "Check the `/users/` prefix in `req.url`, or use a framework router.",
          },
          {
            from: 71,
            to: 78,
            note: "`net.Listen` opens a local listener on a free port. The code checks the error. `defer` closes the listener.",
            typescript: "`server.listen(0)` asks for a free port. `server.close()` stops the server.",
          },
          {
            from: 80,
            to: 82,
            note: "`go` starts a task beside `main`. It serves requests while the demo sends its own requests.",
            typescript: "Node keeps handling connections while `fetch` waits.",
          },
          {
            from: 84,
            to: 90,
            note: "The code builds the base URL from the assigned port. The loop visits both test paths.",
            typescript: "Build the base URL from `server.address().port`, then loop over both paths.",
          },
          {
            from: 91,
            to: 100,
            note: "Each path gets a `GET` request. The code reads and closes the body, then checks both errors.",
            typescript: "Use `await fetch(...)`, then `await response.text()`. Node closes the body for you.",
          },
          {
            from: 102,
            to: 109,
            note: "The code prints each path, status, and body. When `main` returns, `defer` closes the listener and the process exits.",
            typescript: "`console.log` prints the path, status, and body inside the loop.",
          },
        ],
        code: `package main

import (
    "encoding/json"
    "fmt"
    "io"
    "net"
    "net/http"
)

type User struct {
    ID   int    \`json:"id"\`
    Name string \`json:"name"\`
}

func users(
    w http.ResponseWriter,
    r *http.Request,
) {
    if r.Method != http.MethodGet {
        writeJSON(
            w,
            http.StatusMethodNotAllowed,
            map[string]string{
                "error": "bad method",
            },
        )
        return
    }

    switch r.URL.Path {
    case "/users/1":
        writeJSON(
            w,
            http.StatusOK,
            User{ID: 1, Name: "Ada"},
        )
    default:
        writeJSON(
            w,
            http.StatusNotFound,
            map[string]string{
                "error": "not found",
            },
        )
    }
}

func writeJSON(
    w http.ResponseWriter,
    status int,
    value any,
) {
    payload, err := json.Marshal(value)
    if err != nil {
        panic(err)
    }

    w.Header().Set(
        "Content-Type",
        "application/json",
    )
    w.WriteHeader(status)
    w.Write(payload)
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("/users/", users)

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

    for _, path := range []string{
        "/users/1",
        "/users/99",
    } {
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
        output: `GET /users/1 -> 200 {"id":1,"name":"Ada"}
GET /users/99 -> 404 {"error":"not found"}`,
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
            to: 1,
            note: "`Infallible` is the handler's error type. It means the handler cannot fail.",
            typescript: "TypeScript has no success-or-error return type here. A function can throw, or a promise can reject.",
          },
          {
            from: 3,
            to: 12,
            note: "The imports add `hyper`, `tokio`, and `reqwest` for HTTP work. `serde_json` converts values to JSON text.",
            typescript: "TypeScript imports `node:http`. JSON support is built in.",
          },
          {
            from: 14,
            to: 17,
            note: "`json` builds a response from a status and a `String` body. The response owns that string.",
            typescript: "A helper can take a status and object, then call `JSON.stringify`.",
          },
          {
            from: 18,
            to: 28,
            note: "The builder sets the JSON content type, status, and body. `unwrap` stops only if these builder values are invalid.",
            typescript: "`res.writeHead` sets headers and status. `res.end` sends the body.",
          },
          {
            from: 30,
            to: 35,
            note: "`handle` is `async` and returns a `Result`. The signature names the response and error types, though the body never uses `?`.",
            typescript: "The handler is a function or `async` callback. Its signature has no checked success-or-error type.",
          },
          {
            from: 36,
            to: 54,
            note: "`/users/1` returns 200 with JSON from `serde_json`. Other paths return 404 JSON. `to_string` converts the JSON value to text.",
            typescript: "An `if` on `req.url`, a `Map` lookup, and `JSON.stringify` create the same bodies and statuses.",
          },
          {
            from: 56,
            to: 57,
            note: "`#[tokio::main]` starts `tokio` and runs `main`. Its `.await` pauses can wait for network work.",
            typescript: "Node can already wait on network work. You do not add a runtime.",
          },
          {
            from: 58,
            to: 67,
            note: "The code opens a listener on a free port and reads its address. `serve` starts as a separate task.",
            typescript: "`server.listen(0)` and `server.address()` give you the same base URL.",
          },
          {
            from: 68,
            to: 85,
            note: "The code builds the base URL, requests both paths, and prints each status and body.",
            typescript: "Loop with `fetch`, read `response.status` and `response.text()`, and log each result.",
          },
          {
            from: 87,
            to: 88,
            note: "`server.abort()` stops the server task. Then `main` returns, and its pending waits end.",
            typescript: "Call `server.close()`, or let the process exit after the requests finish.",
          },
          {
            from: 90,
            to: 108,
            note: "`serve` accepts connections in a loop and starts a task for each one. A framework usually manages this for you.",
            typescript: "`createServer` accepts connections, reuses them, and reads requests for you.",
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
use tokio::net::TcpListener;

fn json(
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
    let (status, body) =
        match req.uri().path() {
            "/users/1" => (
                StatusCode::OK,
                serde_json::json!({
                    "id": 1,
                    "name": "Ada",
                })
                .to_string(),
            ),
            _ => (
                StatusCode::NOT_FOUND,
                r#"{"error":"not found"}"#
                    .to_string(),
            ),
        };

    Ok(json(status, body))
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
    let paths = ["/users/1", "/users/99"];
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
        output: `GET /users/1 -> 200 {"id":1,"name":"Ada"}
GET /users/99 -> 404 {"error":"not found"}`,
      },
    },
    note:
      "The JSON shape matches. TypeScript uses `Map` and `JSON.stringify`. Go uses struct tags. Rust uses `serde_json`. Real APIs also validate input and check access.",
  },
  differences: {
    go: {
      summary: "Go uses `net/http` for paths and `encoding/json` for response bodies.",
      points: [
        "A tag such as `json:\"id\"` sets the JSON name. The field must be exported, or `encoding/json` skips it.",
        "`json.Marshal` returns `[]byte`. Writing it directly avoids the newline added by `json.Encoder.Encode`.",
        "Set `Content-Type` before `WriteHeader`. Status and headers must precede the body.",
        "`mux.HandleFunc(\"/users/\", users)` matches that path and its subpaths. The handler checks `r.URL.Path` for an exact match.",
        "Larger APIs can use Go 1.22 method patterns or a router.",
        "Error responses are easier to read when they share one JSON shape. This demo uses a map for the 404 body.",
      ],
    },
    rust: {
      summary: "Rust handles paths, status codes, and JSON conversion as separate typed steps.",
      points: [
        "`serde_json::json!` builds a JSON value. `to_string` converts it to text. `serde_json` handles escaping and structure.",
        "`match` on `req.uri().path()` picks the path. The `_` arm returns 404, so unknown paths always get a response.",
        "The builder sets `Content-Type`. `hyper`'s `Response` type holds the status, headers, and a typed body.",
        "The server accepts connections in a loop and starts a task for each. A real framework manages this life cycle.",
        "`serde` converts values to text. Frameworks such as `Axum` can read a request body directly into your types.",
        "`serde_json` is an added library, not part of Rust's standard library. List it in `Cargo.toml`. The Playground includes it for this demo.",
      ],
    },
    caveat:
      "This demo has no database, authentication, input checks, paging, or rate limits. Rust uses lower-level tools than `Axum`. Focus on paths, statuses, and JSON.",
  },
  takeaways: [
    "The URL names the thing, and the method names the action. `GET /users/1` promises 200 or 404.",
    "Use 200 for success and 201 for creation. Use 404 for a missing thing and 400 for bad input.",
    "Set `Content-Type: application/json` for JSON bodies. In Node and Go, set it before the body.",
    "Go uses `encoding/json` and field tags. Rust uses `serde_json`. TypeScript uses `JSON.stringify`.",
    "Paths, methods, statuses, and body shapes define this REST API. Frameworks add safety and simplify the code.",
  ],
  exercise: {
    task: "Add `POST /users`. Accept a JSON body with a name. Create user id 2 and return 201 with the new user as JSON.",
    requirements: [
      "Keep `GET /users/1` and the 404 behavior working.",
      "In Node and Go, return 400 for a missing or invalid JSON body.",
      "In Rust, read the body into a typed struct with `serde`.",
      "Set `Content-Type: application/json` on every response.",
      "Test the new POST and both GET paths with real requests.",
    ],
    hint: "Read and check the body first. Keep this separate from the user rules. In Rust, `serde_json::from_str` returns a `Result`. Return 400 if parsing fails.",
  },
  quiz: [
    {
      question: "Which status fits a user that does not exist?",
      options: ["200", "201", "404"],
      correctIndex: 2,
      explanation:
        "404 means the requested user was not found. An empty 200 would wrongly say the request succeeded.",
    },
    {
      question: "Why set `Content-Type: application/json`?",
      options: [
        "The server needs it before listening",
        "It tells the caller how to read the body",
        "It converts the body to JSON",
      ],
      correctIndex: 1,
      explanation:
        "The header names the body format. The server must still convert the value to JSON text.",
    },
    {
      question: "Which Rust tools usually send JSON from a web server?",
      options: [
        "`serde_json` for JSON, and `hyper` or `Axum` for HTTP",
        "`JSON.stringify` and a Node `http` server",
        "`encoding/json` and a `ServeMux`",
      ],
      correctIndex: 0,
      explanation:
        "Rust's standard library has no JSON or HTTP support. `serde` and `serde_json` handle data. `hyper` and `Axum` provide HTTP.",
    },
  ],
};
