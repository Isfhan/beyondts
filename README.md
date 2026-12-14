<div align="center">

# BeyondTS

**You know TypeScript. Now learn Go and Rust.**

One concept. Three working programs. A reason for every line.

### [Open the live site → beyondts.pages.dev](https://beyondts.pages.dev)

[![Live site](https://img.shields.io/badge/live-beyondts.pages.dev-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)](https://beyondts.pages.dev)
[![Build and deploy](https://img.shields.io/github/actions/workflow/status/Isfhan/beyondts/deploy.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=deploy)](https://github.com/Isfhan/beyondts/actions/workflows/deploy.yml)
[![Lessons](https://img.shields.io/badge/lessons-34-111111?style=flat-square)](https://beyondts.pages.dev/course)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-D22128?style=flat-square&logo=apache&logoColor=white)](LICENSE)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Go](https://img.shields.io/badge/Go-00ADD8?style=flat-square&logo=go&logoColor=white)](https://go.dev/)
[![Rust](https://img.shields.io/badge/Rust-E43717?style=flat-square&logo=rust&logoColor=white)](https://www.rust-lang.org/)
[![Bun](https://img.shields.io/badge/Bun-1.4-FBF0DF?style=flat-square&logo=bun&logoColor=000000)](https://bun.sh/)

[Live site](https://beyondts.pages.dev) · [The comparison](#the-same-program-three-ways) · [The course](#the-course) · [Run it](#run-it) · [Deploy](#deploy) · [Checked code](#checked-code)

<br />

<img src="docs/screenshots/home.png" alt="BeyondTS home page on a near-black background in the dark theme. You know TypeScript. Now learn Go and Rust." width="100%" />

</div>

---

## The same program, three ways

<img src="docs/screenshots/lesson.png" alt="A BeyondTS lesson in the dark theme, with TypeScript, Go, and Rust side by side. Go and Rust include a stepped explanation under the code." width="100%" />

Every lesson puts the three programs in one row. The cards share a height, taken from the tallest sample, so a shorter TypeScript example does not collapse the row. Go and Rust carry a stepped explanation: pick a line, or move to the next step, and read why it is there. A second line says what TypeScript does instead. The output under each program is the output of a real run.

<table>
  <tr>
    <td width="33%" valign="top">
      <strong>01 · Start with TypeScript</strong><br />
      <sub>Name the idea in the language you already use, before the other two versions appear.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>02 · Read Go and Rust</strong><br />
      <sub>The samples follow each language. They are working programs, not a line-by-line translation.</sub>
    </td>
    <td width="33%" valign="top">
      <strong>03 · Ask why</strong><br />
      <sub>Step through the lines. The note stays under the code, so the program itself stays readable.</sub>
    </td>
  </tr>
</table>

A lesson also includes the place where the comparison stops, a short list of things to remember, an exercise with a hint, a three-question quiz, and copy-ready prompts for your own AI tool. Those prompts never leave your machine.

Every lesson can read itself aloud. The **Listen** button in the lesson header uses your browser's built-in speech engine, with pause, resume, and stop. There are no audio files to download, and the narration never leaves the page.

---

## The course

<img src="docs/screenshots/course.png" alt="The BeyondTS course page in the dark theme. All 34 lessons are ready, and the first module is marked complete." width="100%" />

Six modules. Thirty-four lessons. One hundred and two examples. All of them are ready.

| # | Module | What you practice | Lessons |
| :-: | :--- | :--- | :-: |
| 01 | **Getting started** | Why these languages, where they differ, your first program | 3 |
| 02 | **Core language** | Values, types, functions, loops, collections, structs and enums | 6 |
| 03 | **Intermediate** | Maps, methods, interfaces, traits, generics, errors, missing values | 7 |
| 04 | **Where they diverge** | Pointers, ownership, mutability, memory, iterators | 5 |
| 05 | **Backend work** | Files, JSON, HTTP, REST, SQLite, async, goroutines, threads, tests | 9 |
| 06 | **Real projects** | A CLI, a REST API, a URL shortener, a concurrent task processor | 4 |

<details>
<summary><strong>All 34 lessons</strong></summary>

1. Why learn Go and Rust?
2. How Go and Rust differ from TypeScript
3. Your first program in all three languages
4. Variables and constants
5. Types and type systems
6. Functions and return values
7. Conditions and loops
8. Arrays, slices and vectors
9. Objects, structs and enums
10. Maps and hash maps
11. Methods and composition
12. Interfaces in TypeScript and Go
13. Interfaces, traits and shared behavior
14. Generics in all three languages
15. Error handling: exceptions, errors and Result
16. Option, null and optional values
17. Pointers and references
18. Ownership and borrowing
19. Mutability
20. Memory management
21. Iterators and closures
22. Reading and writing files
23. JSON serialization
24. HTTP servers
25. REST APIs
26. Database connections
27. Async programming
28. Go goroutines and channels
29. Rust threads and async programming
30. Testing
31. Build a simple CLI application
32. Build a REST API
33. Build a small URL shortener
34. Build a concurrent task processor

</details>

---

## Your progress stays in the browser

<img src="docs/screenshots/dashboard.png" alt="The BeyondTS dashboard in the dark theme, with 8 of 34 lessons complete and the next lesson ready to open." width="100%" />

There is no account and no server-side profile. Completed lessons, your focus (Go, Rust, or both), quiz answers, and exercise notes live in `localStorage`. From the dashboard you can download a `beyondts-profile` JSON file and open it on another computer.

| Key | What it stores |
| :--- | :--- |
| `beyondts:completed:v1` | Completed lesson slugs |
| `beyondts:focus:v1` | `both`, `go`, or `rust` |
| `beyondts:quiz:<slug>` | Saved quiz answers |
| `beyondts:exercise:<slug>` | Exercise notes and completion |

---

## Run it

Install [Bun](https://bun.sh/docs/installation), then:

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

The setup page in the app walks through Bun, Go, and Rust. A step list stays beside the commands as you scroll.

This repo uses Bun only (`bun.lock`). Skip `npm install`, or you will grow a second lockfile.

| Command | What it does |
| :--- | :--- |
| `bun run dev` | Start the app |
| `bun run build` | Static export to `out/`, with every lesson page generated |
| `bun run start` | Serve `out/` locally the way Cloudflare Pages does, headers included |
| `bun run lint` | ESLint |
| `bun run typecheck` | Strict `tsc --noEmit` |
| `bun run validate:examples` | Compile, run, and check all 102 examples |

---

## Deploy

The site is a static export served from [Cloudflare Pages](https://pages.cloudflare.com/) at **[beyondts.pages.dev](https://beyondts.pages.dev)**. No server, no database.

Every push and pull request runs lint, typecheck, and build in [GitHub Actions](.github/workflows/deploy.yml). Only a push to `main` deploys. The Cloudflare token lives in the `production` environment, which only `main` can use, and it can only deploy Pages.

| Piece | Where |
| :--- | :--- |
| Workflow | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |
| Security headers and CSP | [`public/_headers`](public/_headers) |
| Dependency updates | Dependabot, weekly ([`.github/dependabot.yml`](.github/dependabot.yml)) |

To deploy by hand instead:

```bash
bun run build
bunx wrangler pages deploy out --project-name beyondts --branch main
```

---

## Stack

| | |
| :--- | :--- |
| **App** | Next.js 16 (App Router) and React 19, exported as static HTML |
| **Hosting** | Cloudflare Pages, deployed from GitHub Actions |
| **Language** | TypeScript, strict |
| **Look** | Tailwind CSS 4. Warm gallery paper and near-black ink. TypeScript blue, Go cyan, and Rust red as solid blocks, never decoration. Bricolage Grotesque for display, Plus Jakarta Sans for text, JetBrains Mono for code. |
| **Marks** | Official TypeScript, Go, and Rust glyphs from [Simple Icons](https://simpleicons.org/) (CC0), drawn inline |
| **Code color** | Shiki, rendered on the server for both themes |
| **Audio** | Browser `speechSynthesis`, with no recorded assets |
| **Pieces** | Lucide, `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Tools** | Bun 1.4, ESLint, `tsx` |
| **Accounts** | None |

---

## Checked code

`bun run validate:examples` does not trust the samples. It runs them.

- **TypeScript** is type-checked in strict mode and executed with `tsx`.
- **Go** is compiled and run with the local toolchain. The SQLite lesson pins `modernc.org/sqlite` in a temporary module.
- **Rust** is compiled with `rustc`. If a local linker is missing, or a lesson needs `hyper`, `tokio`, `serde_json`, or `rusqlite`, the check falls back to the official Rust Playground.
- **Output** on the page is compared with the real `stdout`, including HTTP responses and database queries.
- **Line length** is capped at 42 characters, so three columns fit on a desktop without a horizontal scrollbar.
- **Line notes** must cover every non-blank line in an annotated Go or Rust sample. The catalog and the lesson index have to agree.

---

## Repo map

```text
src/
├── app/
│   ├── page.tsx                 # Home, with a live three-language preview
│   ├── course/page.tsx          # Six modules, 34 lessons
│   ├── dashboard/page.tsx       # Progress and profile backup
│   ├── lessons/[slug]/page.tsx  # One static page per lesson
│   ├── prompts/page.tsx         # Prompts you copy into your own AI tool
│   ├── setup/page.tsx           # Local TypeScript, Go, and Rust setup
│   └── about/page.tsx           # How the lessons are taught
├── components/
│   ├── code-comparison.tsx      # The three panels, steps, and full-screen view
│   ├── language-logo.tsx        # Official inline SVG marks
│   ├── lesson/                  # Quiz, exercise, prompts, sidebar, audio
│   ├── course/                  # Curriculum and progress
│   └── dashboard/               # Progress and profile import / export
├── content/
│   ├── catalog.ts               # Modules, slugs, and what is available
│   └── lessons/                 # One typed file per lesson
└── lib/
    └── profile-storage.ts       # Keys, JSON profile, validation
scripts/
└── validate-examples.ts         # Compile, run, and check every example
```

---

## Add a lesson

Lesson text is separate from the UI.

1. Add a file in `src/content/lessons/` using the `Lesson` type in `types.ts`.
2. Include a TypeScript, Go, and Rust program, each with a filename, expected output, and `lineNotes` on the Go and Rust samples.
3. Export it from `src/content/lessons/index.ts`.
4. Add the slug to `availableSlugs` in `src/content/catalog.ts`.
5. Check it:

```bash
bun run validate:examples && bun run build
```

---

## Notes

Language names and marks belong to their owners. BeyondTS is not affiliated with Microsoft, the Go team, or the Rust Foundation. The marks come from Simple Icons under CC0.

Lessons do not pretend every idea maps one-to-one. Each one says where the comparison stops.

---

## License

[Apache License 2.0](LICENSE). You can use, change, and share the code and lessons, including commercially. Keep the license and copyright notice, and say what you changed.
