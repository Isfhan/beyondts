import type { Lesson } from "./types";

export const restApis: Lesson = {
  slug: "rest-apis",
  number: 25,
  title: "REST APIs",
  description:
    "Route two requests, set status codes and serialize JSON responses in all three languages.",
  difficulty: "Intermediate",
  minutes: 16,
  moduleId: "backend-development",
  learn: [
    "How a resource path becomes a handler and a response",
    "Why status codes and Content-Type are part of the contract",
    "Where JSON serialization lives in each language's ecosystem",
  ],
  typescript: {
    intro:
      "You have built REST handlers in Express or Next.js route files. Strip away the framework and the same essentials remain: match a method and path, choose a status code, serialize a body, and set Content-Type.",
    points: [
      "REST models resources as URLs. GET /users/1 asks for one user; a missing id should produce a 404 response, not an empty 200.",
      "JSON.stringify converts a JavaScript object into a JSON document. JSON.parse does the reverse at the boundary.",
      "The Content-Type response header tells the client how to interpret the body. application/json is part of the API contract.",
      "Frameworks add routing ergonomics, validation and middleware. At the protocol level they still produce a status line, headers and a body.",
    ],
  },
  comparison: {
    problem:
      "Expose two JSON routes: GET /users/1 returns a 200 with one user, and GET /users/99 returns a 404 with a JSON error. Start the server, request both paths, print each status and body, then stop it.",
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
            note: "Declares a runnable Go package. Every executable Go program starts here.",
            typescript: "TypeScript has no package declaration; the file itself can run when passed to Node.",
          },
          {
            from: 3,
            to: 9,
            note: "Import JSON encoding, formatting, body reading and the standard HTTP server.",
            typescript: "TypeScript imports `node:http`. JSON is already built into JavaScript, so no separate JSON import is needed.",
          },
          {
            from: 11,
            to: 14,
            note: "The struct is the response model. Struct tags set the JSON field names; fields must be exported to be encoded.",
            typescript: "A `type User` describes the same shape, and `JSON.stringify` uses the property names directly.",
          },
          {
            from: 16,
            to: 19,
            note: "The HTTP handler receives the response writer and the request. This is the function the mux calls.",
            typescript: "The callback passed to `createServer` receives `req` and `res` with the same responsibilities.",
          },
          {
            from: 20,
            to: 29,
            note: "Reject non-GET requests with 405 and a JSON error body. Go has no framework doing this for you.",
            typescript: "The TypeScript example falls through to 404 for other methods. A framework can add 405 handling.",
          },
          {
            from: 31,
            to: 37,
            note: "Route `/users/1` to a 200 response carrying the User value. `writeJSON` does the encoding.",
            typescript: "Look the user up in a Map and call `JSON.stringify`.",
          },
          {
            from: 38,
            to: 47,
            note: "Every other path gets a 404 and the same JSON error shape. A consistent error body helps API clients.",
            typescript: "Send `{ error: \"not found\" }` with status 404 using the same `res.end` call.",
          },
          {
            from: 49,
            to: 53,
            note: "A helper keeps JSON response code in one place. `any` accepts the struct or the error map.",
            typescript: "A helper can accept `unknown` and call `JSON.stringify`; make sure the input is JSON-safe.",
          },
          {
            from: 54,
            to: 57,
            note: "Marshal the value to bytes. Unlike JavaScript, `json.Marshal` can fail, so the error is checked.",
            typescript: "`JSON.stringify` throws for circular data, but it does not return an error value.",
          },
          {
            from: 59,
            to: 62,
            note: "Set Content-Type before writing the status. A header set after the body has started is too late.",
            typescript: "Set the header in the `writeHead` object before calling `res.end`.",
          },
          {
            from: 63,
            to: 65,
            note: "Write the status and the JSON bytes, then close the function.",
            typescript: "`res.writeHead(status, headers)` followed by `res.end(payload)`.",
          },
          {
            from: 67,
            to: 69,
            note: "Create a mux and map the `/users/` subtree to the handler.",
            typescript: "Compare `req.url` with a path prefix, or use a router from a framework.",
          },
          {
            from: 71,
            to: 78,
            note: "Open a real TCP listener on a free local port, check the error and schedule it to close.",
            typescript: "`server.listen(0)` does the same; `server.close()` stops it.",
          },
          {
            from: 80,
            to: 82,
            note: "Serve connections on a goroutine so the demo can act as its own client.",
            typescript: "The Node event loop handles connections while `fetch` is pending.",
          },
          {
            from: 84,
            to: 90,
            note: "Build the base URL from the chosen port, then loop over the two paths we want to test.",
            typescript: "Build a base URL from `server.address().port` and loop over the same paths.",
          },
          {
            from: 91,
            to: 100,
            note: "Make a GET request, read the body, close it and check both errors.",
            typescript: "`await fetch(...)`, then `await response.text()` and close/cleanup is automatic.",
          },
          {
            from: 102,
            to: 109,
            note: "Print the path, status and body for each route. Returning from main ends the process.",
            typescript: "`console.log(path, status, body)` inside the loop.",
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
            note: "The handler can never fail, so its error type is `Infallible`.",
            typescript: "TypeScript does not declare a result type; a handler can throw or reject at runtime.",
          },
          {
            from: 3,
            to: 12,
            note: "Import the HTTP and async crates, plus serde_json for serialization. These are external dependencies.",
            typescript: "TypeScript imports Node's built-in HTTP module. JSON is native, so no serialization package is needed.",
          },
          {
            from: 14,
            to: 17,
            note: "A helper that builds a JSON response from a status and an owned String body.",
            typescript: "A helper can accept a status and an object, then call `JSON.stringify`.",
          },
          {
            from: 18,
            to: 28,
            note: "The response builder sets JSON content type, status and a typed in-memory body. `unwrap` panics only if the builder values are invalid.",
            typescript: "Set headers and status with `res.writeHead`, then send the body with `res.end`.",
          },
          {
            from: 30,
            to: 35,
            note: "An async handler returns a `Result` containing the HTTP response. The `?`-free body still has an explicit return type.",
            typescript: "The handler is just a function or async callback; there is no compiler-checked Result in the signature.",
          },
          {
            from: 36,
            to: 54,
            note: "Match the request path. `/users/1` builds JSON with serde_json and returns 200; the wildcard returns 404 JSON. `to_string` serializes the JSON value.",
            typescript: "An if/else on `req.url`, a Map lookup and `JSON.stringify` produce the same bodies and statuses.",
          },
          {
            from: 56,
            to: 57,
            note: "The tokio attribute macro supplies the async runtime that drives the server and await points.",
            typescript: "Node provides an event loop by default, so no runtime setup is needed.",
          },
          {
            from: 58,
            to: 67,
            note: "Bind a listener on an OS-assigned port, read the actual address, and spawn the serving task.",
            typescript: "`server.listen(0)` plus `server.address()` produces the same base URL.",
          },
          {
            from: 68,
            to: 85,
            note: "Build the base URL and request both paths. Read the numeric status and body, then print the result.",
            typescript: "Loop with `fetch`, read `response.status` and `response.text`, and log the same line.",
          },
          {
            from: 87,
            to: 88,
            note: "Abort the server task and let main return. Dropping the runtime stops the remaining work.",
            typescript: "Call `server.close()` or let the process exit after all requests are done.",
          },
          {
            from: 90,
            to: 108,
            note: "The server loop accepts connections forever and spawns a task for each one. A production framework manages this service lifecycle.",
            typescript: "`createServer` owns the accept loop, connection reuse and request parsing for you.",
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
      "The JSON bodies match because all three languages serialize the same shape. They are not using the same abstraction: TypeScript uses a Map and JSON.stringify, Go uses encoding/json with struct tags, and Rust uses serde_json with a hyper response builder. Real APIs add validation, persistence and authentication around this small routing core.",
  },
  differences: {
    go: {
      summary: "Go turns a struct into JSON and routes with net/http's mux.",
      points: [
        "Struct tags such as json:\"id\" control the wire names. Exported fields are required for encoding/json to see them.",
        "json.Marshal returns a []byte. Writing it directly avoids the trailing newline that json.Encoder.Encode would add.",
        "Set Content-Type before WriteHeader. The status line and headers must be produced before the body.",
        "mux.HandleFunc(\"/users/\", users) matches the subtree. The handler uses r.URL.Path for exact routing; larger APIs may use Go 1.22 method patterns or a router.",
        "REST error responses benefit from a consistent JSON shape. This example uses a small map for the 404 body.",
      ],
    },
    rust: {
      summary: "Rust makes routing, status and serialization separate typed steps.",
      points: [
        "serde_json::json! builds a JSON value. to_string serializes it, and serde_json handles escaping and structure.",
        "match on req.uri().path() routes the request. The wildcard arm produces the 404 response instead of falling through silently.",
        "Content-Type is set while building the response. hyper's Response type carries status, headers and a typed body.",
        "The server task accepts connections in a loop and spawns a task for each connection. A production framework manages this lifecycle for you.",
        "Serde is the standard Rust serialization ecosystem. Frameworks such as Axum provide extractors that deserialize request bodies directly into your types.",
        "serde_json is an ecosystem crate, not part of std. A Cargo project lists it alongside the HTTP stack; the Playground provides it for this runnable example.",
      ],
    },
    caveat:
      "This is a routing and serialization slice, not a complete production API. It has no database, authentication, request validation, pagination or rate limiting. The Rust version is also lower-level than a typical Axum service, while Node and Go are using standard HTTP servers. The comparison is about the HTTP contract and where JSON work happens, not about total application code.",
  },
  takeaways: [
    "A resource URL identifies the thing; the method identifies the action. GET /users/1 returning 200 or 404 is the contract.",
    "Use 200 for success, 201 for creation, 404 for a missing resource and 400 for invalid input. Status codes are part of the API design.",
    "Set Content-Type: application/json whenever the body is JSON, before writing the body in Node and Go.",
    "Go uses encoding/json and struct tags; Rust uses serde_json; TypeScript uses JSON.stringify. The concept is shared, the ecosystem is not.",
    "A framework is not what makes an API RESTful. Resources, methods, status codes and representations do. Frameworks add safety and ergonomics.",
  ],
  exercise: {
    task: "Add POST /users to this API. Accept a JSON body with a name, create a user with id 2, and return 201 with the new user as JSON.",
    requirements: [
      "Keep GET /users/1 and the 404 behavior working.",
      "Reject a missing or non-JSON body with status 400 in Node and Go.",
      "In Rust, deserialize the body into a typed struct with serde.",
      "Set Content-Type: application/json on every success and error response.",
      "Test both the new POST and the existing GET routes with real requests.",
    ],
    hint: "Separate transport concerns from resource logic: read the request body first, validate it, then decide the status. In Rust, serde_json::from_str returns a Result, which is a natural place to return 400 when parsing fails.",
  },
  quiz: [
    {
      question: "Which status code is the best match for a missing user resource?",
      options: ["200", "201", "404"],
      correctIndex: 2,
      explanation:
        "404 means the requested resource was not found. Returning 200 with an empty body would incorrectly suggest that the request succeeded.",
    },
    {
      question: "Why does a JSON API set Content-Type: application/json?",
      options: [
        "It is required before listening on a port",
        "It tells the client how to interpret the response body",
        "It converts the body to JSON automatically",
      ],
      correctIndex: 1,
      explanation:
        "Content-Type describes the representation. Serialization is still done by the server; the header communicates the format to the client.",
    },
    {
      question: "Which Rust combination is idiomatic for JSON over an HTTP server?",
      options: [
        "serde_json for JSON and hyper or Axum for HTTP",
        "JSON.stringify and a Node http server",
        "encoding/json and a ServeMux",
      ],
      correctIndex: 0,
      explanation:
        "Rust's standard library does not include JSON or HTTP. serde/serde_json are the standard serialization ecosystem, while hyper and Axum provide HTTP layers.",
    },
  ],
};
