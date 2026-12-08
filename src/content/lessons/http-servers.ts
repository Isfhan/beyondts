import type { Lesson } from "./types";

export const httpServers: Lesson = {
  slug: "http-servers",
  number: 24,
  title: "HTTP servers",
  description:
    "Start a real server, route a request and return a status code in Node, Go and Rust.",
  difficulty: "Intermediate",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "What a server does between a socket and your handler",
    "Why Node and Go include HTTP, while Rust composes libraries",
    "How to test a route with a real request and an ephemeral port",
  ],
  typescript: {
    intro:
      "You already know the request/response mental model from Express, fetch and Next.js route handlers. Now drop one layer down: Node's built-in http module gives you the raw request, status, headers and body.",
    points: [
      "createServer takes a callback that receives an IncomingMessage and a ServerResponse, the familiar req/res pair.",
      "res.writeHead sets the status and headers. res.end writes the body and closes the response.",
      "Listening on port 0 asks the operating system for an unused port, which is perfect for tests and local demos.",
      "Node's HTTP server is part of the runtime. Express and Fastify add routing and middleware on top of it, but they are not required to speak HTTP.",
      "The demo uses Node's global fetch to call its own server. That client API requires Node 18 or newer.",
    ],
  },
  comparison: {
    problem:
      "Start an HTTP server on a random local port, route GET /health to a 200 text response, request that route, print the result, and stop the demo. Every version speaks real HTTP over a real socket.",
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
            note: "Go files belong to a package. `main` marks this package as a runnable program.",
            typescript: "TypeScript has no package declaration. A file is a module, and Node starts from the file itself.",
          },
          {
            from: 3,
            to: 8,
            note: "Import exactly the standard-library packages used below. Go rejects unused imports at compile time.",
            typescript: "TypeScript also imports modules, but Node's HTTP server comes from `node:http`; there is no package line.",
          },
          {
            from: 10,
            to: 13,
            note: "`health` is a handler: a function that receives a response writer and a request. Go's server calls it for a matching route.",
            typescript: "TypeScript passes `req` and `res` into the `createServer` callback. Their types come from Node.",
          },
          {
            from: 14,
            to: 21,
            note: "Reject anything that is not a GET with 405. Go writes status and response explicitly.",
            typescript: "TypeScript checks `req.method` too. This demo returns 404 for other methods instead of 405.",
          },
          {
            from: 23,
            to: 29,
            note: "Set Content-Type, send status 200, then write the body. `fmt.Fprint` writes text into the response.",
            typescript: "TypeScript does the same with `res.writeHead` and `res.end`.",
          },
          {
            from: 31,
            to: 33,
            note: "A ServeMux maps URL paths to handlers. `HandleFunc` registers the `/health` handler.",
            typescript: "TypeScript compares `req.url` directly here. Frameworks add a router on top of that.",
          },
          {
            from: 35,
            to: 42,
            note: "Listen on a TCP socket. Port 0 asks the OS for a free port. Check the error, then schedule the listener to close.",
            typescript: "`server.listen(0)` does the same in Node. `defer` schedules cleanup that runs when `main` returns.",
          },
          {
            from: 44,
            to: 46,
            note: "Start the server on a goroutine so the main function can make a client request at the same time.",
            typescript: "Node's event loop runs the server and the fetch request without a second thread.",
          },
          {
            from: 48,
            to: 50,
            note: "Build the URL from the port that the operating system actually assigned.",
            typescript: "Read `server.address()` and build the same URL string.",
          },
          {
            from: 52,
            to: 56,
            note: "Make a real GET request. Go returns errors as values, and closing the body is scheduled with `defer`.",
            typescript: "`fetch` returns a Promise. A network failure rejects, and `response.text()` reads the body.",
          },
          {
            from: 58,
            to: 61,
            note: "Read the response body and check for a read error before printing anything.",
            typescript: "`await response.text()` is the equivalent.",
          },
          {
            from: 63,
            to: 68,
            note: "Print the status and body. When `main` returns, the process exits and the listener closes.",
            typescript: "Use `console.log` with the status and body; Node exits when no server handle remains.",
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
            note: "`Infallible` is the error type for a handler that can never fail. It makes that promise explicit in the return type.",
            typescript: "TypeScript does not encode errors in a function's return type. A Promise can resolve or reject.",
          },
          {
            from: 3,
            to: 12,
            note: "Import standard-library types plus the external crates: hyper for HTTP, tokio for async, reqwest for the client.",
            typescript: "TypeScript imports `node:http` from the runtime. Rust's HTTP support is not in std, so these crates must be added to Cargo.toml.",
          },
          {
            from: 14,
            to: 17,
            note: "A small helper that returns a typed HTTP response. The status and text are arguments.",
            typescript: "A helper can return a `Response`; TypeScript would usually infer the return type unless you annotate it.",
          },
          {
            from: 18,
            to: 28,
            note: "Build the response step by step: status, Content-Type, then an in-memory body. `unwrap` panics if the response builder rejects the values.",
            typescript: "Use `res.writeHead` for status and headers, then `res.end` for the body.",
          },
          {
            from: 30,
            to: 35,
            note: "The async handler receives a request and returns a `Result` containing a response. The compiler checks the body and error types.",
            typescript: "The handler can be an async callback. TypeScript types `req` and `res`, but not a success value in the same way.",
          },
          {
            from: 36,
            to: 47,
            note: "Route by path: `/health` returns 200 with `ok`; every other path returns 404. `return` exits the handler early.",
            typescript: "Use an `if` on `req.url`, then return after each response. The same behavior, with no explicit Rust result type.",
          },
          {
            from: 49,
            to: 50,
            note: "`#[tokio::main]` turns the async main function into a polled runtime. Async needs an executor.",
            typescript: "Node already has an event loop, so no macro or runtime setup is needed.",
          },
          {
            from: 51,
            to: 56,
            note: "Bind an async TCP listener on a free local port, then read the assigned address. `.await` yields while I/O is pending.",
            typescript: "`server.listen(0)` and `server.address()` provide the same information. Node manages the event loop itself.",
          },
          {
            from: 58,
            to: 72,
            note: "Spawn the server task. It accepts one TCP connection, wraps the stream for hyper, and serves HTTP requests until the demo is finished.",
            typescript: "`createServer` already handles connections and request parsing. No manual listener loop is required.",
          },
          {
            from: 74,
            to: 79,
            note: "Make a real client request with reqwest, then read the numeric status and response text.",
            typescript: "Use `fetch(url)`, `response.status` and `response.text()`.",
          },
          {
            from: 81,
            to: 85,
            note: "Print the result and abort the server task. The program then exits and drops the runtime.",
            typescript: "Print the result and call `server.close()` to stop accepting work.",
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
      "These programs serve one request and exit because they are demos; a production server stays running. Node and Go provide HTTP in their standard libraries. Rust's standard library stops at TCP, so this example pulls hyper for HTTP and tokio for async. All three still speak the same HTTP/1.1 request and response.",
  },
  differences: {
    go: {
      summary: "Go ships a production-ready HTTP server in the standard library.",
      points: [
        "http.NewServeMux routes paths to http.Handler values. A handler is just a function with a response writer and a request.",
        "net.Listen gives you an http.Listener. Listening on port 0 lets the OS choose a free port for this demo.",
        "http.Serve accepts connections on a goroutine while main makes the client request. This is the same server you would run in production.",
        "Setting a header after WriteHeader is too late. Headers and status must be written before the body.",
        "There is no framework required for a small service. Middleware is usually just a function that wraps another http.Handler.",
      ],
    },
    rust: {
      summary: "Rust keeps HTTP out of std, so the ecosystem is explicit in the code.",
      points: [
        "hyper implements HTTP/1.1 and HTTP/2. tokio supplies the async runtime and TCP listener. reqwest is the client used for the demo request.",
        "service_fn adapts an async function into a hyper service. The handler receives a Request<Incoming> and returns a Response<Full<Bytes>>.",
        "The response type carries the body type. Full<Bytes> is a small in-memory body, which is enough for text and JSON.",
        "#[tokio::main] expands into a runtime setup. tokio::spawn starts the server task and abort stops this one-request demo.",
        "The standard library has TCP but no HTTP parser. That is why production Rust web services normally add a framework such as Axum on top of hyper.",
        "A local Cargo.toml must declare hyper, hyper-util, http-body-util, bytes, tokio and reqwest. They are ecosystem crates, not part of Rust's standard library.",
      ],
    },
    caveat:
      "This is not a fair line-count contest. The Go panel uses a standard-library server with production-grade routing. The Rust panel uses a low-level HTTP library and an async runtime, which is closer to how a framework is built than how an application is usually written. A real Axum service would hide most of this setup. The useful comparison is the shape of the boundary: an async Rust handler returns a typed response, while Node and Go mutate or write a response through their server APIs.",
  },
  takeaways: [
    "An HTTP server is a listener plus a request parser, a handler and a response writer. Frameworks are optional layers on top.",
    "Listening on port 0 is a practical way to run an isolated server in tests; read the assigned port from the listener.",
    "Set status and headers before writing the body in Node and Go. In Rust, the response builder keeps that ordering explicit.",
    "Rust's standard library includes TCP, not HTTP. Node and Go include HTTP. This is an ecosystem difference, not a syntax difference.",
    "Test handlers through a real request at least once. It catches routing, status and header mistakes that unit tests can miss.",
  ],
  exercise: {
    task: "Add a GET /ready route to the server. It should return status 200 and the body “ready”. Keep /health returning “ok”.",
    requirements: [
      "Route by both method and path in all three languages.",
      "Request both routes against the running server and print each result.",
      "Return a 404 with “not found” for an unknown path.",
      "Close the demo server after both requests.",
      "In Rust, keep the async handler and do not clone the body unnecessarily.",
    ],
    hint: "Start by adding the route to the Node and Go handlers; they share the same if/switch shape. In Rust, add a branch in handle before the 404 fallback. Then write a small helper in your test client that performs a GET and returns the status and body.",
  },
  quiz: [
    {
      question: "Which language's standard library does not include an HTTP server?",
      options: ["JavaScript on Node.js", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust's standard library provides TCP networking, but HTTP is supplied by crates such as hyper, and frameworks such as Axum build on it. Node and Go include HTTP servers in their standard runtimes.",
    },
    {
      question: "What does listening on port 0 do?",
      options: [
        "Disables networking until a port is chosen",
        "Asks the operating system to assign a free ephemeral port",
        "Connects to an already running server",
      ],
      correctIndex: 1,
      explanation:
        "Port 0 is a request for an available ephemeral port. This avoids port conflicts in tests and demos. The actual port is available from the listener or server address.",
    },
    {
      question: "Why does this lesson make a request to its own server?",
      options: [
        "To verify the route, status and response through a real HTTP request",
        "Because servers cannot be started without a client",
        "To avoid allocating a port",
      ],
      correctIndex: 0,
      explanation:
        "A handler can look correct while routing or status handling is broken. Making a real request verifies the full path from the socket through the handler to the response body.",
    },
  ],
};
