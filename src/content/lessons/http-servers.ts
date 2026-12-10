import type { Lesson } from "./types";

export const httpServers: Lesson = {
  slug: "http-servers",
  number: 24,
  title: "HTTP servers",
  description:
    "Start a server, answer one path, and return a status in Node, Go, and Rust.",
  difficulty: "Intermediate",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "How a web server turns a request into a response",
    "Why Node and Go include HTTP but Rust needs libraries",
    "How to test one path on a free local port",
  ],
  typescript: {
    intro:
      "Node's built-in `http` module gives you the request, response, status, headers, and body. Headers are labels sent with the response.",
    points: [
      "`createServer` takes a function that receives `req` and `res`. These are the request and response.",
      "`res.writeHead` sets the status and headers. `res.end` sends the body and ends the response.",
      "Port `0` asks the system for a free port. A port number chooses which program gets the connection.",
      "Node includes HTTP. `Express` and `Fastify` add routing and middleware. Middleware handles web requests.",
      "The demo uses Node's built-in `fetch` to call its own server. This needs Node 18 or newer.",
    ],
  },
  comparison: {
    problem:
      "Start a local server on a free port. Answer `GET /health` with 200 and `ok`. Send a real request, print the result, and stop. Status 200 means success.",
    code: {
      typescript: {
        filename: "server.ts",
        code: `import {
  createServer,
} from "node:http";

const server = createServer(
  (req, res) => {
    if (
      req.method === "GET" &&
      req.url === "/health"
    ) {
      res.writeHead(200, {
        "content-type": "text/plain",
      });
      res.end("ok");
      return;
    }

    res.writeHead(404, {
      "content-type": "text/plain",
    });
    res.end("not found");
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
  const response =
    await fetch(\`\${base}/health\`);
  const body = await response.text();

  console.log(
    "GET /health ->",
    response.status,
    body,
  );
  server.close();
});`,
        output: "GET /health -> 200 ok",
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
            to: 8,
            note: "The imports add printing, byte reading, network tools, and Go's built-in HTTP server. Go rejects unused imports.",
            typescript: "TypeScript imports its web server from `node:http`.",
          },
          {
            from: 10,
            to: 13,
            note: "`health` handles a request. It receives the response writer first and the request second. The server calls it for `/health`.",
            typescript: "The function passed to `createServer` receives `req` and `res`, the request and response.",
          },
          {
            from: 14,
            to: 21,
            note: "A method other than `GET` gets status 405. `http.Error` writes that status and an error message.",
            typescript: "This example checks `req.method` too. Other methods get 404 here, while Go uses 405.",
          },
          {
            from: 23,
            to: 29,
            note: "The handler sets the content type and status 200. `fmt.Fprint` writes `ok` to the response body.",
            typescript: "`res.writeHead` sets the status and headers. `res.end` writes the body.",
          },
          {
            from: 31,
            to: 33,
            note: "`NewServeMux` matches paths to handlers. `HandleFunc` registers `/health`.",
            typescript: "This example checks `req.url` directly. A framework can add a router.",
          },
          {
            from: 35,
            to: 42,
            note: "`net.Listen` opens a local listener. Port `0` asks for a free port. The code checks the error, and `defer` closes the listener.",
            typescript: "`server.listen(0)` asks for a free port. `server.close()` stops the server later.",
          },
          {
            from: 44,
            to: 46,
            note: "`go` starts a task that runs beside `main`. It serves requests while `main` sends the client request.",
            typescript: "Node runs the server while `fetch` waits. You do not start a second task.",
          },
          {
            from: 48,
            to: 50,
            note: "The code builds the URL from the port that the system assigned.",
            typescript: "Read `server.address()` and build the same URL.",
          },
          {
            from: 52,
            to: 56,
            note: "`http.Get` sends a real `GET` request. It returns an error if the request fails. `defer` closes the response body.",
            typescript: "`fetch` returns a promise. A network failure rejects it. `await response.text()` reads the body.",
          },
          {
            from: 58,
            to: 61,
            note: "`io.ReadAll` reads the response body. The code checks for a read error before printing.",
            typescript: "`await response.text()` reads the body.",
          },
          {
            from: 63,
            to: 68,
            note: "The code prints the status and body. When `main` returns, `defer` closes the listener and the process exits.",
            typescript: "`console.log` prints both values. Node exits after `server.close()` and after other work finishes.",
          },
        ],
        code: `package main

import (
    "fmt"
    "io"
    "net"
    "net/http"
)

func health(
    w http.ResponseWriter,
    r *http.Request,
) {
    if r.Method != http.MethodGet {
        http.Error(
            w,
            "method not allowed",
            http.StatusMethodNotAllowed,
        )
        return
    }

    w.Header().Set(
        "Content-Type",
        "text/plain",
    )
    w.WriteHeader(http.StatusOK)
    fmt.Fprint(w, "ok")
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("/health", health)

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

    url := "http://" +
        listener.Addr().String() +
        "/health"

    res, err := http.Get(url)
    if err != nil {
        panic(err)
    }
    defer res.Body.Close()

    body, err := io.ReadAll(res.Body)
    if err != nil {
        panic(err)
    }

    fmt.Printf(
        "GET /health -> %d %s\\n",
        res.StatusCode,
        body,
    )
}`,
        output: "GET /health -> 200 ok",
      },
      rust: {
        filename: "main.rs",
        rustCrates: [
          "bytes",
          "http-body-util",
          "hyper",
          "hyper-util",
          "reqwest",
          "tokio",
        ],
        lineNotes: [
          {
            from: 1,
            to: 1,
            note: "`Infallible` marks an error type that can never occur. The handler's return type shows this.",
            typescript: "A TypeScript return type does not list possible errors. A call can still fail later.",
          },
          {
            from: 3,
            to: 12,
            note: "The imports add `hyper` for HTTP, `tokio` for network waits, and `reqwest` for the client. These are libraries you add.",
            typescript: "`node:http` comes with Node. Rust does not include HTTP, so add these libraries in `Cargo.toml`.",
          },
          {
            from: 14,
            to: 17,
            note: "`respond` builds an HTTP response from a status and text. Its return type names the response body type.",
            typescript: "A helper can return a `Response`. Without a return type, TypeScript infers it from the value.",
          },
          {
            from: 18,
            to: 28,
            note: "The builder sets the status, content type, and body. `unwrap` stops the program if the builder rejects these values.",
            typescript: "`res.writeHead` sets the status and headers. `res.end` writes the body.",
          },
          {
            from: 30,
            to: 35,
            note: "`handle` is `async`, so it can wait on network work. It returns a `Result`. Here the error type is `Infallible`.",
            typescript: "A `createServer` callback can be `async`. It receives `req` and `res` and returns no `Result`.",
          },
          {
            from: 36,
            to: 47,
            note: "`/health` returns 200 with `ok`. Other paths return 404. Each `return` exits the handler early.",
            typescript: "An `if` on `req.url` does the same job. Each branch returns after writing the response.",
          },
          {
            from: 49,
            to: 50,
            note: "`#[tokio::main]` starts `tokio` and runs `main`. This lets the program wait on network work.",
            typescript: "Node can already wait on network work. You do not need an extra runtime.",
          },
          {
            from: 51,
            to: 56,
            note: "The code binds a listener to a free local port. `.await` waits while the bind is pending. Then it reads the assigned address.",
            typescript: "`server.listen(0)` asks for a free port. `server.address()` gives you that port.",
          },
          {
            from: 58,
            to: 72,
            note: "`tokio::spawn` starts a task beside `main`. `move` gives it the listener. It accepts one connection and serves it with `hyper`.",
            typescript: "`createServer` accepts connections and reads requests for you. You do not write this loop.",
          },
          {
            from: 74,
            to: 79,
            note: "`reqwest` sends a real request. The code reads the status number and response text.",
            typescript: "Use `fetch(url)`, then `response.status` and `response.text()`.",
          },
          {
            from: 81,
            to: 85,
            note: "The code prints the result and aborts the server task. Then `tokio` shuts down. The last `}` ends `main`.",
            typescript: "Print the result and call `server.close()` to stop accepting requests.",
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

fn respond(
    status: StatusCode,
    text: &'static str,
) -> Response<Full<Bytes>> {
    Response::builder()
        .status(status)
        .header(
            "content-type",
            "text/plain",
        )
        .body(
            Full::new(Bytes::from(text)),
        )
        .unwrap()
}

async fn handle(
    req: Request<Incoming>,
) -> Result<
    Response<Full<Bytes>>,
    Infallible,
> {
    if req.uri().path() == "/health" {
        return Ok(respond(
            StatusCode::OK,
            "ok",
        ));
    }

    Ok(respond(
        StatusCode::NOT_FOUND,
        "not found",
    ))
}

#[tokio::main]
async fn main() {
    let listener =
        TcpListener::bind("127.0.0.1:0")
            .await
            .unwrap();
    let addr =
        listener.local_addr().unwrap();

    let server = tokio::spawn(async move {
        let (stream, _) =
            listener
                .accept()
                .await
                .unwrap();
        let io = TokioIo::new(stream);
        http1::Builder::new()
            .serve_connection(
                io,
                service_fn(handle),
            )
            .await
            .unwrap();
    });

    let url =
        format!("http://{addr}/health");
    let res =
        reqwest::get(url).await.unwrap();
    let status = res.status().as_u16();
    let body = res.text().await.unwrap();

    println!(
        "GET /health -> {status} {body}"
    );
    server.abort();
}`,
        output: "GET /health -> 200 ok",
      },
    },
    note:
      "These demos answer one request and stop. Real servers keep running. Node and Go include HTTP. Rust adds HTTP libraries. All three use the same web rules.",
  },
  differences: {
    go: {
      summary: "Go includes an HTTP server you can use in a real service.",
      points: [
        "`http.NewServeMux` matches paths to handlers. A handler receives the response writer and the request.",
        "`net.Listen` opens a listener. Port `0` lets the system choose a free port.",
        "`http.Serve` serves real requests on a goroutine. A goroutine can run beside other tasks, such as the client request in `main`.",
        "Set headers before `WriteHeader`. Headers and status must be sent before the body.",
        "A small service needs no framework. Middleware usually wraps another `http.Handler`.",
      ],
    },
    rust: {
      summary: "Rust does not include HTTP in its standard library. You add HTTP libraries.",
      points: [
        "`hyper` supports HTTP/1.1 and HTTP/2. `tokio` runs async work and opens the TCP listener. `reqwest` sends the demo request.",
        "`service_fn` turns an async function into a hyper service. It receives a `Request<Incoming>` and returns a `Response<Full<Bytes>>`.",
        "The response type includes its body type. `Full<Bytes>` stores a small body in memory.",
        "`#[tokio::main]` sets up the runtime. `tokio::spawn` starts the server task. `abort` stops it after one request.",
        "Rust's standard library includes TCP but no HTTP reader. A framework such as `Axum` adds HTTP on top of `hyper`.",
        "`Cargo.toml` must list hyper, hyper-util, http-body-util, bytes, tokio, and reqwest. These are added libraries.",
      ],
    },
    caveat:
      "Go uses its built-in server and router. Rust uses lower-level libraries. `Axum` hides most of that setup. Focus on handler responses, not line count.",
  },
  takeaways: [
    "A web server listens for connections, reads requests, calls a handler, and sends responses.",
    "Use port `0` in tests. The system picks a free port, and you can read it from the server address.",
    "In Node and Go, set status and headers before the body. Rust's builder keeps that order clear.",
    "Node and Go include HTTP. Rust's standard library includes only TCP. Rust needs an HTTP library.",
    "Test handlers with real requests. This catches path, status, header, and body mistakes.",
  ],
  exercise: {
    task: "Add `GET /ready`. Return status 200 and the body `ready`. Keep `/health` returning `ok`.",
    requirements: [
      "Match both the method and path in all three languages.",
      "Request both paths and print each result.",
      "Return 404 and `not found` for an unknown path.",
      "Stop the server after both requests.",
      "In Rust, keep the handler `async`. Do not copy a body unless you need to.",
    ],
    hint: "Add the path in the Node and Go handlers first. In Rust, add a branch in `handle` before the 404 fallback. Then test both paths with real requests.",
  },
  quiz: [
    {
      question: "Which language's standard library has no web server?",
      options: ["JavaScript on Node.js", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust's standard library includes TCP but not HTTP. Libraries such as `hyper` add HTTP. Node and Go include web servers.",
    },
    {
      question: "What does listening on port `0` do?",
      options: [
        "Turns off networking",
        "Asks the system for a free port",
        "Connects to an existing server",
      ],
      correctIndex: 1,
      explanation:
        "The system picks a free port for you. This helps tests avoid port clashes. Read the assigned port from the listener or server address.",
    },
    {
      question: "Why does this lesson send a request to its own server?",
      options: [
        "To test the path, status, and body with a real request",
        "Because a server needs a client to start",
        "To avoid choosing a port",
      ],
      correctIndex: 0,
      explanation:
        "A handler can look right but use the wrong path or status. A real request tests the full route, from connection to response body.",
    },
  ],
};
