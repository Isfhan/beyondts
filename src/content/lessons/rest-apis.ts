import type { Lesson } from "./types";

export const restApis: Lesson = {
  slug: "rest-apis",
  number: 25,
  title: "REST APIs",
  description:
    "Answer two web addresses, set status numbers, and turn each answer into JSON text, a text format for data.",
  difficulty: "Intermediate",
  minutes: 16,
  moduleId: "backend-development",
  learn: [
    "How a path such as `/users/1` becomes a function and a response",
    "Why the status number and `Content-Type` are part of what the API promises",
    "Where each language turns a value into JSON text",
  ],
  typescript: {
    intro:
      "You have written REST handlers in Express or Next.js route files. REST is a style of web API that treats each thing as an address. Take the framework away and the same jobs remain. Match the method and the path. Choose a status number. Turn the body into text. Set `Content-Type`, the header that says what kind of body you sent.",
    points: [
      "A URL names the thing. `GET /users/1` asks for one user. A missing id should get status 404, which means not found. An empty 200 would say the request worked.",
      "`JSON.stringify` turns a JavaScript object into JSON, a text format for data. `JSON.parse` turns that text back into values when it arrives.",
      "The `Content-Type` header tells the caller how to read the body. `application/json` is part of what this API promises.",
      "Frameworks add easier path matching, checks, and middleware. Middleware is a function that handles a web request. Under that, the response is still a status line, headers, and a body.",
    ],
  },
  comparison: {
    problem:
      "Offer two JSON paths. JSON is a text format for data. GET /users/1 returns status 200 with one user. GET /users/99 returns status 404 with a JSON error. Status 200 means found. Status 404 means not found. Start the server, request both paths, print each status and body, then stop it.",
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
            note: "This line says the file is a program you can run.",
            typescript: "A TypeScript file does not need a package line.",
          },
          {
            from: 3,
            to: 9,
            note: "These lines bring in JSON, printing, reading bytes, network tools, and the built-in web server.",
            typescript: "In TypeScript, the file imports `node:http`. `JSON` is already built in, so you do not import it.",
          },
          {
            from: 11,
            to: 14,
            note: "`User` is a group of named fields for the response. The tags set the JSON names. A field must start with a capital letter, or it will not be turned into JSON.",
            typescript: "In TypeScript, `type User` describes the same fields. `JSON.stringify` uses the property names as written.",
          },
          {
            from: 16,
            to: 19,
            note: "`users` is a function that handles a web request. It receives the response writer and the request. This is the function the router calls.",
            typescript: "In TypeScript, the function passed to `createServer` receives `req` and `res`, which do the same two jobs.",
          },
          {
            from: 20,
            to: 29,
            note: "A request that is not GET gets status 405 and a JSON error. Go does not have a framework doing this for you.",
            typescript: "In TypeScript, this example sends 404 for other methods. A framework can add a 405 response.",
          },
          {
            from: 31,
            to: 37,
            note: "The path `/users/1` gets status 200 and a `User` value. `writeJSON` turns that value into JSON text.",
            typescript: "In TypeScript, the user is looked up in a `Map`, then `JSON.stringify` turns it into text.",
          },
          {
            from: 38,
            to: 47,
            note: "Every other path gets status 404 and the same JSON error shape. Using that same shape is easier for clients.",
            typescript: "In TypeScript, send `{ error: \"not found\" }` with status 404, using the same `res.end` call.",
          },
          {
            from: 49,
            to: 53,
            note: "This helper keeps the JSON response code in one place. `any` accepts the `User` or the error map.",
            typescript: "In TypeScript, a helper can accept `unknown` and call `JSON.stringify`. The value still has to be safe to turn into JSON.",
          },
          {
            from: 54,
            to: 57,
            note: "`json.Marshal` turns the value into JSON bytes. That can fail, so the error is checked.",
            typescript: "In TypeScript, `JSON.stringify` throws if the data loops back on itself. It does not return an error value.",
          },
          {
            from: 59,
            to: 62,
            note: "The content type is set before the status is written. A header set after the body has started is too late.",
            typescript: "In TypeScript, put the header in the object passed to `writeHead`, before `res.end`.",
          },
          {
            from: 63,
            to: 65,
            note: "The status and the JSON bytes are written. The closing `}` ends the helper.",
            typescript: "In TypeScript, `res.writeHead(status, headers)` is followed by `res.end(payload)`.",
          },
          {
            from: 67,
            to: 69,
            note: "`ServeMux` matches paths to functions. `/users/` is registered so paths under it call `users`.",
            typescript: "In TypeScript, compare `req.url` with a path prefix, or use a router from a framework.",
          },
          {
            from: 71,
            to: 78,
            note: "This opens a real local listener on a free port. The error is checked, and `defer` closes the listener when `main` returns.",
            typescript: "In TypeScript, `server.listen(0)` asks for a free port, and `server.close()` stops the server.",
          },
          {
            from: 80,
            to: 82,
            note: "`go` starts a task that can run at the same time as the rest of `main`. That task serves requests while this demo acts as its own client.",
            typescript: "In TypeScript, Node keeps handling connections while `fetch` is still waiting.",
          },
          {
            from: 84,
            to: 90,
            note: "The base URL is built from the chosen port. The loop walks the two paths this demo wants to test.",
            typescript: "In TypeScript, build a base URL from `server.address().port` and loop over the same paths.",
          },
          {
            from: 91,
            to: 100,
            note: "Each path gets a GET request. The body is read and closed, and both errors are checked.",
            typescript: "In TypeScript, `await fetch(...)` then `await response.text()`. Closing the body is done for you.",
          },
          {
            from: 102,
            to: 109,
            note: "The path, status, and body are printed for each route. Returning from `main` ends the process. The closing `}` ends `main`.",
            typescript: "In TypeScript, `console.log` prints the path, status, and body inside the loop.",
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
            note: "The function that handles the request can never fail, so its error type is `Infallible`.",
            typescript: "In TypeScript, you do not declare a success-or-error return type. A function can throw, or a promise can reject, while the program is running.",
          },
          {
            from: 3,
            to: 12,
            note: "These lines bring in HTTP libraries and tokio, so the program can wait on the network, plus `serde_json` for turning values into JSON text. They are libraries you add.",
            typescript: "In TypeScript, the file imports Node's built-in HTTP module. JSON is already built in, so no extra package is needed.",
          },
          {
            from: 14,
            to: 17,
            note: "This helper builds a JSON response from a status and a `String` body. The response keeps that string.",
            typescript: "In TypeScript, a helper can take a status and an object, then call `JSON.stringify`.",
          },
          {
            from: 18,
            to: 28,
            note: "The builder sets the JSON content type, the status, and a body kept in memory. `unwrap` stops the program only if those builder values are invalid.",
            typescript: "In TypeScript, `res.writeHead` sets the headers and status, then `res.end` sends the body.",
          },
          {
            from: 30,
            to: 35,
            note: "This `async` function handles a web request and returns a `Result` that holds the response. The return type is written out, even though the body does not use `?`.",
            typescript: "In TypeScript, the handler is a function or an `async` callback. The signature has no checked success-or-error type.",
          },
          {
            from: 36,
            to: 54,
            note: "The path is matched. `/users/1` builds JSON with `serde_json` and returns 200. Any other path returns 404 JSON. `to_string` turns the JSON value into text.",
            typescript: "In TypeScript, an `if` on `req.url`, a `Map` lookup, and `JSON.stringify` make the same bodies and statuses.",
          },
          {
            from: 56,
            to: 57,
            note: "`#[tokio::main]` starts Tokio, which runs this `async` function and its `.await` pauses. You need it so the program can wait on the network.",
            typescript: "In TypeScript, Node can already pause and wait on the network. You do not add a library for that.",
          },
          {
            from: 58,
            to: 67,
            note: "This opens a listener on a port the operating system picks, reads that address, and starts `serve` as a task that can run at the same time.",
            typescript: "In TypeScript, `server.listen(0)` plus `server.address()` gives the same base URL.",
          },
          {
            from: 68,
            to: 85,
            note: "The base URL is built, and both paths are requested. The status number and body are read, then printed.",
            typescript: "In TypeScript, loop with `fetch`, read `response.status` and `response.text`, and log the same line.",
          },
          {
            from: 87,
            to: 88,
            note: "The server task is stopped, and `main` returns. When `main` ends, the waiting stops too.",
            typescript: "In TypeScript, call `server.close()`, or let the process exit after the requests finish.",
          },
          {
            from: 90,
            to: 108,
            note: "This loop accepts connections forever and starts a task for each one. A production framework usually manages this for you.",
            typescript: "In TypeScript, `createServer` accepts connections, can reuse a connection, and reads each request for you.",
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
      "The JSON bodies match because all three turn the same shape into text. The tools differ. TypeScript uses a Map and `JSON.stringify`. Go uses its JSON library and field labels on the struct. Rust uses a JSON library to build the response. A real API also checks input, saves data, and checks who is calling.",
  },
  differences: {
    go: {
      summary: "Go turns a struct into JSON text and matches paths with `net/http`.",
      points: [
        "A label such as `json:\"id\"` sets the name in the text. A field must start with a capital letter or `encoding/json` cannot see it.",
        "`json.Marshal` returns a `[]byte`. Writing those bytes directly skips the extra newline that `json.Encoder.Encode` would add.",
        "Set `Content-Type` before `WriteHeader`. The status line and the headers must be written before the body.",
        "`mux.HandleFunc(\"/users/\", users)` matches that path and the paths under it. The handler uses `r.URL.Path` for an exact match. A larger API may use Go 1.22 method patterns, or a router.",
        "Error answers are easier for callers when they share one JSON shape. This example uses a small map for the 404 body. Status 404 means not found.",
      ],
    },
    rust: {
      summary: "Rust keeps path matching, the status, and turning a value into text as separate typed steps.",
      points: [
        "`serde_json::json!` builds a JSON value. `to_string` turns it into text. `serde_json` handles escaping and the structure.",
        "`match` on `req.uri().path()` picks the path. The `_` arm sends the 404 response, so an unknown path does not fall through with no answer.",
        "`Content-Type` is set while the response is built. Hyper's `Response` type carries the status, the headers, and a typed body.",
        "The server task accepts connections in a loop and starts a task for each one. A task can run at the same time as other tasks. A real framework manages that life cycle for you.",
        "Serde is the usual Rust way to turn values into text. Frameworks such as Axum can read a request body straight into your types.",
        "`serde_json` is a library you add. It is not part of the standard tools. A Cargo project lists it next to the HTTP libraries. The Playground provides it for this example you can run.",
      ],
    },
    caveat:
      "This slice covers path matching and turning values into text. It is not a full production API. It has no database, no check of who is calling, no check of the request, no paging, and no limit on how often someone can call. The Rust version is also lower-level than a typical Axum service. Node and Go use their standard web servers. The comparison is about the web contract and where the JSON work happens.",
  },
  takeaways: [
    "The URL names the thing. The method names the action. `GET /users/1` returning 200 or 404 is the promise this API makes.",
    "Use 200 for success, 201 when something is created, 404 when the thing is missing, and 400 when the input is wrong. Status numbers are part of the API design.",
    "Set `Content-Type: application/json` whenever the body is JSON, a text format for data. In Node and Go, set it before you write the body.",
    "Go uses `encoding/json` and field labels. Rust uses `serde_json`. TypeScript uses `JSON.stringify`. The idea is shared. The libraries are not.",
    "Addresses, methods, status numbers, and body shapes make this a REST API. REST is a style that treats each thing as an address. A framework adds safety and easier code.",
  ],
  exercise: {
    task: "Add POST /users to this API. Accept a JSON body with a name, create a user with id 2, and return status 201 with the new user as JSON.",
    requirements: [
      "Keep GET /users/1 and the 404 behavior working.",
      "In Node and Go, reject a missing body or a body that is not JSON with status 400.",
      "In Rust, read the body into a typed struct with serde.",
      "Set `Content-Type: application/json` on every success and every error response.",
      "Test the new POST and the existing GET paths with real requests.",
    ],
    hint: "Read the request body first, check it, then choose the status. Keep that separate from the user rules. In Rust, `serde_json::from_str` returns a `Result`. That is a natural place to return 400 when reading the text fails.",
  },
  quiz: [
    {
      question: "Which status number fits a user that is not there?",
      options: ["200", "201", "404"],
      correctIndex: 2,
      explanation:
        "404 means the thing you asked for was not found. A 200 with an empty body would say the request worked, which would be the wrong message.",
    },
    {
      question: "Why does a JSON API set `Content-Type: application/json`?",
      options: [
        "It is required before the server listens on a port",
        "It tells the caller how to read the response body",
        "It turns the body into JSON on its own",
      ],
      correctIndex: 1,
      explanation:
        "`Content-Type` says what kind of body this is. The server still turns the value into text. The header tells the caller the format.",
    },
    {
      question: "Which Rust pairing is the usual way to send JSON from a web server?",
      options: [
        "`serde_json` for JSON, and hyper or Axum for HTTP",
        "`JSON.stringify` and a Node `http` server",
        "`encoding/json` and a `ServeMux`",
      ],
      correctIndex: 0,
      explanation:
        "Rust's standard tools do not include JSON or HTTP. JSON is a text format for data. HTTP is the set of rules for web requests. `serde` and `serde_json` are the usual way to turn values into text. Hyper and Axum provide the HTTP layers.",
    },
  ],
};
