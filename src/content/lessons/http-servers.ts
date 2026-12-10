import type { Lesson } from "./types";

export const httpServers: Lesson = {
  slug: "http-servers",
  number: 24,
  title: "HTTP servers",
  description:
    "Start a small web server, answer one address, and send back a status number in Node, Go, and Rust.",
  difficulty: "Intermediate",
  minutes: 14,
  moduleId: "backend-development",
  learn: [
    "What a server does between the network connection and the function that answers",
    "Why Node and Go include web requests, while Rust adds libraries for them",
    "How to test one address with a real request and a free port the system picks",
  ],
  typescript: {
    intro:
      "You have seen requests and responses in Express, `fetch`, and Next.js route handlers. One layer down, Node's built-in `http` module gives you the request, the status number, the headers, and the body. A header is a label sent with the response.",
    points: [
      "`createServer` takes a function that receives the request and the response. Those are the `req` and `res` pair.",
      "`res.writeHead` sets the status number and the headers. `res.end` writes the body and finishes the response.",
      "Listening on port `0` asks the operating system for a free port. A port is the number that picks which program receives the connection. This is useful for tests and local demos.",
      "Node's web server is part of Node. Express and Fastify add path matching and middleware on top. Middleware is a function that handles a web request. You can speak HTTP, the rules for web requests, without those libraries.",
      "The demo uses Node's built-in `fetch` to call its own server. That client needs Node 18 or newer.",
    ],
  },
  comparison: {
    problem:
      "Start a web server on a free local port, answer GET /health with status 200 and the text ok, request that path, print the result, and stop the demo. Status 200 means success. Every version sends a real web request over a real network connection.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 8,
            note: "These lines bring in printing, reading bytes, network tools, and the built-in web server. An import you never use stops the program from being built.",
            typescript: "In TypeScript, the web server comes from `node:http`.",
          },
          {
            from: 10,
            to: 13,
            note: "`health` is a function that handles a web request. It receives a place to write the response, and the request itself. Go's server calls it when the path matches.",
            typescript: "In TypeScript, the function passed to `createServer` receives `req` and `res`. Those are the request and the response.",
          },
          {
            from: 14,
            to: 21,
            note: "Anything that is not a GET is rejected with status 405. Go writes the status and the text itself.",
            typescript: "In TypeScript, this example checks `req.method` too. Other methods get 404 here, where the Go code uses 405.",
          },
          {
            from: 23,
            to: 29,
            note: "The content type is set, status 200 is sent, and `fmt.Fprint` writes the text `ok` into the response.",
            typescript: "In TypeScript, `res.writeHead` sets the status and headers, and `res.end` writes the body.",
          },
          {
            from: 31,
            to: 33,
            note: "`ServeMux` matches a URL path to a function that handles that request. `HandleFunc` registers `/health`.",
            typescript: "In TypeScript, this example checks `req.url` directly. A framework can add a router on top of that.",
          },
          {
            from: 35,
            to: 42,
            note: "This opens a local listener. Port `0` asks the operating system for a free port. The error is checked. `defer` closes the listener when `main` returns.",
            typescript: "In TypeScript, `server.listen(0)` asks for a free port. You stop the server later with `server.close()`.",
          },
          {
            from: 44,
            to: 46,
            note: "`go` starts a task that can run at the same time as the rest of `main`. That task serves web requests while `main` makes a client request.",
            typescript: "In TypeScript, Node runs the server and the `fetch` call together. You do not start a second task.",
          },
          {
            from: 48,
            to: 50,
            note: "The URL is built from the port the operating system actually assigned.",
            typescript: "In TypeScript, read `server.address()` and build the same URL.",
          },
          {
            from: 52,
            to: 56,
            note: "This makes a real GET request. A failure comes back as an error value. `defer` closes the response body when `main` returns.",
            typescript: "In TypeScript, `fetch` starts the request and gives you a promise you can `await`. If the network fails, that promise rejects. `response.text()` reads the body.",
          },
          {
            from: 58,
            to: 61,
            note: "The response body is read, and a read error is checked before anything is printed.",
            typescript: "In TypeScript, `await response.text()` reads the body.",
          },
          {
            from: 63,
            to: 68,
            note: "The status and body are printed. The closing `}` ends `main`. When `main` returns, the process exits and the listener closes.",
            typescript: "In TypeScript, `console.log` prints the status and body. Node exits once the server has been closed and nothing else is keeping the process alive.",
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
            note: "`Infallible` is an error type for a function that can never fail. Writing it in the return type makes that clear.",
            typescript: "In TypeScript, a function's return type does not list the errors it might throw. The call can succeed, or it can fail later.",
          },
          {
            from: 3,
            to: 12,
            note: "These lines bring in standard tools, plus libraries you add: hyper for HTTP, tokio so the program can wait on the network, and reqwest for the client request.",
            typescript: "In TypeScript, `node:http` comes with Node. Rust does not include HTTP in its standard tools, so these libraries are listed in `Cargo.toml`.",
          },
          {
            from: 14,
            to: 17,
            note: "This small helper gives back an HTTP response with a known type. The status and the text are arguments.",
            typescript: "In TypeScript, a helper can return a `Response`. If you leave the return type off, TypeScript works it out from the value.",
          },
          {
            from: 18,
            to: 28,
            note: "The response is built in steps: status, content type, then a body kept in memory. `unwrap` stops the program if the builder rejects those values.",
            typescript: "In TypeScript, `res.writeHead` sets the status and headers, then `res.end` writes the body.",
          },
          {
            from: 30,
            to: 35,
            note: "This function handles a web request. It is `async`, so it can wait on network work. It returns a `Result`: the response, or an error. Here the error type says it cannot fail, and the compiler checks those types.",
            typescript: "In TypeScript, the function passed to `createServer` can be `async`. It receives `req` and `res`. It does not return a success-or-error value.",
          },
          {
            from: 36,
            to: 47,
            note: "The path decides the answer. `/health` returns 200 with the text `ok`. Every other path returns 404. `return` leaves the function early.",
            typescript: "In TypeScript, an `if` on `req.url` does the same job, and each branch returns after writing the response.",
          },
          {
            from: 49,
            to: 50,
            note: "`#[tokio::main]` starts Tokio, which runs this `async` function. You need it so the program can pause and wait on the network.",
            typescript: "In TypeScript, Node can already pause and wait on the network. You do not add a library for that.",
          },
          {
            from: 51,
            to: 56,
            note: "This opens a listener on a free local port, then reads the address that was assigned. `.await` pauses here while that open is still pending.",
            typescript: "In TypeScript, `server.listen(0)` and `server.address()` give you the same port. Node handles the waiting for you.",
          },
          {
            from: 58,
            to: 72,
            note: "`tokio::spawn` starts a task that can run at the same time as the rest of `main`. `move` means that task takes the listener. It accepts one connection, hands it to hyper, and serves the request until this demo is done.",
            typescript: "In TypeScript, `createServer` already accepts connections and reads requests. You do not write this loop yourself.",
          },
          {
            from: 74,
            to: 79,
            note: "This makes a real client request with reqwest, then reads the status number and the response text.",
            typescript: "In TypeScript, use `fetch(url)`, then `response.status` and `response.text()`.",
          },
          {
            from: 81,
            to: 85,
            note: "The result is printed, and the server task is stopped. The program then exits, and Tokio is cleaned up. The closing `}` ends `main`.",
            typescript: "In TypeScript, print the result and call `server.close()` to stop accepting requests.",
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
      "These programs answer one request and then stop, because they are demos. A real server stays running. Node and Go include HTTP. Rust's built-in library stops at the raw connection, so this example uses extra libraries for HTTP and for work that can pause. All three still speak the same kind of web request and response.",
  },
  differences: {
    go: {
      summary: "Go includes a web server you can use in a real service.",
      points: [
        "`http.NewServeMux` matches paths to handler values. A handler is a function that receives a place to write the response, and the request.",
        "`net.Listen` gives you a listener. Port `0` lets the operating system pick a free port for this demo.",
        "`http.Serve` accepts connections on a goroutine, a task that can run at the same time as other tasks, while `main` makes the client request. This is the same server you would run for real.",
        "Setting a header after `WriteHeader` is too late. Headers and the status number must be written before the body.",
        "A small service does not need a framework. Middleware is usually a function that wraps another `http.Handler`. Middleware is a function that handles a web request.",
      ],
    },
    rust: {
      summary: "Rust leaves HTTP out of its standard tools, so the libraries show up in the code.",
      points: [
        "`hyper` speaks HTTP/1.1 and HTTP/2. HTTP is the set of rules for web requests. `tokio` supplies the runner for work that can pause, and the TCP listener. `reqwest` is the client used for the demo request.",
        "`service_fn` turns an async function into a hyper service. Async means the function can start work and continue when it finishes, without freezing the program. The handler receives a `Request<Incoming>` and returns a `Response<Full<Bytes>>`.",
        "The response type includes the body type. `Full<Bytes>` is a small body kept in memory. That is enough for text and for JSON, a text format for data.",
        "`#[tokio::main]` sets up the runner. `tokio::spawn` starts the server task. `abort` stops this demo after one request.",
        "The standard tools include TCP, the raw connection, and no HTTP reader. That is why a real Rust web service usually adds a framework such as Axum on top of hyper.",
        "A local `Cargo.toml` must list hyper, hyper-util, http-body-util, bytes, tokio, and reqwest. They are libraries you add. They are not part of Rust's standard tools.",
      ],
    },
    caveat:
      "Counting lines would miss the point. The Go example uses the built-in server and its path matcher. The Rust example uses a low-level HTTP library and a runner for work that can pause. That is closer to how a framework is built than to how an app is usually written. A real Axum service would hide most of this setup. The useful comparison is the shape of the boundary. An async Rust handler returns a typed response. Node and Go write the response through their server tools.",
  },
  takeaways: [
    "A web server is a listener, plus something that reads the request, a function that answers, and a way to write the response. A framework is an optional layer on top.",
    "Listening on port `0` is a practical way to run a server by itself in tests. Read the port the system assigned from the listener.",
    "Set the status and the headers before you write the body in Node and Go. In Rust, the response builder keeps that order clear.",
    "Rust's standard tools include TCP, the raw connection. Node and Go include HTTP, the rules for web requests. That is a library difference.",
    "Call a handler with a real request at least once. That catches path, status, and header mistakes that a smaller test can miss.",
  ],
  exercise: {
    task: "Add a GET /ready path to the server. It should return status 200 and the body “ready”. Keep /health returning “ok”.",
    requirements: [
      "Match both the method and the path in all three languages.",
      "Request both paths on the running server and print each result.",
      "Return status 404 with “not found” for an unknown path. Status 404 means not found.",
      "Stop the demo server after both requests.",
      "In Rust, keep the async handler. Do not copy the body when you do not need to.",
    ],
    hint: "Add the path in the Node and Go handlers first. They share the same `if` or `switch` shape. In Rust, add a branch in `handle` before the 404 fallback. Then write a small helper in the test client that sends a GET and returns the status and the body.",
  },
  quiz: [
    {
      question: "Which language's standard tools do not include a web server?",
      options: ["JavaScript on Node.js", "Go", "Rust"],
      correctIndex: 2,
      explanation:
        "Rust's standard tools provide TCP, the raw connection. HTTP, the rules for web requests, comes from libraries such as hyper. Frameworks such as Axum build on that. Node and Go include web servers in their standard runtimes.",
    },
    {
      question: "What does listening on port 0 do?",
      options: [
        "Turns networking off until a port is chosen",
        "Asks the operating system for a free short-lived port",
        "Connects to a server that is already running",
      ],
      correctIndex: 1,
      explanation:
        "Port 0 asks for a free port the system picks for a short time. That avoids port clashes in tests and demos. You can read the real port from the listener or from the server address.",
    },
    {
      question: "Why does this lesson send a request to its own server?",
      options: [
        "To check the path, the status, and the body with a real web request",
        "Because a server cannot start without a client",
        "To avoid picking a port",
      ],
      correctIndex: 0,
      explanation:
        "A handler can look right while the path match or the status is wrong. A real request checks the whole path, from the connection through the handler to the body.",
    },
  ],
};
