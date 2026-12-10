<div align="center">

# BeyondTS

**You know TypeScript. Now learn Go and Rust.**

A side-by-side interactive learning platform for experienced TypeScript developers.<br />
Every lesson teaches one concept through three complete, verified programs: **TypeScript**, **Go**, and **Rust**.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Bun](https://img.shields.io/badge/Bun-1.4-FBF0DF?style=flat-square&logo=bun&logoColor=000000)](https://bun.sh/)
[![Examples](https://img.shields.io/badge/Lessons-34_/_102_Verified_Examples-0D9488?style=flat-square)](#code-validation)

[Preview](#preview) · [Features](#features) · [Curriculum](#curriculum) · [Quick Start](#quick-start) · [Code Validation](#code-validation) · [Local-First Storage](#local-first-storage) · [Project Structure](#project-structure)

<br />

<img src="docs/screenshots/home.png" alt="BeyondTS Home Page: You know TypeScript. Now learn Go and Rust." width="100%" />

</div>

---

## Preview

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Side-by-Side Lesson View</strong><br />
      <sub>Compare TypeScript, Go, and Rust with line numbers, a stepped explanation, verified stdout, and full-screen mode.</sub><br /><br />
      <img src="docs/screenshots/lesson.png" alt="BeyondTS Lesson View" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Full 6-Module Curriculum</strong><br />
      <sub>34 ready lessons ordered from first program to backend services and real projects.</sub><br /><br />
      <img src="docs/screenshots/course.png" alt="BeyondTS Course Curriculum" width="100%" />
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <strong>Local-First Learning Dashboard</strong><br />
      <sub>Track completed lessons, module progress, learning focus, and export/import your profile JSON. No account required.</sub><br /><br />
      <img src="docs/screenshots/dashboard.png" alt="BeyondTS Learning Dashboard" width="100%" />
    </td>
  </tr>
</table>

---

## Why BeyondTS?

Most Go and Rust tutorials start from scratch and explain what a variable or a function is. If you already ship TypeScript every day, you don't need Programming 101. You need a direct translation of the mental models you already have, plus honest callouts where the comparison breaks down.

BeyondTS pairs every concept with three runnable, output-verified programs side by side, complete with inline line-by-line comparisons, exercises, quizzes, and a local-first workflow with zero accounts or API keys.

---

## Features

- **Side-by-side 3-language code panels**: Compare idiomatic TypeScript, Go, and Rust with server-rendered Shiki syntax highlighting, aligned verified stdout blocks, copy buttons, and a **Go + Rust only** toggle.
- **Stepped explanations**: Line numbers on every panel. Step through a Go or Rust sample, or choose a line, to read why it is there and how TypeScript compares.
- **Full-screen & responsive code viewer**: Expand any single language or open all three side by side in a full-screen modal. Desktop shows three columns; tablet and mobile switch cleanly to accessible language tabs.
- **Interactive lessons**: Every lesson includes a TypeScript-first explanation, Go & Rust difference cards, a *"where the comparison stops"* caveat, practical takeaways, an exercise with a revealable hint, and a 3-question quiz with explanations.
- **AI prompt builder**: Copy-ready prompts for explaining, generating, reviewing, and debugging code using your own AI tool. No API keys are stored, and no code is sent to any server.
- **Local-first dashboard & profile backup**: Track completed lessons, learning focus, quiz answers, and exercise notes in `localStorage`, and move your progress between devices with a downloadable JSON profile file.
- **Light & dark themes**: System-aware theming with **Plus Jakarta Sans** for UI/prose and **JetBrains Mono** for code.

---

## Curriculum

All **6 modules** and **34 lessons** (**102 verified code examples**) are complete.

| # | Module | Focus | Lessons |
| :-: | :--- | :--- | :-: |
| 1 | **Getting started** | Why Go & Rust, language differences, first program | 3 |
| 2 | **Core language fundamentals** | Variables, types, functions, control flow, slices/vectors, structs/enums | 6 |
| 3 | **Intermediate concepts** | Maps, methods, interfaces, traits, generics, errors & `Result`, `Option` | 7 |
| 4 | **Important language differences** | Pointers, ownership & borrowing, mutability, memory management, iterators | 5 |
| 5 | **Practical backend development** | Files, JSON, HTTP servers, REST APIs, SQLite, async, goroutines, threads, testing | 9 |
| 6 | **Real projects** | CLI app, REST API, URL shortener, concurrent task processor | 4 |

<details>
<summary><strong>View all 34 lessons</strong></summary>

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

## Quick Start

Install [Bun](https://bun.sh/docs/installation), then clone and run:

```bash
bun install
bun run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

> **Note:** This project uses **Bun** exclusively (`bun.lock`). Avoid `npm install` so you don't create a competing `package-lock.json`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `bun run dev` | Start the Next.js development server |
| `bun run build` | Build the production bundle and statically generate all lesson pages |
| `bun run start` | Serve the production build |
| `bun run lint` | Run ESLint across the repository |
| `bun run typecheck` | Run strict TypeScript type checking (`tsc --noEmit`) |
| `bun run validate:examples` | Compile, execute, and verify all 102 TS/Go/Rust lesson examples |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, SSG for lessons) & React 19 |
| **Language** | TypeScript (strict mode) |
| **Styling** | Tailwind CSS 4 with custom design tokens & `next-themes` |
| **Typography** | Plus Jakarta Sans & JetBrains Mono (`next/font/google`) |
| **Syntax Highlighting** | Shiki (server-rendered dual light/dark themes) |
| **UI & Icons** | Lucide React, `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Runtime & Tooling** | Bun 1.4, ESLint, `tsx` |
| **Backend / Auth** | None: 100% local-first in the browser |

---

## Code Validation

`bun run validate:examples` runs a real compile-and-execute verification pass across every lesson:

- **TypeScript**: Type-checked with strict compiler settings and executed via `tsx`.
- **Go**: Compiled and executed with the local Go toolchain (the SQLite lesson pins `modernc.org/sqlite` in a temporary Go module).
- **Rust**: Compiled with `rustc` and executed locally, with automatic fallback to the official Rust Playground API when a local linker is unavailable or when a lesson uses curated crates (`hyper`, `tokio`, `serde_json`, `rusqlite`).
- **Output matching**: Actual `stdout` is compared directly against the output shown in each lesson, including real HTTP responses and database queries.
- **Readability guard**: Every source line is capped at **42 characters** so three-column desktop comparisons stay readable without horizontal scrolling.
- **Content integrity**: Verifies that `src/content/catalog.ts` and `src/content/lessons/index.ts` agree, quizzes/takeaways are well-formed, and every non-blank line in annotated Go/Rust samples has a matching line note.

---

## Local-First Storage

All learner data stays in your browser's `localStorage`. There are no accounts, no database, and no tracking.

| Key | Purpose |
| :--- | :--- |
| `beyondts:completed:v1` | Completed lesson slugs |
| `beyondts:focus:v1` | Learning focus (`both`, `go`, or `rust`) |
| `beyondts:quiz:<lesson-slug>` | Saved quiz answers per lesson |
| `beyondts:exercise:<lesson-slug>` | Exercise notes and completion state per lesson |

From the **Dashboard → Your profile** card, you can **Download** a validated `beyondts-profile-YYYY-MM-DD.json` backup or **Upload** one on another device to restore your progress.

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                 # Home page with live 3-language preview
│   ├── course/page.tsx          # Full 6-module / 34-lesson curriculum
│   ├── dashboard/page.tsx       # Progress tracker & profile backup
│   ├── lessons/[slug]/page.tsx  # Statically generated lesson pages
│   ├── prompts/page.tsx         # AI prompt builder & review checklist
│   ├── setup/page.tsx           # Local TypeScript, Go & Rust setup guide
│   ├── about/page.tsx           # Teaching method & accuracy notes
│   └── globals.css              # Design tokens, code styles & motion
├── components/
│   ├── code-compare.tsx         # Server-side Shiki highlighting
│   ├── code-comparison.tsx      # 3-panel desktop, mobile tabs & full-screen modal
│   ├── lesson/                  # Quiz, exercise, AI help, navigation & sidebar
│   ├── course/                  # Curriculum cards & progress
│   ├── dashboard/               # Dashboard views & profile import/export
│   └── ui/                      # Button, badge & progress primitives
├── content/
│   ├── catalog.ts               # Modules, lesson metadata & available slugs
│   └── lessons/                 # Typed lesson files (one file per lesson)
└── lib/
    ├── profile-storage.ts       # Storage keys, profile JSON format & validation
    ├── use-local-storage.ts     # Reactive localStorage hook (useSyncExternalStore)
    └── ...                      # Highlighter, language metadata & utilities
scripts/
└── validate-examples.ts         # Compile, execute & verify all 102 examples
```

---

## Adding a Lesson

Lesson content is completely decoupled from UI components:

1. Create a new lesson file in `src/content/lessons/` using the `Lesson` type from `src/content/lessons/types.ts`.
2. Provide complete TypeScript, Go, and Rust samples with filenames, expected `stdout`, and `lineNotes`.
3. Export and register the lesson in `src/content/lessons/index.ts`.
4. Add the slug to `availableSlugs` in `src/content/catalog.ts`.
5. Verify everything passes:
   ```bash
   bun run validate:examples && bun run build
   ```

---

## Notes

- Language names and marks belong to their respective owners. BeyondTS is not affiliated with Microsoft, the Go team, or the Rust Foundation.
- Lessons intentionally avoid claiming that every concept maps 1:1 across languages. Each lesson highlights where the comparison stops.
