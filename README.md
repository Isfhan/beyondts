# BeyondTS

**You know TypeScript. Now learn Go and Rust.**

BeyondTS is a side-by-side learning app for experienced TypeScript developers. Every lesson teaches one concept through three complete programs: a familiar TypeScript reference, idiomatic Go, and idiomatic Rust.

## What is built

- A polished marketing home page with a live three-language preview.
- A local setup guide with install, compile and run commands for Bun/TypeScript, Go and Rust.
- An AI prompt builder and copy-ready lesson prompts for explaining, generating, reviewing and debugging code without storing API keys.
- An AI-native workflow: generate a small variation, understand every unfamiliar line, then review it against a checklist before running it.
- A learning dashboard with progress, up-next lesson, module tracking and completed lessons.
- A course page with the full six-module / 34-lesson curriculum, ready-only filtering, difficulties and durations.
- Thirty-four complete lessons spanning all six modules:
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
- A lesson experience with:
  - three syntax-highlighted code panels, copy buttons and verified output;
  - a TypeScript-first explanation;
  - Go and Rust difference cards and a "where the comparison stops" note;
  - practical takeaways;
  - an exercise with a revealable hint and no spoiled solution;
  - an interactive three-question quiz with explanations;
  - inline line comments inside the Go and Rust panels, on by default and toggleable, with the TypeScript comparison attached to each explanation;
  - a larger, easier-to-scan course sidebar;
  - an optional full-screen code view for long server examples;
  - previous/next navigation, mark-complete and course progress.
- Responsive layouts: three code columns on desktop, language tabs on tablet and mobile.
- Light and dark themes that follow the system by default.
- Progress, quiz answers, exercise notes and learning focus saved in `localStorage`, with a downloadable profile file to move progress between devices.

## Stack

- **Bun** as the package manager and script runner (`bun.lock` is the lockfile)
- **Next.js 16** (App Router, static generation for lesson pages)
- **TypeScript** with strict settings
- **Tailwind CSS 4** with a custom design token system
- **Shiki** for server-rendered syntax highlighting
- **Geist Sans / Geist Mono** via the `geist` package
- **Lucide** icons
- **next-themes** for theme switching
- Small local UI primitives built with `class-variance-authority`, `clsx` and `tailwind-merge`
- No database, authentication, payments or AI API. AI prompts are copy-paste text; the app never sends code to a model.

## Run locally

Install [Bun](https://bun.sh/docs/installation) first, then:

```bash
bun install
bun run dev
```

Open `http://localhost:3000`.

```bash
bun run build      # production build
bun run start      # serve the production build
bun run lint
bun run typecheck
bun run validate:examples
```

This project uses Bun only. Avoid `npm install`: it would create a competing `package-lock.json`, which is git-ignored.

## Content architecture

Lesson content is separated from UI. The type-safe schema lives in:

```text
src/content/lessons/types.ts
```

Each lesson is a typed object in its own file:

```text
src/content/lessons/
  why-go-and-rust.ts
  language-differences.ts
  first-program.ts
  variables-and-constants.ts
  objects-structs-enums.ts
  traits-in-rust.ts
  option-null-optional.ts
  ownership-and-borrowing.ts
  http-servers.ts
  rest-apis.ts
  reading-and-writing-files.ts
  json-serialization.ts
  database-connections.ts
  async-programming.ts
  goroutines-and-channels.ts
  rust-threads-and-async.ts
  testing.ts
  cli-application.ts
  rest-api.ts
  url-shortener.ts
  concurrent-task-processor.ts
  index.ts
```

The curriculum metadata (including planned lessons) lives in:

```text
src/content/catalog.ts
```

`src/content/lessons/index.ts` is the source of truth for available content. `availableSlugs` in the catalog controls course navigation. The validator fails if the two disagree.

### Adding a lesson

1. Create a new file in `src/content/lessons/` using the `Lesson` type.
2. Export every code sample with its expected stdout and a complete filename.
3. Register it in `src/content/lessons/index.ts`.
4. Add the slug to `availableSlugs` in `src/content/catalog.ts`.
5. Run `bun run validate:examples` and `bun run build`.

All lesson copy is content data, not hardcoded into page components. A future CMS or database can replace the content loader without touching the comparison UI.

Go and Rust samples also carry `lineNotes`: plain-English line groups with explicit TypeScript comparisons. The comparison UI opens them on demand in a focused dialog with Go and Rust tabs. The validator rejects gaps, so every non-blank line in those samples is covered.

## Code validation

`bun run validate:examples` is a real verification pass, not a formality:

- **TypeScript:** every sample is type-checked with strict compiler settings and executed with `tsx`.
- **Go:** every sample is compiled and executed with the local Go toolchain.
- **Rust:** every sample is compiled with `rustc` and executed. If the machine cannot link a Rust binary locally (for example, the Windows MSVC linker is missing), the validator falls back to the official Rust Playground execution API. Lessons whose Rust code uses crates (hyper, tokio, serde_json, rusqlite) are validated through the Playground's curated crate set even when a local linker exists. The fallback is logged.
- **Go modules:** the database example pins `modernc.org/sqlite` and is validated in a temporary Go module. The first run downloads the module.
- **Outputs:** actual stdout is compared with the output shown in the lesson, including real HTTP responses and database rows.
- **Layout guard:** each source line is capped at 42 characters so the desktop comparison panels remain readable without horizontal scrolling.
- **Integrity:** the validator checks that curriculum metadata and content files agree, that every available lesson has content, that quizzes/takeaways have the expected shape, and that every non-blank line in an annotated Go or Rust sample has a line note.

Current status: **34 lessons / 102 examples pass**. All six modules are complete.

The validator must be run in an environment with Go installed. Rust validation needs either a working local linker or network access to the Playground fallback.

## Progress storage

All learner data lives in this browser's `localStorage`. There are no accounts and no server-side storage.

- `src/components/progress-provider.tsx` wraps completed lessons behind a small external store and a React context. Components only use `useProgress()`.
- `src/lib/profile-storage.ts` owns the storage keys, the profile file format, and validation for imports.
- `src/lib/use-local-storage.ts` lets quiz answers, exercise notes, and learning focus update live when they change.

Stored keys:

- `beyondts:completed:v1`: completed lesson slugs
- `beyondts:focus:v1`: `both`, `go`, or `rust`
- `beyondts:quiz:<lesson-slug>`: quiz answers
- `beyondts:exercise:<lesson-slug>`: exercise notes and done state

The dashboard's **Your profile** card downloads these as a `beyondts-profile-YYYY-MM-DD.json` file and imports one, replacing the progress in the current browser. Import validates the file before writing anything.

## Project layout

```text
src/
  app/
    page.tsx                 Home
    course/page.tsx          Curriculum
    dashboard/page.tsx       Learning dashboard
    lessons/[slug]/page.tsx  Static lesson pages
    about/page.tsx           Method and accuracy
    setup/page.tsx           Install Go, Rust and TypeScript locally
    prompts/page.tsx         AI prompt builder and review checklist
    globals.css              Design tokens, code styles, motion
  components/
    code-compare.tsx         Server-side Shiki highlighting
    code-comparison.tsx      Responsive tabs + three-panel client UI
    lesson/                  Quiz, exercise, AI help, footer, sidebar
    course/                  Course progress and curriculum
    dashboard/               Dashboard content
    ui/                      Button, badge, progress primitives
  content/                   Typed curriculum and lesson files
  lib/                       Highlighter, language metadata, utilities
scripts/
  validate-examples.ts       Compile/run/output validation
```

## Design notes

- The code panels are the primary visual object. Each language has a consistent color, mark, filename and output block.
- Desktop shows all three panels side by side from 1360px. Below that, the same panels become accessible tabs so code never has to shrink into unreadable columns.
- All examples are formatted to a 42-character line limit specifically so the three-column layout stays readable on a standard laptop.
- The interface uses warm neutral surfaces, teal as the product accent, and separate blue/cyan/rust colors for language identity.
- Motion is limited to short reveals, hover states and progress transitions, with `prefers-reduced-motion` respected.

## Roadmap ready points

- Accounts and synced progress: replace the browser storage adapter in `profile-storage.ts` with a server-backed one.
- Interactive playgrounds: each `CodeSample` is already isolated and has a known expected output.
- AI explanations: lesson content is structured by concept, language and section, not embedded in JSX.
- More lessons: the 26 planned lessons are already represented in the curriculum catalog.
- Personalized paths: available/complete metadata is derived from typed data rather than hardcoded page structure.

## Notes

- Language names and marks belong to their respective owners. BeyondTS is not affiliated with Microsoft, the Go team or the Rust Foundation.
- The project intentionally does not claim that every language comparison is one-to-one. Lessons include caveats where a direct equivalence would be misleading.
