import type { Difficulty } from "./lessons/types";

export interface CurriculumLesson {
  number: number;
  slug: string;
  title: string;
  description: string;
  moduleId: string;
  difficulty: Difficulty;
  minutes: number;
  available: boolean;
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  description: string;
  lessonNumbers: number[];
}

export const modules: CurriculumModule[] = [
  {
    id: "getting-started",
    number: 1,
    title: "Getting started",
    description: "See how the three languages approach programs, types and execution before you write any real code.",
    lessonNumbers: [1, 2, 3],
  },
  {
    id: "core-fundamentals",
    number: 2,
    title: "Core language fundamentals",
    description: "The daily building blocks: values, types, functions, control flow, collections and data models.",
    lessonNumbers: [4, 5, 6, 7, 8, 9],
  },
  {
    id: "intermediate-concepts",
    number: 3,
    title: "Intermediate concepts",
    description: "Behavior boundaries, generics and the three very different ways these languages represent failure.",
    lessonNumbers: [10, 11, 12, 13, 14, 15, 16],
  },
  {
    id: "language-differences",
    number: 4,
    title: "Important language differences",
    description: "The ideas that usually surprise TypeScript developers: ownership, borrowing, mutability and memory.",
    lessonNumbers: [17, 18, 19, 20, 21],
  },
  {
    id: "backend-development",
    number: 5,
    title: "Practical backend development",
    description: "From files and JSON to HTTP services, databases, concurrency and tests.",
    lessonNumbers: [22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    id: "real-projects",
    number: 6,
    title: "Real projects",
    description: "Bring the pieces together in small programs that look like real backend work.",
    lessonNumbers: [31, 32, 33, 34],
  },
];

const availableSlugs = new Set([
  "why-go-and-rust",
  "language-differences",
  "first-program",
  "variables-and-constants",
  "types-and-type-systems",
  "functions-and-return-values",
  "conditions-and-loops",
  "arrays-slices-vectors",
  "objects-structs-enums",
  "maps-and-hash-maps",
  "methods-and-composition",
  "interfaces-in-typescript-and-go",
  "generics",
  "traits-in-rust",
  "error-handling",
  "pointers-and-references",
  "mutability",
  "memory-management",
  "iterators-and-closures",
  "option-null-optional",
  "ownership-and-borrowing",
  "http-servers",
  "rest-apis",
  "reading-and-writing-files",
  "json-serialization",
  "database-connections",
  "async-programming",
  "goroutines-and-channels",
  "rust-threads-and-async",
  "testing",
  "cli-application",
  "rest-api",
  "url-shortener",
  "concurrent-task-processor",
]);

const lessonCatalog: Omit<CurriculumLesson, "available">[] = [
  {
    number: 1,
    slug: "why-go-and-rust",
    title: "Why learn Go and Rust?",
    description: "Two backend languages, two different promises. See what each one offers a TypeScript developer.",
    moduleId: "getting-started",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 2,
    slug: "language-differences",
    title: "How Go and Rust differ from TypeScript",
    description: "Three languages, three ways to treat types, errors and the compile step.",
    moduleId: "getting-started",
    difficulty: "Beginner",
    minutes: 7,
  },
  {
    number: 3,
    slug: "first-program",
    title: "Your first program in all three languages",
    description: "From console.log to a compiled binary: entry points, imports, printing and running code.",
    moduleId: "getting-started",
    difficulty: "Beginner",
    minutes: 6,
  },
  {
    number: 4,
    slug: "variables-and-constants",
    title: "Variables and constants",
    description: "How each language declares values, locks them down and deals with change.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 5,
    slug: "types-and-type-systems",
    title: "Types and type systems",
    description: "Structural, nominal, inferred and explicit: what each compiler actually checks.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 9,
  },
  {
    number: 6,
    slug: "functions-and-return-values",
    title: "Functions and return values",
    description: "Multiple returns, named results, expressions and the absence of overloading.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 7,
    slug: "conditions-and-loops",
    title: "Conditions and loops",
    description: "One loop keyword, expression-based control flow and the missing ternary.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 8,
    slug: "arrays-slices-vectors",
    title: "Arrays, slices and vectors",
    description: "Fixed arrays, growable views and owned collections, with no hidden reference surprises.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 10,
  },
  {
    number: 9,
    slug: "objects-structs-enums",
    title: "Objects, structs and enums",
    description: "Model a user with status using a union type, a struct plus constants, or a Rust enum.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 10,
  },
  {
    number: 10,
    slug: "maps-and-hash-maps",
    title: "Maps and hash maps",
    description: "Record lookups, comma-ok, owned keys and the set of operations each language gives you.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 9,
  },
  {
    number: 11,
    slug: "methods-and-composition",
    title: "Methods and composition",
    description: "No class hierarchy: receiver methods, impl blocks and behavior built from smaller parts.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 10,
  },
  {
    number: 12,
    slug: "interfaces-in-typescript-and-go",
    title: "Interfaces in TypeScript and Go",
    description: "Structural contracts, implicit satisfaction and the runtime cost of an interface value.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 10,
  },
  {
    number: 13,
    slug: "traits-in-rust",
    title: "Interfaces, traits and shared behavior",
    description: "Compare TypeScript interfaces, implicit Go interfaces and Rust traits in one program.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 11,
  },
  {
    number: 14,
    slug: "generics",
    title: "Generics in all three languages",
    description: "Reusable code with type parameters, constraints and the trade-offs of each implementation.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 15,
    slug: "error-handling",
    title: "Error handling: exceptions, errors and Result",
    description: "Throw, return, propagate: how failure changes the shape of a function signature.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 16,
    slug: "option-null-optional",
    title: "Option, null and optional values",
    description: "Missing values without null: undefined, comma-ok and Rust's Option<T>.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 9,
  },
  {
    number: 17,
    slug: "pointers-and-references",
    title: "Pointers and references",
    description: "What is actually passed, when a copy happens, and why Go and Rust make it visible.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 18,
    slug: "ownership-and-borrowing",
    title: "Ownership and borrowing",
    description: "The rule that changes how you design Rust APIs, shown next to Go's copies and TypeScript's garbage collection.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 19,
    slug: "mutability",
    title: "Mutability",
    description: "const, let, mut and the difference between binding, value and shared state.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 8,
  },
  {
    number: 20,
    slug: "memory-management",
    title: "Memory management",
    description: "Garbage collection, ownership and the practical cost model behind each runtime.",
    moduleId: "language-differences",
    difficulty: "Advanced",
    minutes: 12,
  },
  {
    number: 21,
    slug: "iterators-and-closures",
    title: "Iterators and closures",
    description: "Lazy pipelines, captured variables and the different ways to write loops that disappear.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 11,
  },
  {
    number: 22,
    slug: "reading-and-writing-files",
    title: "Reading and writing files",
    description: "Write a file, read it back, and clean it up without leaking resources.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 23,
    slug: "json-serialization",
    title: "JSON serialization",
    description: "Turn typed data into JSON and back, and see where TypeScript stops checking.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 10,
  },
  {
    number: 24,
    slug: "http-servers",
    title: "HTTP servers",
    description: "Start a real server, route a request and return a status code in Node, Go and Rust.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 14,
  },
  {
    number: 25,
    slug: "rest-apis",
    title: "REST APIs",
    description: "Route two requests, set status codes and serialize JSON responses in all three languages.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 16,
  },
  {
    number: 26,
    slug: "database-connections",
    title: "Database connections",
    description: "Connect to SQLite, create a table and read a parameterized query in all three languages.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 18,
  },
  {
    number: 27,
    slug: "async-programming",
    title: "Async programming",
    description: "Run independent tasks concurrently and collect their results without waiting one by one.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 14,
  },
  {
    number: 28,
    slug: "goroutines-and-channels",
    title: "Go goroutines and channels",
    description: "Build a small worker pool and learn why Go prefers communication over shared locks.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 14,
  },
  {
    number: 29,
    slug: "rust-threads-and-async",
    title: "Rust threads and async programming",
    description: "Use a blocking thread for CPU work and async tasks for waiting, then combine the results.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 16,
  },
  {
    number: 30,
    slug: "testing",
    title: "Testing",
    description: "Write table-driven checks and make failures explain what went wrong.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 31,
    slug: "cli-application",
    title: "Build a simple CLI application",
    description: "Build a small word-count command that reads arguments and prints a summary.",
    moduleId: "real-projects",
    difficulty: "Intermediate",
    minutes: 20,
  },
  {
    number: 32,
    slug: "rest-api",
    title: "Build a REST API",
    description: "Build a read-only notes API with routing, JSON responses and a 404 path.",
    moduleId: "real-projects",
    difficulty: "Advanced",
    minutes: 28,
  },
  {
    number: 33,
    slug: "url-shortener",
    title: "Build a small URL shortener",
    description: "Generate short codes, store URLs and resolve them with a predictable API.",
    moduleId: "real-projects",
    difficulty: "Advanced",
    minutes: 30,
  },
  {
    number: 34,
    slug: "concurrent-task-processor",
    title: "Build a concurrent task processor",
    description: "Process a batch of jobs concurrently, handle one failure and print deterministic results.",
    moduleId: "real-projects",
    difficulty: "Advanced",
    minutes: 32,
  },
];

export const curriculumLessons: CurriculumLesson[] = lessonCatalog.map((lesson) => ({
  ...lesson,
  available: availableSlugs.has(lesson.slug),
}));

export const modulesWithLessons = modules.map((module) => ({
  ...module,
  lessons: curriculumLessons.filter((lesson) => lesson.moduleId === module.id),
}));

export function getCurriculumLesson(slug: string): CurriculumLesson | undefined {
  return curriculumLessons.find((lesson) => lesson.slug === slug);
}

export function getModule(moduleId: string): CurriculumModule | undefined {
  return modules.find((module) => module.id === moduleId);
}

export const availableLessons = curriculumLessons.filter((lesson) => lesson.available);

export const courseStats = {
  totalLessons: curriculumLessons.length,
  availableLessons: availableLessons.length,
  modules: modules.length,
};

export function getNextAvailableLesson(slug: string): CurriculumLesson | undefined {
  const index = availableLessons.findIndex((lesson) => lesson.slug === slug);
  return index >= 0 ? availableLessons[index + 1] : undefined;
}

export function getPreviousAvailableLesson(slug: string): CurriculumLesson | undefined {
  const index = availableLessons.findIndex((lesson) => lesson.slug === slug);
  return index > 0 ? availableLessons[index - 1] : undefined;
}
