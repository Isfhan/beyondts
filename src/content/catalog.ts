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
    description: "Go and Rust build servers and tools. See how each one differs from TypeScript.",
    moduleId: "getting-started",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 2,
    slug: "language-differences",
    title: "How Go and Rust differ from TypeScript",
    description: "Compare how these languages handle types, errors, and checks before runtime.",
    moduleId: "getting-started",
    difficulty: "Beginner",
    minutes: 7,
  },
  {
    number: 3,
    slug: "first-program",
    title: "Your first program in all three languages",
    description: "Compare program startup, imports, printing, and run commands in all three languages.",
    moduleId: "getting-started",
    difficulty: "Beginner",
    minutes: 6,
  },
  {
    number: 4,
    slug: "variables-and-constants",
    title: "Variables and constants",
    description: "Compare how each language creates names, fixes values, and handles change.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 5,
    slug: "types-and-type-systems",
    title: "Types and type systems",
    description: "Compare shape matching, name matching, type inference, and written types.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 9,
  },
  {
    number: 6,
    slug: "functions-and-return-values",
    title: "Functions and return values",
    description: "Go can return a value and an error. Rust can use its last line as the return value. Neither lets you reuse a function name for different inputs.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 7,
    slug: "conditions-and-loops",
    title: "Conditions and loops",
    description: "Go has one loop word. Rust choices can produce values. Neither language has the TypeScript `? :` shortcut.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 8,
  },
  {
    number: 8,
    slug: "arrays-slices-vectors",
    title: "Arrays, slices and vectors",
    description: "Compare fixed arrays, Go slices, and Rust vectors. Learn which lists can grow and how they store items.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 10,
  },
  {
    number: 9,
    slug: "objects-structs-enums",
    title: "Objects, structs and enums",
    description: "Describe a user and a status with TypeScript types, a Go struct and constants, or a Rust enum.",
    moduleId: "core-fundamentals",
    difficulty: "Beginner",
    minutes: 10,
  },
  {
    number: 10,
    slug: "maps-and-hash-maps",
    title: "Maps and hash maps",
    description: "Learn how each language handles missing keys. Compare TypeScript `Map`, Go maps, and Rust `HashMap`.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 9,
  },
  {
    number: 11,
    slug: "methods-and-composition",
    title: "Methods and composition",
    description: "Methods that belong to values, Rust `impl` blocks, and how to build behavior from smaller parts.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 10,
  },
  {
    number: 12,
    slug: "interfaces-in-typescript-and-go",
    title: "Interfaces in TypeScript and Go",
    description: "What an interface promises, how Go matches it automatically, and what it costs at runtime.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 10,
  },
  {
    number: 13,
    slug: "traits-in-rust",
    title: "Interfaces, traits and shared behavior",
    description: "Compare TypeScript and Go interfaces with Rust traits. See how each language defines shared methods.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 11,
  },
  {
    number: 14,
    slug: "generics",
    title: "Generics in all three languages",
    description: "Write code for more than one type. See how each language limits those types and builds the code.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 15,
    slug: "error-handling",
    title: "Error handling: exceptions, errors and Result",
    description: "How TypeScript throws errors, Go returns them, and Rust passes them back with `?`.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 16,
    slug: "option-null-optional",
    title: "Option, null and optional values",
    description: "Learn how Go and Rust show a value that might be missing. Compare them with TypeScript's `undefined`.",
    moduleId: "intermediate-concepts",
    difficulty: "Intermediate",
    minutes: 9,
  },
  {
    number: 17,
    slug: "pointers-and-references",
    title: "Pointers and references",
    description: "See when functions copy or share values. Learn how Go pointers and Rust references change the caller's data.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 18,
    slug: "ownership-and-borrowing",
    title: "Ownership and borrowing",
    description: "Learn who owns a Rust value and when it moves. Compare this with Go copies and TypeScript's garbage collector.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 19,
    slug: "mutability",
    title: "Mutability",
    description: "Learn how `const`, `let`, and `mut` control names and values. See what changes when objects are shared.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 8,
  },
  {
    number: 20,
    slug: "memory-management",
    title: "Memory management",
    description: "Compare garbage collection with Rust ownership and `Drop`. See when each language frees memory and what can still leak.",
    moduleId: "language-differences",
    difficulty: "Advanced",
    minutes: 12,
  },
  {
    number: 21,
    slug: "iterators-and-closures",
    title: "Iterators and closures",
    description: "Learn how Go loops and Rust iterators replace TypeScript's array chains.",
    moduleId: "language-differences",
    difficulty: "Intermediate",
    minutes: 11,
  },
  {
    number: 22,
    slug: "reading-and-writing-files",
    title: "Reading and writing files",
    description: "Write a text file, read it back, and remove it when you are done.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 23,
    slug: "json-serialization",
    title: "JSON serialization",
    description: "Turn a value into JSON text and read it back. See why TypeScript still needs a runtime check.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 10,
  },
  {
    number: 24,
    slug: "http-servers",
    title: "HTTP servers",
    description: "Start a server, answer one path, and return a status in Node, Go, and Rust.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 14,
  },
  {
    number: 25,
    slug: "rest-apis",
    title: "REST APIs",
    description: "Answer two paths, set status numbers, and return JSON text in Node, Go, and Rust.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 16,
  },
  {
    number: 26,
    slug: "database-connections",
    title: "Database connections",
    description: "Open a SQLite database, create a table, and read one row. Keep the inserted value separate from the SQL command.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 18,
  },
  {
    number: 27,
    slug: "async-programming",
    title: "Async programming",
    description: "Start two tasks that can run at the same time, then collect both results.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 14,
  },
  {
    number: 28,
    slug: "goroutines-and-channels",
    title: "Go goroutines and channels",
    description: "Build a small group of Go workers. Pass jobs and results through channels instead of sharing a lock.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 14,
  },
  {
    number: 29,
    slug: "rust-threads-and-async",
    title: "Rust threads and async programming",
    description: "Use threads for heavy calculation and async tasks for waiting, then combine the results.",
    moduleId: "backend-development",
    difficulty: "Advanced",
    minutes: 16,
  },
  {
    number: 30,
    slug: "testing",
    title: "Testing",
    description: "Test one function with named cases, and make failures easy to understand.",
    moduleId: "backend-development",
    difficulty: "Intermediate",
    minutes: 12,
  },
  {
    number: 31,
    slug: "cli-application",
    title: "Build a simple CLI application",
    description: "Build a command that reads your words and prints word and character counts.",
    moduleId: "real-projects",
    difficulty: "Intermediate",
    minutes: 20,
  },
  {
    number: 32,
    slug: "rest-api",
    title: "Build a REST API",
    description: "Build a read-only notes API with URL paths, JSON responses, and a missing-note response.",
    moduleId: "real-projects",
    difficulty: "Advanced",
    minutes: 28,
  },
  {
    number: 33,
    slug: "url-shortener",
    title: "Build a small URL shortener",
    description: "Create short codes, store web addresses, and look them up consistently.",
    moduleId: "real-projects",
    difficulty: "Advanced",
    minutes: 30,
  },
  {
    number: 34,
    slug: "concurrent-task-processor",
    title: "Build a concurrent task processor",
    description: "Process jobs together, keep failures separate, and print stable results.",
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
